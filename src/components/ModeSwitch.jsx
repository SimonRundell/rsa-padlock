/**
 * @param {{ mode: string, onModeChange: function }} props
 */
export default function ModeSwitch({ mode, onModeChange }) {
  return (
    <div className="mode-switch">
      <button className={mode === 'teaching' ? 'active' : ''} onClick={() => onModeChange('teaching')}>
        Teaching Mode
      </button>
      <button className={mode === 'simulation' ? 'active' : ''} onClick={() => onModeChange('simulation')}>
        Simulation
      </button>
    </div>
  );
}
