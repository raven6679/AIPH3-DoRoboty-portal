import { useLayoutEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ApplicationRecord } from "./application-record";
import { ApplicationTaskDemo } from "./application-task-demo";
import { nextStages, stageLabels, type Application } from "./model";
import { capturePrototypeEvent } from "./analytics";
import { usePrototype } from "./store";
import caseForge from "./data/case-forge.json" with { type: "json" };

export function RecruitingApplication({ application }: { application: Application }) {
  const { state, run } = usePrototype();
  const [note, setNote] = useState("");
  const [announcement, setAnnouncement] = useState("");
  const statusRef = useRef<HTMLSpanElement>(null);
  const pendingFocus = useRef(false);
  const company = state.companies.find((item) => item.id === application.companyId);
  const availableStages = nextStages[application.stage];
  const marekDemo =
    application.id === "application-example" && application.candidateId === "candidate-marek";
  const nataliaDemo =
    application.id === caseForge.applicationId &&
    application.candidateId === caseForge.candidate.id;
  const taskDemo =
    application.jobId === caseForge.jobId &&
    application.companyId === caseForge.companyId &&
    (marekDemo || nataliaDemo);

  useLayoutEffect(() => {
    if (pendingFocus.current) {
      statusRef.current?.focus();
      pendingFocus.current = false;
    }
  }, [application.stage]);

  return (
    <>
      <ApplicationRecord
        application={application}
        companyName={company?.name ?? ""}
        audience="employer"
        history={application.events}
        statusRef={statusRef}
        answerSupplement={
          taskDemo ? (
            <ApplicationTaskDemo
              result={marekDemo ? caseForge.marekResult : undefined}
              candidateName={marekDemo ? "Marek Nowak" : caseForge.candidate.name}
              videoFile={marekDemo ? "marek-demo-v1.mp4" : "natalia-demo-v1.mp4"}
            />
          ) : undefined
        }
        footer={
          availableStages.length > 0 ? (
            <>
              <p className="record-caption">Notatka zapisze się w historii po zmianie etapu.</p>
              <div className="record-actions">
                {availableStages.map((stage) => (
                  <Button
                    key={stage}
                    variant={stage === "rejected" ? "outline" : "default"}
                    onClick={async () => {
                      if (
                        await run({ type: "stage", applicationId: application.id, stage, note })
                      ) {
                        capturePrototypeEvent("prototype_application_stage_changed", {
                          from_stage: application.stage,
                          to_stage: stage,
                        });
                        setNote("");
                        setAnnouncement(`Zapisano etap: ${stageLabels[stage]}.`);
                        pendingFocus.current = true;
                      }
                    }}
                  >
                    {stageLabels[stage]}
                  </Button>
                ))}
              </div>
            </>
          ) : (
            <p className="record-caption">
              {stageLabels[application.stage]}. Brak kolejnych działań w tym procesie.
            </p>
          )
        }
      >
        {availableStages.length > 0 ? (
          <>
            <h3>
              <label htmlFor="recruiting-note">Notatka rekrutacyjna</label>
            </h3>
            <p className="record-caption" id="recruiting-note-hint">
              Widoczna tylko pracodawcy w tym scenariuszu.
            </p>
            <Textarea
              id="recruiting-note"
              aria-label="Notatka rekrutacyjna (widoczna pracodawcy)"
              aria-describedby="recruiting-note-hint"
              maxLength={12000}
              rows={4}
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Co warto sprawdzić w rozmowie?"
            />
          </>
        ) : null}
      </ApplicationRecord>
      <p role="status" className="sr-only">
        {announcement}
      </p>
    </>
  );
}
