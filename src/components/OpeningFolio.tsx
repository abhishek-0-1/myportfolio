import { useState } from 'react';
import { DISCIPLINE_TRACES, PROFILE } from '../data/portfolioData';
import heroAtelierImg from '../assets/hero-atelier.jpg';
import { AmMonogram } from './AmMonogram';
import { PerspectiveFrame } from './PerspectiveFrame';
import { SpatialSignalCanvas, type TopologyMode } from './SpatialSignalCanvas';
import './OpeningFolio.css';

export function OpeningFolio() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentTrace = DISCIPLINE_TRACES[activeIndex];

  return (
    <section id="top" className="folio">
      <div className="container folio__grid">
        <div className="folio__statement">
          <div className="folio__nameplate folio-enter folio-enter--1">
            <AmMonogram size={38} variant="dark" className="folio__monogram" />
            <div className="folio__identity">
              <span className="folio__author font-editorial">{PROFILE.name}</span>
              <span className="folio__title-tag font-mono">
                Applied AI, Analytics &amp; Backend Systems
              </span>
            </div>
          </div>

          <div className="folio__eyebrow folio-enter folio-enter--2">
            <span className="kicker">B.E. Computer Science · {PROFILE.tenure}</span>
            <span className="folio__eyebrow-rule" aria-hidden="true" />
            <span className="kicker">{PROFILE.institution}</span>
          </div>

          <h1 className="folio__headline font-editorial folio-enter folio-enter--3">
            Designing software that turns uncertain signals into structured decisions.
          </h1>

          <p className="folio__thesis folio-enter folio-enter--4">
            {PROFILE.summary}
          </p>

          <div className="folio__actions folio-enter folio-enter--5">
            <a href="#selected-work" className="folio__primary-link">
              <span>Examine Selected Systems</span>
              <span aria-hidden="true">↓</span>
            </a>
            <div className="folio__secondary-links font-mono">
              <a href={PROFILE.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a href={`mailto:${PROFILE.email}`}>Email ↗</a>
            </div>
          </div>

          <div className="folio__plate folio-enter folio-enter--6">
            <PerspectiveFrame
              src={heroAtelierImg}
              alt="Minimalist architectural studio desk with grid drafting pad, charcoal slate block, brushed steel scale, and vermilion ribbon"
              figureCode="FIG. 00"
              caption="Systems Notebook & Engineering Practice · Mumbai, IN"
              theme="paper"
              aspect="21-9"
              maxTilt={3}
            />
          </div>
        </div>

        <aside className="folio__schematic folio-enter folio-enter--3" aria-label="Systems architecture index">
          <div className="schematic__header">
            <span className="kicker">Systems Architecture Index</span>
            <span className="font-mono schematic__count">3 Production-Style Builds</span>
          </div>

          <div className="schematic__tabs" role="tablist" aria-label="Engineering disciplines">
            {DISCIPLINE_TRACES.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`schematic__tab ${selected ? 'is-active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <span className="schematic__tab-title">{item.discipline}</span>
                  <span className="schematic__tab-project font-mono">{item.anchorProject}</span>
                </button>
              );
            })}
          </div>

          <SpatialSignalCanvas
            mode={currentTrace.id as TopologyMode}
            projectLabel={currentTrace.anchorProject}
          />

          <div key={currentTrace.id} className="schematic__diagram" role="tabpanel">
            <div className="schematic__stage">
              <span className="schematic__stage-label font-mono">Input Signal</span>
              <p className="schematic__stage-value">{currentTrace.signal}</p>
            </div>

            <div className="schematic__connector" aria-hidden="true">
              <span className="schematic__line" />
              <span className="schematic__arrow">↓</span>
            </div>

            <div className="schematic__stage schematic__stage--engine">
              <span className="schematic__stage-label font-mono">Orchestration &amp; Model Layer</span>
              <p className="schematic__stage-value font-mono">{currentTrace.engine}</p>
            </div>

            <div className="schematic__connector" aria-hidden="true">
              <span className="schematic__line" />
              <span className="schematic__arrow">↓</span>
            </div>

            <div className="schematic__stage">
              <span className="schematic__stage-label font-mono">Decision Output</span>
              <p className="schematic__stage-value">{currentTrace.outcome}</p>
            </div>

            <div className="schematic__footer">
              <a href={`#${currentTrace.targetId}`} className="schematic__jump font-mono">
                Read {currentTrace.anchorProject} Case Study →
              </a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
