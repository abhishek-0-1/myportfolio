import { Masthead } from './components/Masthead';
import { OpeningFolio } from './components/OpeningFolio';
import { ArgusStudy } from './components/ArgusStudy';
import { InsightXStudy } from './components/InsightXStudy';
import { InsuranceApiStudy } from './components/InsuranceApiStudy';
import { CapabilityLedger } from './components/CapabilityLedger';
import { ColophonContact } from './components/ColophonContact';

export function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Masthead />
      <main id="main-content">
        <OpeningFolio />
        <div id="selected-work" aria-label="Selected Engineering Case Studies">
          <ArgusStudy />
          <InsightXStudy />
          <InsuranceApiStudy />
        </div>
        <CapabilityLedger />
      </main>
      <ColophonContact />
    </>
  );
}

export default App;
