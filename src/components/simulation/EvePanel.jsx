/**
 * @param {{ simMode: string, cipherCount: number }} props
 */
export default function EvePanel({ simMode, cipherCount }) {
  return (
    <div className="eve-panel">
      <strong>👁 Eve's perspective:</strong>{' '}
      {simMode === 'encryption' ? (
        <>
          Eve intercepts {cipherCount} ciphertext value{cipherCount !== 1 ? 's' : ''}.
          She needs <strong>d</strong> to decrypt. Finding d requires factoring n=3233 = p×q.
          For educational purposes n is tiny — real RSA uses n ≈ 2<sup>2048</sup>.
        </>
      ) : (
        <>
          Eve can verify Alice's signatures using the public key — but she cannot forge a new
          signature without the private key <strong>d</strong>. Computing d requires factoring n.
        </>
      )}
    </div>
  );
}
