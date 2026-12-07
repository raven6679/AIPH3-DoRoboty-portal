import { Link } from "react-router";
import { ArrowUpRight, Bookmark, MapPin, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrototype } from "@/features/prototype/store";
import type { JobCategory, JobWithCompany } from "./types";
import { categoryLabels, functionLabels, remoteLabels, seniorityLabels } from "./presentation";
import { CompanyLogo } from "./company-logo";
import { SalaryFact } from "./salary-fact";

const categoryWatermarks: Record<JobCategory, readonly [string, string]> = {
  build: ["建", "构"],
  apply: ["用", "行"],
  lead: ["领", "策"],
};

export function JobCard({
  job,
  saved,
  watermarkIndex = 0,
}: {
  job: JobWithCompany;
  saved?: boolean;
  watermarkIndex?: number;
}) {
  const { run } = usePrototype();
  const watermark = categoryWatermarks[job.category][watermarkIndex % 2];
  return (
    <article className="pp-job-card">
      <div className="pp-job-eave">
        <span className="pp-job-eave-label">{categoryLabels[job.category]}</span>
      </div>
      <span className="pp-job-watermark" aria-hidden="true">
        {watermark}
      </span>
      <CompanyLogo company={job.company} />
      <div className="pp-job-main">
        <div className="pp-job-topline">
          <Link className="pp-job-company" to={`/firmy/${job.company.slug}`}>
            {job.company.name}
          </Link>
        </div>
        <h3 className="pp-job-title">
          <Link to={`/oferty/${job.slug}`}>{job.title}</Link>
        </h3>
        <div className="pp-job-facts">
          <span>
            <MapPin className="pp-icon" />
            {job.locations.join(" / ")}
          </span>
          <span>
            <Monitor className="pp-icon" />
            {remoteLabels[job.remoteStatus]}
          </span>
          <span>{seniorityLabels[job.seniority]}</span>
        </div>
        <div className="pp-job-tags">
          <span>{functionLabels[job.function]}</span>
        </div>
      </div>
      <div className="pp-job-side">
        <div className="pp-job-side-top">
          <span className="pp-job-age">
            {new Intl.DateTimeFormat("pl-PL").format(new Date(job.publishedAt))}
          </span>
          {saved !== undefined && (
            <Button
              className="pp-save-button"
              variant="ghost"
              size="icon-sm"
              aria-label={`Zapisz ofertę: ${job.title}`}
              aria-pressed={saved}
              onClick={() => run({ type: "toggle_saved", jobId: job.id })}
            >
              <Bookmark className="pp-icon" />
            </Button>
          )}
        </div>
        <SalaryFact job={job} />
        <Link className="pp-detail-button" to={`/oferty/${job.slug}`}>
          Zobacz rolę <ArrowUpRight className="pp-icon" />
        </Link>
      </div>
    </article>
  );
}
