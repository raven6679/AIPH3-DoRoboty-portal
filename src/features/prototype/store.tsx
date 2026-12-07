import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { initialState, transition, type Action, type State } from "./model";
import {
  prepareState,
  prepareScenario,
  readState,
  saveState,
  serializeState,
  STORAGE_KEY,
  type StoragePort,
} from "./storage";
function browserStorage(): StoragePort | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}
function useStore() {
  const [loaded] = useState(() => readState(browserStorage()));
  const [state, setState] = useState(loaded.state);
  const [issue, setIssue] = useState(loaded.issue);
  const [error, setError] = useState("");
  const [blocked, setBlocked] = useState(loaded.blocked);
  const [recovery, setRecovery] = useState<State | null>(null);
  const latest = useRef(state);
  const expected = useRef(loaded.raw);
  const blockedRef = useRef(loaded.blocked);
  const conflict = useRef(false);
  const recoveryRef = useRef<State | null>(null);
  function applyInMemory(next: State) {
    latest.current = next;
    setState(next);
  }
  async function commit(makeNext: () => State, replace = false): Promise<boolean> {
    const storage = browserStorage();
    const save = () => {
      const prepared = prepareScenario(makeNext());
      const next = prepared.state;
      setError("");
      if (conflict.current) {
        if (!replace) {
          recoveryRef.current = next;
          setRecovery(next);
        }
        setIssue(
          replace
            ? "Import lub reset nie został wykonany, bo scenariusz zmienił się w innej karcie. Przed odświeżeniem wyeksportuj niezapisane zmiany, jeśli są dostępne."
            : "Zmiany z tej karty nie są zapisywane. Wyeksportuj niezapisane zmiany w ustawieniach, a następnie odśwież stronę.",
        );
        return false;
      }
      if (blockedRef.current && !replace) {
        applyInMemory(next);
        return true;
      }
      let raw: string | null;
      try {
        raw = storage!.getItem(STORAGE_KEY);
      } catch {
        applyInMemory(next);
        setIssue("Nie udało się odczytać zapisu. Wyeksportuj zmiany przed zamknięciem strony.");
        return true;
      }
      if (raw !== expected.current) {
        conflict.current = true;
        if (!replace) {
          recoveryRef.current = next;
          setRecovery(next);
        }
        setIssue(
          replace
            ? "Inna karta zmieniła scenariusz. Import lub reset nie został wykonany. Odśwież stronę przed ponowną próbą."
            : "Inna karta zmieniła scenariusz. Nie nadpisano jej zmian. Wyeksportuj niezapisane zmiany w ustawieniach, a następnie odśwież stronę.",
        );
        return false;
      }
      try {
        saveState(storage, next);
        expected.current = serializeState(next);
        applyInMemory(next);
        setIssue(prepared.issue);
        if (replace) {
          blockedRef.current = false;
          setBlocked(false);
        }
      } catch (e) {
        applyInMemory(next);
        setIssue(e instanceof Error ? e.message : "Nie udało się zapisać zmian.");
      }
      return true;
    };
    if (!storage || !navigator.locks) {
      const prepared = prepareScenario(makeNext());
      applyInMemory(prepared.state);
      setIssue(
        [
          "Bezpieczny zapis w przeglądarce jest niedostępny. Wyeksportuj zmiany przed zamknięciem strony.",
          prepared.issue,
        ]
          .filter(Boolean)
          .join(" "),
      );
      return true;
    }
    try {
      return await navigator.locks.request(STORAGE_KEY, save);
    } catch (e) {
      setError(
        e instanceof Error && e.name !== "ZodError"
          ? e.message
          : "Sprawdź poprawność i długość wprowadzonych danych.",
      );
      return false;
    }
  }
  async function run(action: Action) {
    try {
      return await commit(() => transition(recoveryRef.current ?? latest.current, action));
    } catch (e) {
      setError(
        e instanceof Error && e.name !== "ZodError"
          ? e.message
          : "Sprawdź poprawność i długość wprowadzonych danych.",
      );
      return false;
    }
  }
  async function importState(raw: string) {
    try {
      const prepared = prepareState(raw);
      return await commit(() => prepared.state, true);
    } catch (e) {
      setError((e as Error).message);
      return false;
    }
  }
  useEffect(() => {
    document.documentElement.classList.remove("dark");
  }, []);
  return {
    state,
    issue,
    error,
    blocked,
    original: loaded.original,
    recovery,
    run,
    importState,
    clearError: () => setError(""),
    reset: () => commit(initialState, true),
  };
}
type Store = ReturnType<typeof useStore>;
const Context = createContext<Store | null>(null);
export function PrototypeProvider({ children }: { children: ReactNode }) {
  const store = useStore();
  return <Context.Provider value={store}>{children}</Context.Provider>;
}
export function usePrototype() {
  const store = useContext(Context);
  if (!store) throw new Error("PrototypeProvider is required");
  return store;
}
