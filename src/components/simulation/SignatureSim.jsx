import { useState } from 'react';
import { E, N } from '../../constants/rsaParams';
import { verifySignature, signMessage } from '../../utils/rsaMath';

/**
 * @param {{ state: Object }} props — state from useRSAState
 */
export default function SignatureSim({ state }) {
  const { signInput, setSignInput, signatureNums, verifiedText, signValid } = state;
  const [tamperedMsg, setTamperedMsg] = useState('');
  const [isTampered, setIsTampered] = useState(false);

  const handleTamper = () => {
    if (!signInput) return;
    // Change the first character
    const chars = [...signInput];
    const newChar = chars[0] === 'X' ? 'Y' : 'X';
    chars[0] = newChar;
    setTamperedMsg(chars.join(''));
    setIsTampered(true);
  };

  const handleReset = () => {
    setIsTampered(false);
    setTamperedMsg('');
  };

  // Verify the original signature against the tampered message
  const tamperedVerification = isTampered && signatureNums.length
    ? verifySignature(signatureNums, E, N)
    : null;
  const tamperedMatch = tamperedVerification === tamperedMsg;

  return (
    <div className="simulation-grid signature">
      {/* Alice's column */}
      <div className="card lane">
        <div className="lane-header alice">✍️ Alice — Signer</div>
        <div className="input-label">Alice's message to sign</div>
        <input
          className="input-field"
          type="text"
          value={signInput}
          onChange={e => setSignInput(e.target.value.slice(0, 12))}
          placeholder="Type a message..."
          maxLength={12}
        />
        {!signValid.valid && (
          <div className="validation-warn">⚠ Some characters cannot be signed (code ≥ 3233)</div>
        )}
        <div className="section-label">ASCII codes (plaintext M):</div>
        <div className="number-stream">
          {[...signInput].map((c, i) => (
            <span key={i} className="num-chip plaintext" title={`'${c}'`}>{c.charCodeAt(0)}</span>
          ))}
        </div>
        <div className="sim-key-area">
          <span className="key-badge private">🗝 Private key (n=3233, d=2753)</span>
        </div>
        <div className="arrow-down">↓</div>
        <div className="arrow-label">S = M^2753 mod 3233</div>
        <div className="section-label">Signature values S:</div>
        <div className="number-stream">
          {signatureNums.map((s, i) => (
            <span key={i} className="num-chip sig-chip">{s}</span>
          ))}
        </div>
        <div style={{ fontSize: '11px', color: 'var(--colour-muted)' }}>
          This signature is mathematically bound to this exact message.
        </div>
      </div>

      {/* Bob's column */}
      <div className="card lane">
        <div className="lane-header bob">🔍 Bob — Verifier</div>
        <div className="section-label">Receives: message + signature S:</div>
        <div className="number-stream">
          {signatureNums.map((s, i) => (
            <span key={i} className="num-chip sig-chip">{s}</span>
          ))}
        </div>
        <div className="sim-key-area">
          <span className="key-badge public">🔓 Public key (n=3233, e=17)</span>
        </div>
        <div className="arrow-down">↓</div>
        <div className="arrow-label">V = S^17 mod 3233</div>
        <div className="section-label">Verified codes → text:</div>
        <div className="number-stream">
          {verifiedText.split('').map((c, i) => (
            <span key={i} className="num-chip plaintext" title={`'${c}'`}>{c.charCodeAt(0)}</span>
          ))}
        </div>
        <div className="result-box">{verifiedText || '—'}</div>
        {verifiedText && verifiedText === signInput && (
          <div className="success-badge">✓ Signature verified — message is from Alice and unaltered</div>
        )}

        <div style={{ borderTop: '1px solid var(--colour-border)', paddingTop: '8px', marginTop: '4px' }}>
          <div style={{ fontSize: '11px', fontWeight: '600', marginBottom: '6px', color: 'var(--colour-text)' }}>
            Tamper demo:
          </div>
          {!isTampered ? (
            <div className="tamper-controls">
              <button className="tamper-btn" onClick={handleTamper} disabled={!signInput}>
                ✎ Tamper with message
              </button>
              <span style={{ fontSize: '11px', color: 'var(--colour-muted)' }}>Changes first character</span>
            </div>
          ) : (
            <div>
              <div style={{ fontSize: '11px', marginBottom: '4px', color: 'var(--colour-text)' }}>
                Tampered message: <strong style={{ fontFamily: 'Courier New', color: 'var(--colour-eve)' }}>{tamperedMsg}</strong>
              </div>
              <div style={{ fontSize: '11px', marginBottom: '4px', color: 'var(--colour-muted)' }}>
                Original signature still: {signatureNums.slice(0, 3).join(', ')}...
              </div>
              <div style={{ fontSize: '11px', marginBottom: '6px' }}>
                Verification recovers: <span style={{ fontFamily: 'Courier New' }}>{tamperedVerification}</span>
              </div>
              {!tamperedMatch && (
                <div className="fail-badge">✗ Signature invalid — tampering detected!</div>
              )}
              <div style={{ marginTop: '6px' }}>
                <button className="reset-btn" onClick={handleReset}>↩ Reset</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
