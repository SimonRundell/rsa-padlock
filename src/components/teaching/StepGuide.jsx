/**
 * @param {{ currentIndex: number, totalSteps: number, onPrev: function, onNext: function, onGoTo: function, steps: Array }} props
 */
export default function StepGuide({ currentIndex, totalSteps, onPrev, onNext, onGoTo, steps }) {
  return (
    <div className="step-guide">
      <button className="nav-btn" onClick={onPrev} disabled={currentIndex === 0}>← Prev</button>
      <div className="step-dots">
        {steps.map((step, i) => (
          <button
            key={step.id}
            className={`step-dot ${i === currentIndex ? (step.section === 'signature' ? 'active-sig' : 'active-enc') : ''}`}
            onClick={() => onGoTo(i)}
            title={step.title}
          />
        ))}
      </div>
      <button className="nav-btn" onClick={onNext} disabled={currentIndex === totalSteps - 1}>Next →</button>
    </div>
  );
}
