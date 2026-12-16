import { useState } from 'react';
import { INSIGHTX_CASE_STUDY } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import insightxPlateImg from '../assets/insightx-plate.jpg';
import { PerspectiveFrame } from './PerspectiveFrame';
import './InsightXStudy.css';

export function InsightXStudy() {
  const [activeModuleId, setActiveModuleId] = useState(INSIGHTX_CASE_STUDY.modules[0].id);
  const { ref, visible } = useReveal<HTMLElement>();

  const activeModule =
    INSIGHTX_CASE_STUDY.modules.find((m) => m.id === activeModuleId) ??
    INSIGHTX_CASE_STUDY.modules[0];

  return (
    <section
      id="work-insightx"
      ref={ref}
      className={`insightx reveal-group ${visible ? 'is-visible' : ''}`}
      aria-labelledby="insightx-heading"
    >
      <div className="container">
        <header className="insightx__header">
          <div>
            <span className="kicker">Predictive BI &amp; Conversational Analytics</span>
            <h2 id="insightx-heading" className="insightx__title font-editorial">
              {INSIGHTX_CASE_STUDY.title}
            </h2>
            <p className="insightx__subtitle">{INSIGHTX_CASE_STUDY.subtitle}</p>
          </div>

          <div className="insightx__stack-list font-mono">
            {INSIGHTX_CASE_STUDY.stack.map((tech) => (
              <span key={tech} className="insightx__stack-item">
                {tech}
              </span>
            ))}
          </div>
        </header>

        <div className="insightx__narrative-row">
          <div className="insightx__col">
            <h3 className="insightx__col-title font-mono">Operational Problem</h3>
            <p>{INSIGHTX_CASE_STUDY.problem}</p>
          </div>
          <div className="insightx__col">
            <h3 className="insightx__col-title font-mono">Platform Architecture</h3>
            <p>{INSIGHTX_CASE_STUDY.solution}</p>
          </div>
          <div className="insightx__col">
            <h3 className="insightx__col-title font-mono">Execution &amp; Outcome</h3>
            <p>{INSIGHTX_CASE_STUDY.contribution}</p>
            <p className="insightx__outcome-note">{INSIGHTX_CASE_STUDY.outcome}</p>
          </div>
        </div>

        <div className="insightx__plate">
          <PerspectiveFrame
            src={insightxPlateImg}
            alt="Layered cream archival sheets printed with cobalt and vermilion geometric demand curves beside a brass drafting compass"
            figureCode="FIG. 02"
            caption="Demand Trajectory Studies & Cohort Geometry · InSightX Retail BI"
            theme="paper"
            aspect="21-9"
            maxTilt={3}
          />
        </div>

        <div className="insightx__workbench">
          <div className="workbench__rail">
            <div className="workbench__rail-head">
              <span className="kicker">Platform Subsystems</span>
            </div>
            <div className="workbench__tabs" role="tablist" aria-label="InSightX modules">
              {INSIGHTX_CASE_STUDY.modules.map((mod) => {
                const selected = mod.id === activeModule.id;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={`workbench__tab ${selected ? 'is-active' : ''}`}
                    onClick={() => setActiveModuleId(mod.id)}
                  >
                    <span className="workbench__tab-name">{mod.title}</span>
                    <span className="workbench__tab-engine font-mono">{mod.engine}</span>
                  </button>
                );
              })}
            </div>

            <div className="workbench__decisions">
              <h4 className="insightx__col-title font-mono">Key Engineering Choices</h4>
              <ul>
                {INSIGHTX_CASE_STUDY.technicalDecisions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div key={activeModule.id} className="workbench__canvas" role="tabpanel">
            <div className="workbench__canvas-header">
              <div>
                <span className="kicker">Architectural System View · {activeModule.engine}</span>
                <h4 className="font-editorial workbench__canvas-title">{activeModule.title}</h4>
              </div>
              <span className="font-mono workbench__mode-tag">Conceptual Pipeline</span>
            </div>

            <div className="workbench__schematic" aria-hidden="true">
              <svg viewBox="0 0 640 170" className="workbench__svg" role="presentation">
                <line x1="20" y1="138" x2="620" y2="138" stroke="currentColor" strokeOpacity="0.18" />
                {activeModule.id === 'forecast' && (
                  <>
                    <path
                      d="M 28 118 Q 110 92, 185 98 T 335 72 T 430 62"
                      fill="none"
                      stroke="#1E3A5F"
                      strokeWidth="2.2"
                      className="svg-draw-line"
                    />
                    <path
                      d="M 430 62 Q 515 44, 608 32"
                      fill="none"
                      stroke="#B83A28"
                      strokeWidth="2.2"
                      strokeDasharray="6 4"
                    />
                    <path
                      d="M 430 62 Q 515 32, 608 18 L 608 48 Q 515 58, 430 62 Z"
                      fill="#B83A28"
                      fillOpacity="0.12"
                    />
                    <line x1="430" y1="18" x2="430" y2="138" stroke="#171614" strokeOpacity="0.3" strokeDasharray="3 3" />
                    <text x="30" y="24" fontSize="10" fill="#706A61" fontFamily="IBM Plex Mono, monospace">
                      HISTORICAL SERIES (PANDAS)
                    </text>
                    <text x="440" y="24" fontSize="10" fill="#B83A28" fontFamily="IBM Plex Mono, monospace">
                      PROPHET FORECAST HORIZON
                    </text>
                  </>
                )}
                {activeModule.id === 'segmentation' && (
                  <>
                    <circle cx="135" cy="86" r="34" fill="#1E3A5F" fillOpacity="0.12" stroke="#1E3A5F" />
                    <circle cx="315" cy="64" r="28" fill="#2B5945" fillOpacity="0.12" stroke="#2B5945" />
                    <circle cx="485" cy="92" r="32" fill="#171614" fillOpacity="0.08" stroke="#171614" strokeOpacity="0.4" />
                    <circle cx="570" cy="34" r="7" fill="#B83A28" />
                    <circle cx="570" cy="34" r="14" fill="none" stroke="#B83A28" strokeDasharray="3 2" />
                    <text x="95" y="156" fontSize="10" fill="#706A61" fontFamily="IBM Plex Mono, monospace">
                      SEGMENT COHORTS (SCIKIT-LEARN)
                    </text>
                    <text x="495" y="26" fontSize="10" fill="#B83A28" fontFamily="IBM Plex Mono, monospace">
                      ANOMALY
                    </text>
                  </>
                )}
                {activeModule.id === 'conversational' && (
                  <>
                    <rect x="28" y="42" width="156" height="58" fill="#F3EFE6" stroke="#171614" strokeOpacity="0.35" />
                    <text x="42" y="67" fontSize="10" fill="#706A61" fontFamily="IBM Plex Mono, monospace">QUERY INPUT</text>
                    <text x="42" y="84" fontSize="11" fill="#171614" fontFamily="IBM Plex Sans, sans-serif">Natural-language ask</text>
                    <line x1="184" y1="71" x2="238" y2="71" stroke="#171614" strokeOpacity="0.45" />
                    <rect x="238" y="42" width="166" height="58" fill="#1E3A5F" fillOpacity="0.09" stroke="#1E3A5F" />
                    <text x="252" y="67" fontSize="10" fill="#1E3A5F" fontFamily="IBM Plex Mono, monospace">GROQ LLM + KPIS</text>
                    <text x="252" y="84" fontSize="11" fill="#171614" fontFamily="IBM Plex Sans, sans-serif">Context synthesis</text>
                    <line x1="404" y1="71" x2="454" y2="71" stroke="#B83A28" />
                    <rect x="454" y="42" width="158" height="58" fill="#F3EFE6" stroke="#B83A28" />
                    <text x="468" y="67" fontSize="10" fill="#B83A28" fontFamily="IBM Plex Mono, monospace">BI BRIEFING</text>
                    <text x="468" y="84" fontSize="11" fill="#171614" fontFamily="IBM Plex Sans, sans-serif">Grounded KPI insight</text>
                  </>
                )}
                {activeModule.id === 'delivery' && (
                  <>
                    <rect x="28" y="42" width="164" height="58" fill="#F3EFE6" stroke="#1E3A5F" />
                    <text x="42" y="67" fontSize="10" fill="#1E3A5F" fontFamily="IBM Plex Mono, monospace">SUPABASE AUTH</text>
                    <text x="42" y="84" fontSize="11" fill="#171614" fontFamily="IBM Plex Sans, sans-serif">Verified session gate</text>
                    <line x1="192" y1="71" x2="244" y2="71" stroke="#171614" strokeOpacity="0.4" />
                    <rect x="244" y="42" width="166" height="58" fill="#F3EFE6" stroke="#171614" strokeOpacity="0.35" />
                    <text x="258" y="67" fontSize="10" fill="#706A61" fontFamily="IBM Plex Mono, monospace">STREAMLIT + PLOTLY</text>
                    <text x="258" y="84" fontSize="11" fill="#171614" fontFamily="IBM Plex Sans, sans-serif">Interactive BI state</text>
                    <line x1="410" y1="71" x2="462" y2="71" stroke="#B83A28" />
                    <rect x="462" y="42" width="150" height="58" fill="#B83A28" fillOpacity="0.08" stroke="#B83A28" />
                    <text x="476" y="67" fontSize="10" fill="#B83A28" fontFamily="IBM Plex Mono, monospace">PDF GENERATOR</text>
                    <text x="476" y="84" fontSize="11" fill="#171614" fontFamily="IBM Plex Sans, sans-serif">Automated report</text>
                  </>
                )}
              </svg>
            </div>

            <dl className="workbench__meta">
              <div>
                <dt className="font-mono">Problem Addressed</dt>
                <dd>{activeModule.problemAddressed}</dd>
              </div>
              <div>
                <dt className="font-mono">Implementation Mechanism</dt>
                <dd>{activeModule.mechanism}</dd>
              </div>
              <div>
                <dt className="font-mono">System Deliverable</dt>
                <dd>{activeModule.deliverable}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
