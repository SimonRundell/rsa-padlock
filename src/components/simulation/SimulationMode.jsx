import { useState } from 'react';
import { useRSAState } from '../../hooks/useRSAState';
import SimModeSwitch from './SimModeSwitch';
import EncryptionSim from './EncryptionSim';
import SignatureSim from './SignatureSim';
import EvePanel from './EvePanel';

/**
 * Simulation Mode — interactive RSA arithmetic.
 */
export default function SimulationMode() {
  const [simMode, setSimMode] = useState('encryption');
  const state = useRSAState();

  return (
    <div>
      <div className="key-summary">
        <span className="key-badge public">🔓 Public key (n=3233, e=17)</span>
        <span className="key-badge private">🗝 Private key (n=3233, d=2753)</span>
        <span className="key-summary-note">Alice's RSA keys. Public key is freely shared; private key never leaves Alice.</span>
      </div>

      <SimModeSwitch simMode={simMode} onSimModeChange={setSimMode} />

      {simMode === 'encryption' ? (
        <EncryptionSim state={state} />
      ) : (
        <SignatureSim state={state} />
      )}

      <EvePanel simMode={simMode} cipherCount={state.encryptedNums.length} />
    </div>
  );
}
