import posthog from "posthog-js";
import type { Stage } from "./model";

type PrototypeEventProperties = {
  prototype_job_saved: { job_id: string };
  prototype_job_unsaved: { job_id: string };
  prototype_application_draft_saved: { job_id: string };
  prototype_application_submitted: { job_id: string };
  prototype_application_stage_changed: { from_stage: Stage; to_stage: Stage };
};

type PrototypeEventName = keyof PrototypeEventProperties;

export function capturePrototypeEvent<Event extends PrototypeEventName>(
  event: Event,
  properties: PrototypeEventProperties[Event],
) {
  if (!import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim()) return;
  posthog.capture(event, properties);
}
