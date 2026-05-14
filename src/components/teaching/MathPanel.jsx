/**
 * @param {{ step: Object }} props
 */
export default function MathPanel({ step }) {
  if (!step.formula) return null;
  return (
    <div className="math-panel">
      {step.formulaLabel && <p className="math-label">{step.formulaLabel}</p>}
      <pre className="formula">{step.formula}</pre>
    </div>
  );
}
