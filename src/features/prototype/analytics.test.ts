import { afterEach, describe, expect, it, vi } from "vitest";
import posthog from "posthog-js";
import { capturePrototypeEvent } from "./analytics";

vi.mock("posthog-js", () => ({
  default: { capture: vi.fn() },
}));

afterEach(() => {
  vi.clearAllMocks();
  vi.unstubAllEnvs();
});

describe("capturePrototypeEvent", () => {
  it("does not capture when the project token is missing", () => {
    vi.stubEnv("VITE_PUBLIC_POSTHOG_PROJECT_TOKEN", "");

    capturePrototypeEvent("prototype_application_submitted", { job_id: "job-1" });

    expect(posthog.capture).not.toHaveBeenCalled();
  });

  it("captures the event when the project token is configured", () => {
    vi.stubEnv("VITE_PUBLIC_POSTHOG_PROJECT_TOKEN", "configured");

    capturePrototypeEvent("prototype_application_submitted", { job_id: "job-1" });

    expect(posthog.capture).toHaveBeenCalledWith("prototype_application_submitted", {
      job_id: "job-1",
    });
  });
});
