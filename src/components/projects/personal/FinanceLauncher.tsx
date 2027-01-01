import { ArrowUpRight, BriefcaseBusiness, Headphones, House, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import { usePlanes } from "@/spatial/motion";
import { financeTracker } from "@/data/project-registry";
import { financeTopics } from "@/data/financetracker/topics";
import data from "@/data/financetracker/financetracker.json?summary";
import details from "@/data/financetracker/financetracker.json?launcher";
import { FinanceOverview } from "./FinanceOverview";
import { FinancePreview } from "./FinanceScreenshots";
import { TopicIcon } from "./TopicIcon";

const audienceIcons = new Map([
  ["Households", House],
  ["Freelancers", BriefcaseBusiness],
  ["Support and operations teams", Headphones],
]);

function TopicDock() {
  return (
    <nav className="sgos-dock" aria-label="Explore Finance Tracker">
      {financeTopics.map(({ id, label }) => (
        <Link key={id} to={`${financeTracker.path}#${id}`}>
          <TopicIcon topic={id} />
          <span>{label} <ArrowUpRight aria-hidden /></span>
        </Link>
      ))}
    </nav>
  );
}

function ProjectDetails() {
  return (
    <div className="sgos-details">
      <section aria-labelledby="finance-details">
        <h3 id="finance-details">Project details</h3>
        <dl>
          <div><dt>My role · {details.role}</dt>
            <dd>
              <ul>{details.contributions.map(item => <li key={item}>{item}</li>)}</ul>
            </dd>
          </div>
          <div><dt>Scope</dt><dd>{details.scope}</dd></div>
          <div><dt>Release status</dt><dd>{data.status}</dd></div>
        </dl>
      </section>
      <section className="sgos-preview" aria-labelledby="finance-preview">
        <h3 id="finance-preview">Product preview</h3>
        <FinancePreview />
      </section>
    </div>
  );
}

export function FinanceLauncher() {
  const plane = usePlanes();
  return (
    <article aria-labelledby="finance-title">
      <div ref={plane} className="sgos-launcher">
        <FinanceOverview />
        <div className="sgos-art" aria-hidden="true" />
        <TopicDock />
      </div>
      <ProjectDetails />
      <section className="sgos-audiences" aria-labelledby="finance-audiences">
        <h3 id="finance-audiences">Who it serves</h3>
        <dl>
          {data.audiences.map(({ name, goal }) => {
            const Icon = audienceIcons.get(name) ?? UserRound;
            return (
              <div key={name}>
                <dt><Icon aria-hidden />{name}</dt>
                <dd>{goal}</dd>
              </div>
            );
          })}
        </dl>
      </section>
    </article>
  );
}
