import { useState } from 'react';
import { INSURANCE_API_STUDY } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import apiPlateImg from '../assets/api-plate.jpg';
import { PerspectiveFrame } from './PerspectiveFrame';
import './InsuranceApiStudy.css';

export function InsuranceApiStudy() {
  const [scenarioId, setScenarioId] = useState(INSURANCE_API_STUDY.scenarios[0].id);
  const { ref, visible } = useReveal<HTMLElement>();

  const activeScenario =
    INSURANCE_API_STUDY.scenarios.find((s) => s.id === scenarioId) ??
    INSURANCE_API_STUDY.scenarios[0];

  return (
    <section
      id="work-insurance-api"
      ref={ref}
      className={`api-study reveal-group ${visible ? 'is-visible' : ''}`}
      aria-labelledby="insurance-api-heading"
    >
      <div className="container">
        <div className="api-study__layout">
          <div className="api-study__narrative">
            <header className="api-study__header">
              <span className="kicker">Backend Inference &amp; API Engineering</span>
              <h2 id="insurance-api-heading" className="api-study__title font-editorial">
                {INSURANCE_API_STUDY.title}
              </h2>
              <p className="api-study__subtitle">{INSURANCE_API_STUDY.subtitle}</p>
            </header>

            <div className="api-study__blocks">
              <div className="api-study__block">
                <h3 className="api-study__label font-mono">Problem</h3>
                <p>{INSURANCE_API_STUDY.problem}</p>
              </div>

              <div className="api-study__block">
                <h3 className="api-study__label font-mono">Solution &amp; Architecture</h3>
                <p>{INSURANCE_API_STUDY.solution}</p>
                <p className="api-study__contrib">{INSURANCE_API_STUDY.contribution}</p>
              </div>

              <div className="api-study__block">
                <h3 className="api-study__label font-mono">Technical Decisions</h3>
                <ul className="api-study__decisions">
                  {INSURANCE_API_STUDY.technicalDecisions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="api-study__block">
                <h3 className="api-study__label font-mono">Challenges &amp; Outcome</h3>
                <p>{INSURANCE_API_STUDY.challenges}</p>
                <p className="api-study__outcome">{INSURANCE_API_STUDY.outcome}</p>
              </div>
            </div>
          </div>

          <div className="api-study__right-col">
            <div className="api-study__plate">
              <PerspectiveFrame
                src={apiPlateImg}
                alt="Stepped archival cream paper index dividers with deep cobalt and muted vermilion edge tabs and brushed steel alignment blocks"
                figureCode="FIG. 03"
                caption="Modular Contract Validation & Schema Boundaries"
                theme="paper"
                aspect="16-9"
                maxTilt={3.5}
              />
            </div>

            <aside className="api-study__inspector" aria-label="Pydantic and FastAPI contract walkthrough">
            <div className="inspector__top">
              <div>
                <span className="kicker">Interactive Contract Walkthrough</span>
                <div className="inspector__endpoint font-mono">
                  <span className="inspector__method">POST</span>
                  <span>/predict</span>
                  <span className="inspector__openapi">OpenAPI + Pydantic</span>
                </div>
              </div>
            </div>

            <div className="inspector__scenarios" role="tablist" aria-label="Validation test cases">
              {INSURANCE_API_STUDY.scenarios.map((scenario) => {
                const selected = scenario.id === activeScenario.id;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={`inspector__scenario-btn ${selected ? 'is-active' : ''}`}
                    onClick={() => setScenarioId(scenario.id)}
                  >
                    <span className="inspector__scenario-label">{scenario.label}</span>
                    <span
                      className={`inspector__code font-mono ${
                        scenario.isValid ? 'is-valid' : 'is-error'
                      }`}
                    >
                      {scenario.statusCode}
                    </span>
                  </button>
                );
              })}
            </div>

            <div key={activeScenario.id} className="inspector__body" role="tabpanel">
              <p className="inspector__summary">{activeScenario.summary}</p>

              <div className="inspector__payloads">
                <div className="inspector__pane">
                  <div className="inspector__pane-head font-mono">
                    <span>Request JSON</span>
                    <span>application/json</span>
                  </div>
                  <pre className="inspector__pre font-mono">
                    <code>{activeScenario.requestPayload}</code>
                  </pre>
                </div>

                <div className="inspector__pane">
                  <div className="inspector__pane-head font-mono">
                    <span>API Response</span>
                    <span className={activeScenario.isValid ? 'status-ok' : 'status-err'}>
                      HTTP {activeScenario.statusCode} {activeScenario.statusText}
                    </span>
                  </div>
                  <pre className="inspector__pre font-mono">
                    <code>{activeScenario.responsePayload}</code>
                  </pre>
                </div>
              </div>

              <div className="inspector__notes">
                <span className="kicker">Pipeline Behavior</span>
                <ul>
                  {activeScenario.validationNotes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
