import { useState } from 'react';
import { ARGUS_CASE_STUDY } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import argusPlateImg from '../assets/argus-plate.jpg';
import { PerspectiveFrame } from './PerspectiveFrame';
import './ArgusStudy.css';

export function ArgusStudy() {
  const [selectedAgentId, setSelectedAgentId] = useState(ARGUS_CASE_STUDY.agents[0].id);
  const { ref, visible } = useReveal<HTMLElement>();

  const activeAgent =
    ARGUS_CASE_STUDY.agents.find((agent) => agent.id === selectedAgentId) ??
    ARGUS_CASE_STUDY.agents[0];

  return (
    <section
      id="work-argus"
      ref={ref}
      className={`argus reveal-group ${visible ? 'is-visible' : ''}`}
      aria-labelledby="argus-heading"
    >
      <div className="container">
        <header className="argus__header">
          <div className="argus__title-block">
            <span className="kicker kicker--dark">{ARGUS_CASE_STUDY.context}</span>
            <h2 id="argus-heading" className="argus__title font-editorial">
              {ARGUS_CASE_STUDY.title}
            </h2>
            <p className="argus__subtitle">{ARGUS_CASE_STUDY.subtitle}</p>
          </div>

          <dl className="argus__spec font-mono">
            <div className="argus__spec-item">
              <dt>Stack</dt>
              <dd>{ARGUS_CASE_STUDY.stack.join(' · ')}</dd>
            </div>
            <div className="argus__spec-item">
              <dt>Architecture</dt>
              <dd>5-Agent Multimodal Pipeline → Mission Control</dd>
            </div>
          </dl>
        </header>

        <div className="argus__body">
          <div className="argus__narrative">
            <div className="argus__plate">
              <PerspectiveFrame
                src={argusPlateImg}
                alt="Matte obsidian stepped topographic relief model with three muted vermilion brass survey pins"
                figureCode="FIG. 01"
                caption="Multimodal Hazard Relief & Incident Triage Topology"
                theme="obsidian"
                aspect="16-9"
                maxTilt={3.5}
              />
            </div>

            <div className="argus__dossier-grid">
              <article className="argus__block">
                <h3 className="argus__label font-mono">Problem</h3>
                <p>{ARGUS_CASE_STUDY.problem}</p>
              </article>

              <article className="argus__block">
                <h3 className="argus__label font-mono">Solution</h3>
                <p>{ARGUS_CASE_STUDY.solution}</p>
              </article>

              <article className="argus__block">
                <h3 className="argus__label font-mono">Individual Contribution</h3>
                <p>{ARGUS_CASE_STUDY.contribution}</p>
              </article>

              <article className="argus__block">
                <h3 className="argus__label font-mono">Challenges &amp; Outcome</h3>
                <p>{ARGUS_CASE_STUDY.challenges}</p>
                <p className="argus__outcome">{ARGUS_CASE_STUDY.outcome}</p>
              </article>
            </div>

            <div className="argus__decisions">
              <h3 className="argus__label font-mono">Technical Decisions</h3>
              <ul>
                {ARGUS_CASE_STUDY.technicalDecisions.map((decision) => (
                  <li key={decision}>{decision}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="argus__pipeline" aria-label="ARGUS multi-agent pipeline explorer">
            <div className="pipeline__top">
              <span className="kicker kicker--dark">Interactive Agent Topology</span>
              <span className="font-mono pipeline__hint">Select agent to inspect flow</span>
            </div>

            <div className="pipeline__selector" role="tablist" aria-label="ARGUS AI agents">
              {ARGUS_CASE_STUDY.agents.map((agent, index) => {
                const active = agent.id === activeAgent.id;
                return (
                  <button
                    key={agent.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`pipeline__node ${active ? 'is-active' : ''}`}
                    onClick={() => setSelectedAgentId(agent.id)}
                  >
                    <span className="pipeline__step font-mono">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="pipeline__node-text">
                      <span className="pipeline__node-name">{agent.name}</span>
                      <span className="pipeline__node-role">{agent.role}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div key={activeAgent.id} className="pipeline__inspector" role="tabpanel">
              <div className="pipeline__inspector-head">
                <div>
                  <span className="font-mono pipeline__badge">
                    <span className="pipeline__pulse" aria-hidden="true" />
                    Active Agent Node
                  </span>
                  <h4 className="font-editorial pipeline__inspector-title">{activeAgent.name}</h4>
                </div>
                <span className="font-mono pipeline__engine">Google Gemini + FastAPI</span>
              </div>

              <dl className="pipeline__details">
                <div className="pipeline__detail-row">
                  <dt className="font-mono">Input Signal</dt>
                  <dd>{activeAgent.inputSignal}</dd>
                </div>
                <div className="pipeline__detail-row">
                  <dt className="font-mono">Agent Responsibility</dt>
                  <dd>{activeAgent.responsibility}</dd>
                </div>
                <div className="pipeline__detail-row">
                  <dt className="font-mono">Output Artifact</dt>
                  <dd>{activeAgent.outputArtifact}</dd>
                </div>
                <div className="pipeline__detail-row">
                  <dt className="font-mono">Mission Control Value</dt>
                  <dd>{activeAgent.decisionSupport}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
