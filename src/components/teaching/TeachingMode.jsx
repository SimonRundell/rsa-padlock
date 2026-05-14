import { useState } from 'react';
import { STEPS } from '../../constants/steps';
import StepVisual from './StepVisual';
import StepGuide from './StepGuide';
import MathPanel from './MathPanel';

/**
 * Teaching Mode — 8-step guided walkthrough.
 */
export default function TeachingMode() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const step = STEPS[currentIndex];

  return (
    <div>
      <div className="card" style={{ padding: '12px', marginBottom: '12px' }}>
        <StepVisual step={step} />
      </div>
      <div className="teaching-layout">
        <div className="teaching-right">
          <span className={`section-badge ${step.section}`}>
            {step.section === 'encryption' ? 'Part 1: Encryption' : 'Part 2: Digital Signatures'}
          </span>
          <h2 className="step-title">{step.title}</h2>
          <p className="step-description">{step.description}</p>
          <blockquote className="crypto-detail">{step.cryptoDetail}</blockquote>
        </div>
        <div className="teaching-right">
          <MathPanel step={step} />
        </div>
      </div>
      <StepGuide
        currentIndex={currentIndex}
        totalSteps={STEPS.length}
        onPrev={() => setCurrentIndex(i => Math.max(0, i - 1))}
        onNext={() => setCurrentIndex(i => Math.min(STEPS.length - 1, i + 1))}
        onGoTo={setCurrentIndex}
        steps={STEPS}
      />
      <p style={{ fontSize: '11px', color: 'var(--colour-muted)', marginTop: '10px', textAlign: 'center' }}>
        Note: this demonstration uses textbook RSA for clarity. Real-world RSA includes padding schemes (OAEP) to prevent several practical attacks.
      </p>
    </div>
  );
}
