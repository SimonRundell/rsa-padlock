/**
 * @param {{ simMode: string, onSimModeChange: function }} props
 */
export default function SimModeSwitch({ simMode, onSimModeChange }) {
  return (
    <div className="sim-mode-switch">
      <button
        className={simMode === 'encryption' ? 'active-enc' : ''}
        onClick={() => onSimModeChange('encryption')}
      >
        🔒 Encryption
      </button>
      <button
        className={simMode === 'signature' ? 'active-sig' : ''}
        onClick={() => onSimModeChange('signature')}
      >
        ✍️ Signature
      </button>
    </div>
  );
}
