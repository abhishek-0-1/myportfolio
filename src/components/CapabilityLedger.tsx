import { CAPABILITY_LEDGER } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './CapabilityLedger.css';

export function CapabilityLedger() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="capabilities"
      ref={ref}
      className={`ledger reveal-group ${visible ? 'is-visible' : ''}`}
      aria-labelledby="capabilities-heading"
    >
      <div className="container">
        <div className="ledger__header">
          <div>
            <span className="kicker">Technical Stack &amp; Operational Surface</span>
            <h2 id="capabilities-heading" className="ledger__title font-editorial">
              Engineering Capabilities
            </h2>
          </div>
          <p className="ledger__lead">
            Tools and libraries grouped by the architectural layer they support across multi-agent orchestration, statistical forecasting, and backend API delivery.
          </p>
        </div>

        <div className="ledger__table" role="table" aria-label="Technical capabilities matrix">
          {CAPABILITY_LEDGER.map((row) => (
            <div key={row.domain} className="ledger__row" role="row">
              <div className="ledger__domain" role="rowheader">
                {row.domain}
              </div>
              <div className="ledger__items font-mono" role="cell">
                {row.items.join(' · ')}
              </div>
              <div className="ledger__applied" role="cell">
                {row.appliedIn}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
