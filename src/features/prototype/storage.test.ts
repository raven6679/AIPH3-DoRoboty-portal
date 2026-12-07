import { describe, expect, it } from "vitest";
import { initialState } from "./model";
import caseForge from "./data/case-forge.json" with { type: "json" };
import {
  MAX_IMPORT_BYTES,
  parseState,
  prepareState,
  readState,
  saveState,
  serializeState,
  STORAGE_KEY,
} from "./storage";
function memory(raw: string | null = null) {
  const values = new Map(raw === null ? [] : [[STORAGE_KEY, raw]]);
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => {
      values.set(key, value);
    },
  };
}
describe("browser persistence and recovery", () => {
  it("exports and imports the prepared candidate without losing existing work", () => {
    const state = initialState();
    state.activePersonId = "employer-brightlabs";
    const storage = memory();
    saveState(storage, state);
    expect(readState(storage).state).toEqual(state);
    expect(parseState(serializeState(state))).toEqual(state);
  });
  it("adds Natalia to older saves and imports without rewriting existing records", () => {
    const old = initialState();
    old.people = old.people.filter((person) => person.id !== caseForge.candidate.id);
    old.applications = old.applications.filter(
      (application) => application.id !== caseForge.applicationId,
    );
    old.activePersonId = "employer-brightlabs";
    old.applications[0].events[0].note = "Existing recruiter note";
    old.drafts.push({
      candidateId: "candidate-marek",
      jobId: old.jobs[1].id,
      notes: "",
      generated: "",
      answer: "Existing draft",
    });
    const raw = serializeState(old);
    const storage = memory(raw);
    const loaded = readState(storage);
    expect(loaded.issue).toBe("");
    expect(loaded.state.people.slice(0, -1)).toEqual(old.people);
    expect(loaded.state.applications.slice(0, -1)).toEqual(old.applications);
    expect(loaded.state.drafts).toEqual(old.drafts);
    expect(loaded.state.activePersonId).toBe(old.activePersonId);
    expect(loaded.state.applications.at(-1)?.id).toBe(caseForge.applicationId);
    expect(storage.getItem(STORAGE_KEY)).toBe(raw);
    expect(prepareState(raw).state).toEqual(loaded.state);
    expect(prepareState(serializeState(loaded.state)).state).toEqual(loaded.state);
  });
  it("keeps an existing Natalia and her changed application without replacing them", () => {
    const state = initialState();
    state.people.find((person) => person.id === caseForge.candidate.id)!.headline =
      "Edited profile";
    const application = state.applications.find((item) => item.id === caseForge.applicationId)!;
    application.stage = "reviewed";
    application.events.push({ stage: "reviewed", at: "2026-11-03T10:00:00.000Z", note: "Keep" });
    expect(prepareState(serializeState(state))).toEqual({ state, issue: "" });
  });
  it("reports occupied identifiers and leaves the original saved scenario intact", () => {
    const state = initialState();
    state.applications = state.applications.filter((item) => item.id !== caseForge.applicationId);
    state.people.find((person) => person.id === caseForge.candidate.id)!.name = "Another candidate";
    const raw = serializeState(state);
    const storage = memory(raw);
    const loaded = readState(storage);
    expect(loaded.state).toEqual(state);
    expect(loaded.issue).toContain("Nie można automatycznie dodać Natalii");
    expect(loaded.blocked).toBe(false);
    expect(storage.getItem(STORAGE_KEY)).toBe(raw);
    expect(prepareState(raw)).toEqual({ state, issue: loaded.issue });
  });
  it("reports a missing target offer without changing the existing scenario", () => {
    const state = initialState();
    state.people = state.people.filter((person) => person.id !== caseForge.candidate.id);
    state.applications = [];
    state.jobs = state.jobs.filter((job) => job.id !== caseForge.jobId);
    const loaded = prepareState(serializeState(state));
    expect(loaded.state).toEqual(state);
    expect(loaded.issue).toContain("Nie można automatycznie dodać Natalii");
  });
  it("preserves a near-limit scenario if adding Natalia would exceed 2 MB", () => {
    const state = initialState();
    state.people = state.people.filter((person) => person.id !== caseForge.candidate.id);
    state.applications = state.applications.filter((item) => item.id !== caseForge.applicationId);
    const size = () => new TextEncoder().encode(serializeState(state)).length;
    while (size() < MAX_IMPORT_BYTES - 15_000) {
      const id = `large-job-${state.jobs.length}`;
      state.jobs.push({ ...state.jobs[0], id, slug: id, description: "x".repeat(12_000) });
    }
    const id = `large-job-${state.jobs.length}`;
    state.jobs.push({ ...state.jobs[0], id, slug: id, description: "x".repeat(30) });
    const remaining = MAX_IMPORT_BYTES - 1_000 - size();
    state.jobs.at(-1)!.description += "x".repeat(remaining);
    const raw = serializeState(state);
    expect(new TextEncoder().encode(raw).length).toBe(MAX_IMPORT_BYTES - 1_000);
    const loaded = prepareState(raw);
    expect(loaded.state).toEqual(state);
    expect(loaded.issue).toContain("przekroczyłby 2 MB");
  });
  it("round-trips a complete valid scenario", () => {
    const storage = memory();
    const s = initialState();
    saveState(storage, s);
    expect(readState(storage).state).toEqual(s);
    expect(parseState(serializeState(s))).toEqual(s);
  });
  it("protects incompatible/corrupt original saves", () => {
    for (const raw of ["{", JSON.stringify({ ...initialState(), version: 2 })]) {
      const storage = memory(raw);
      const loaded = readState(storage);
      expect(loaded.blocked).toBe(true);
      expect(loaded.original).toBe(raw);
      expect(storage.getItem(STORAGE_KEY)).toBe(raw);
    }
  });
  it("does not fail startup when storage access is denied", () => {
    expect(readState(null).state.jobs.length).toBeGreaterThan(0);
    expect(
      readState({
        getItem() {
          throw new Error("Denied");
        },
        setItem() {},
      }).blocked,
    ).toBe(true);
  });
  it("reports quota/write failure without altering the original", () => {
    const old = "old";
    const storage = {
      getItem: () => old,
      setItem() {
        throw new Error("QuotaExceededError");
      },
    };
    expect(() => saveState(storage, initialState())).toThrow("Wyeksportuj");
    expect(storage.getItem()).toBe(old);
  });
  it("rejects invalid references and oversized files", () => {
    const s = initialState();
    s.saved = [{ candidateId: "missing", jobId: s.jobs[0].id }];
    expect(() => parseState(JSON.stringify(s))).toThrow("Dotychczasowy stan");
    expect(() => parseState(" ".repeat(MAX_IMPORT_BYTES + 1))).toThrow("za duży");
  });
  it("accepts legacy appearance preferences without changing scenario data", () => {
    const state = initialState();
    for (const theme of ["dark", "system", "light"]) {
      expect(parseState(JSON.stringify({ ...state, theme }))).toEqual(state);
    }
  });
});
