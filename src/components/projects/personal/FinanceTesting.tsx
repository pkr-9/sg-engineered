import { content } from "@/data/financetracker/content";
import { TopicLink } from "./workspace/TopicLink";

const { testing } = content;
const { coverage, automatedChecks, browserPerformance, workloadComparison } = testing;
const requirements = coverage.functionalRequirements;

function Coverage() {
  const { nonFunctionalRequirements, financialExamples, customerOperations } = coverage;
  return (
    <details>
      <summary>Requirements and coverage</summary>
      <div className="space-y-4 pb-6">
        <p>{coverage.description}</p>
        <p>Partially verified areas include {requirements.partialScope.join(" and ").toLowerCase()}.</p>
        <p>{requirements.unmetScope}</p>
        <p>{nonFunctionalRequirements.tracked} non-functional requirements tracked. {nonFunctionalRequirements.scope}</p>
        <p>{financialExamples.covered} of {financialExamples.total} financial examples covered.</p>
        <p>{customerOperations.successfulCases} of {customerOperations.reviewed} customer operations passed. {customerOperations.description}</p>
      </div>
    </details>
  );
}

function AutomatedChecks() {
  const { backend, frontend, browser, supportingTools, release, privacyAndAccess } = automatedChecks;
  const run = backend.perRun;
  return (
    <details>
      <summary>Automated checks and release rehearsal</summary>
      <dl className="space-y-4 pb-6">
        <div>
          <dt className="font-semibold">Backend</dt>
          <dd>Each of {backend.cleanRuns} clean runs passed {run.unitAndArchitecturePassed} unit and architecture tests,
            {" "}{run.integrationPassed} integration tests and {run.coverageChecksPassed} coverage checks. Each run skipped {run.skipped} tests.</dd>
        </div>
        <div>
          <dt className="font-semibold">Frontend and tools</dt>
          <dd>{frontend.customerTestsPassed} customer, {frontend.staffTestsPassed} staff and {frontend.toolingTestsPassed} tooling tests passed.
            Supporting tools passed {supportingTools.nodeTestsPassed} Node and {supportingTools.pythonTestsPassed} Python tests.</dd>
        </div>
        <div>
          <dt className="font-semibold">Browser</dt>
          <dd>{browser.customerCasesPassed} customer, {browser.staffPreviewCasesPassed} staff preview and {browser.signedInStaffCasesPassed} signed-in staff cases passed. {browser.description}</dd>
        </div>
        <div><dt className="font-semibold">Privacy and access</dt><dd>{privacyAndAccess}</dd></div>
        <div><dt className="font-semibold">Release comparison · {release.buildsCompared} builds</dt><dd>{release.result}</dd></div>
      </dl>
    </details>
  );
}

function Performance() {
  const { network, measurement, profiles, maximumTransferBytes, result } = browserPerformance;
  const workload = workloadComparison;
  return (
    <>
      <details>
        <summary>Browser performance under simulated conditions</summary>
        <div className="space-y-4 pb-6">
          <p>{measurement}</p>
          <p>{network.latencyMs} ms latency · {network.downloadMbps} Mbps download · {network.uploadMbps} Mbps upload</p>
          <figure className="ft-benchmark">
            <figcaption>Slowest ready time in each simulated profile</figcaption>
            <dl>{profiles.map(profile=>(
              <div key={profile.name}>
                <dt>{profile.name} <small>{profile.observations} observations</small></dt>
                <dd>{profile.slowestReadyMs} ms</dd>
                <dd aria-hidden="true"><span style={{width:100*profile.slowestReadyMs/Math.max(1,...profiles.map(item=>item.slowestReadyMs))+"%"}} /></dd>
              </div>
            ))}</dl>
          </figure>
          <p>Maximum transfer size was {maximumTransferBytes.toLocaleString("en-US")} bytes. {result}</p>
        </div>
      </details>
      <details>
        <summary>Workload comparison</summary>
        <div className="space-y-4 pb-6">
          <p>{workload.metric}</p>
          <p>{workload.setup.simulatedCustomerActorsPerRun} simulated customer actors per run.
            {" "}{workload.setup.phases.map(phase => `${phase.name} (${phase.minutes} min)`).join(" · ")}</p>
          <ul className="project-list">
            {workload.runs.map(run => (
              <li key={run.mode}>
                <strong>{run.mode}</strong> · {run.reconciledActions.toLocaleString("en-US")} reconciled actions.
                {" "}The 95th percentile for a household split during the burst was {run.burstP95Ms.householdSplit} ms.
                {" "}CSV preview took {run.import.previewSeconds} seconds and background posting took {run.import.backgroundCommitSeconds} seconds.
              </li>
            ))}
          </ul>
          <p>{workload.totalReconciledActions.toLocaleString("en-US")} reconciled actions in total. {workload.result}</p>
          <p>{workload.latency}</p>
          <p>{workload.importAndExport}</p>
        </div>
      </details>
      <details>
        <summary>Earlier studies on separate builds</summary>
        <dl className="space-y-4 pb-6">
          {testing.earlierStudies.map(study => (
            <div key={study.name}>
              <dt className="font-semibold">{study.name}</dt>
              <dd>{study.environment}</dd>
              {study.searches != null && <dd>{study.searches} searches · {study.timeouts} timeouts · p95 of {study.p95Ms} ms</dd>}
              {study.beforeBytes != null && <dd>{study.beforeBytes} to {study.afterBytes} bytes · approximately {study.reductionPercentRounded}% less data</dd>}
              {study.result && <dd>{study.result} The exercise matched {study.checksMatchedBeforeDeletionReview} checks before deletion review and preserved {study.preservedFinancialEvents} financial events.</dd>}
            </div>
          ))}
        </dl>
      </details>
    </>
  );
}

export function FinanceTesting() {
  return (
    <section className="project-section" id="testing">
      <h2>Local testing and review</h2>
      <p>{testing.scope}</p>
      <div className="ft-coverage">
        <h3>Functional requirements · {requirements.total} reviewed</h3>
        <div className="coverage-bar" aria-hidden="true">
          {[requirements.verifiedLocally,requirements.partiallyVerified,requirements.unmet].map((value,i)=>
            <span key={i} style={{flexGrow:value}} />
          )}
        </div>
        <dl>
          <div><dt>Verified locally</dt><dd>{requirements.verifiedLocally}</dd></div>
          <div><dt>Partially verified</dt><dd>{requirements.partiallyVerified}</dd></div>
          <div><dt>Unmet</dt><dd>{requirements.unmet}</dd></div>
        </dl>
      </div>
      <div className="project-panel">
        <details>
          <summary>Test environments</summary>
          <dl className="space-y-4 pb-6">
            {testing.environments.map(env => (
              <div key={env.name}><dt className="font-semibold">{env.name}</dt><dd>{env.description}</dd></div>
            ))}
          </dl>
        </details>
        <Coverage />
        <AutomatedChecks />
        <Performance />
      </div>
      <h3>Remaining review</h3>
      <ul className="project-list">{testing.remainingReview.map(item => <li key={item}>{item}</li>)}</ul>
      <TopicLink id="screenshots" className="ft-link">View the synthetic previews →</TopicLink>
    </section>
  );
}
