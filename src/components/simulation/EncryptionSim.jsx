import { N, E, D } from '../../constants/rsaParams';

/**
 * @param {{ state: Object }} props — state from useRSAState
 */
export default function EncryptionSim({ state }) {
  const { encryptInput, setEncryptInput, encryptedNums, decryptedText, encryptValid } = state;

  return (
    <div className={`simulation-grid encryption`}>
      {/* Bob's column */}
      <div className="card lane">
        <div className="lane-header bob">📤 Bob — Sender</div>
        <div className="input-label">Bob's message</div>
        <input
          className="input-field"
          type="text"
          value={encryptInput}
          onChange={e => setEncryptInput(e.target.value.slice(0, 12))}
          placeholder="Type a message..."
          maxLength={12}
        />
        <div className="char-count">{encryptInput.length}/12 characters</div>
        {!encryptValid.valid && (
          <div className="validation-warn">⚠ Some characters cannot be encrypted (code ≥ 3233)</div>
        )}
        <div className="section-label">ASCII codes (plaintext M):</div>
        <div className="number-stream">
          {[...encryptInput].map((c, i) => (
            <span key={i} className="num-chip plaintext" title={`'${c}'`}>{c.charCodeAt(0)}</span>
          ))}
        </div>
        <div className="sim-key-area">
          <span className="key-badge public">🔓 Public key (n=3233, e=17)</span>
        </div>
        <div className="arrow-down">↓</div>
        <div className="arrow-label">C = M^17 mod 3233</div>
        <div className="section-label">Ciphertext values C:</div>
        <div className="number-stream">
          {encryptedNums.map((n, i) => (
            <span key={i} className="num-chip cipher">{n}</span>
          ))}
        </div>
      </div>

      {/* Alice's column */}
      <div className="card lane">
        <div className="lane-header alice">🔑 Alice — Recipient</div>
        <div className="section-label">Receives ciphertext C:</div>
        <div className="number-stream">
          {encryptedNums.map((n, i) => (
            <span key={i} className="num-chip cipher">{n}</span>
          ))}
        </div>
        <div className="sim-key-area">
          <span className="key-badge private">🗝 Private key (n=3233, d=2753)</span>
        </div>
        <div className="arrow-down">↓</div>
        <div className="arrow-label">M = C^2753 mod 3233</div>
        <div className="section-label">Decrypted ASCII codes:</div>
        <div className="number-stream">
          {decryptedText.split('').map((c, i) => (
            <span key={i} className="num-chip plaintext" title={`'${c}'`}>{c.charCodeAt(0)}</span>
          ))}
        </div>
        <div className="section-label">Recovered message:</div>
        <div className="result-box">{decryptedText || '—'}</div>
        {decryptedText && decryptedText === encryptInput && (
          <div className="success-badge">✓ Message received correctly</div>
        )}
      </div>

      {/* Eve's column */}
      <div className="card lane">
        <div className="lane-header eve">👁 Eve — Attacker</div>
        <div className="section-label">Intercepted ciphertext C:</div>
        <div className="number-stream">
          {encryptedNums.map((n, i) => (
            <span key={i} className="num-chip cipher">{n}</span>
          ))}
        </div>
        <div className="sim-key-area">
          <span className="key-badge public">🔓 Public key only (n=3233, e=17)</span>
        </div>
        <div className="arrow-down">↓</div>
        <div className="blocked-box">🔒 Cannot decrypt<br /><span style={{ fontSize: '10px' }}>Needs private key (d)</span></div>
        <div style={{ fontSize: '11px', color: 'var(--colour-muted)', marginTop: '6px', lineHeight: '1.5' }}>
          Eve knows n=3233, e=17, and all C values. To find d she must factor n=3233 into 61×53. For a real 2048-bit RSA key, this would take longer than the age of the universe.
        </div>
      </div>
    </div>
  );
}
