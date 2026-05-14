/**
 * @param {{ step: Object }} props
 */
export default function StepVisual({ step }) {
  const scene = step.scene;
  const hl = step.highlight || [];

  // Reusable SVG elements
  function OpenPadlock({ x, y, label, glow }) {
    return (
      <g transform={`translate(${x},${y})`}>
        {glow && <rect x="-6" y="-6" width="62" height="57" rx="10" fill="none" stroke="#f59e0b" strokeWidth="2.5" />}
        <rect x="0" y="16" width="50" height="38" rx="8" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
        <path d="M12 16 Q12 -2 25 -2 Q38 -2 38 16" fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="25" cy="35" r="5" fill="#2563eb" opacity="0.4" />
        {label && <text x="25" y="65" textAnchor="middle" fill="#2563eb" fontSize="10" fontFamily="Courier New">{label}</text>}
      </g>
    );
  }

  function ClosedPadlock({ x, y, label, glow }) {
    return (
      <g transform={`translate(${x},${y})`}>
        {glow && <rect x="-6" y="-6" width="62" height="57" rx="10" fill="none" stroke="#f59e0b" strokeWidth="2.5" />}
        <rect x="0" y="16" width="50" height="38" rx="8" fill="#f3e8ff" stroke="#7c3aed" strokeWidth="2" />
        <path d="M12 20 L12 8 Q12 -2 25 -2 Q38 -2 38 8 L38 20" fill="none" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="25" cy="35" r="5" fill="#7c3aed" opacity="0.5" />
        {label && <text x="25" y="65" textAnchor="middle" fill="#7c3aed" fontSize="10" fontFamily="Courier New">{label}</text>}
      </g>
    );
  }

  function PrivateKey({ x, y, label, glow }) {
    return (
      <g transform={`translate(${x},${y})`}>
        {glow && <rect x="-6" y="-8" width="70" height="30" rx="6" fill="none" stroke="#f59e0b" strokeWidth="2.5" />}
        <circle cx="10" cy="6" r="9" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
        <circle cx="10" cy="6" r="5" fill="none" stroke="#b45309" strokeWidth="1.5" />
        <rect x="18" y="2" width="36" height="8" rx="2" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
        <rect x="42" y="9" width="4" height="7" rx="1" fill="#b45309" />
        <rect x="34" y="9" width="4" height="5" rx="1" fill="#b45309" />
        {label && <text x="27" y="22" textAnchor="middle" fill="#b45309" fontSize="10" fontFamily="Courier New">{label}</text>}
      </g>
    );
  }

  function Person({ x, y, name, colour }) {
    return (
      <g transform={`translate(${x},${y})`}>
        <circle cx="0" cy="0" r="14" fill={colour} opacity="0.9" />
        <text x="0" y="5" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold" fontFamily="Trebuchet MS">{name[0]}</text>
        <path d="M-14 22 Q-16 36 0 36 Q16 36 14 22 Z" fill={colour} opacity="0.7" />
        <text x="0" y="52" textAnchor="middle" fill={colour} fontSize="11" fontFamily="Trebuchet MS" fontWeight="600">{name}</text>
      </g>
    );
  }

  function MsgBox({ x, y, label, glow, text }) {
    return (
      <g transform={`translate(${x},${y})`}>
        {glow && <rect x="-6" y="-6" width="72" height="52" rx="8" fill="none" stroke="#f59e0b" strokeWidth="2.5" />}
        <rect x="0" y="0" width="60" height="40" rx="6" fill="#f0fdf4" stroke="#16a34a" strokeWidth="2" />
        {text ? (
          <text x="30" y="26" textAnchor="middle" fill="#15803d" fontSize="13" fontFamily="Courier New" fontWeight="bold">{text}</text>
        ) : (<>
          <line x1="8" y1="12" x2="52" y2="12" stroke="#16a34a" strokeWidth="1.5" opacity="0.6" />
          <line x1="8" y1="20" x2="52" y2="20" stroke="#16a34a" strokeWidth="1.5" opacity="0.6" />
          <line x1="8" y1="28" x2="40" y2="28" stroke="#16a34a" strokeWidth="1.5" opacity="0.6" />
        </>)}
        {label && <text x="30" y="52" textAnchor="middle" fill="#16a34a" fontSize="10" fontFamily="Courier New">{label}</text>}
      </g>
    );
  }

  function Envelope({ x, y, sealed, glow, label }) {
    return (
      <g transform={`translate(${x},${y})`}>
        {glow && <rect x="-6" y="-6" width="72" height="58" rx="8" fill="none" stroke="#f59e0b" strokeWidth="2.5" />}
        <rect x="0" y="8" width="60" height="38" rx="4" fill="#ecfeff" stroke="#0891b2" strokeWidth="2" />
        <path d="M0 8 L30 26 L60 8" fill="none" stroke="#0891b2" strokeWidth="2" />
        {sealed && <circle cx="30" cy="27" r="9" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />}
        {sealed && <text x="30" y="32" textAnchor="middle" fill="#dc2626" fontSize="11" fontWeight="bold">A</text>}
        {label && <text x="30" y="58" textAnchor="middle" fill="#0891b2" fontSize="10" fontFamily="Courier New">{label}</text>}
      </g>
    );
  }

  function Arrow({ x1, y1, x2, y2, label, colour }) {
    const c = colour || '#6b7280';
    const dx = x2 - x1, dy = y2 - y1;
    const mx = (x1+x2)/2, my = (y1+y2)/2;
    return (
      <g>
        <defs>
          <marker id={`ah-${x1}-${y1}`} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill={c} />
          </marker>
        </defs>
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth="1.5"
          markerEnd={`url(#ah-${x1}-${y1})`} />
        {label && <text x={mx} y={my - 6} textAnchor="middle" fill={c} fontSize="10" fontFamily="Trebuchet MS">{label}</text>}
      </g>
    );
  }

  function Cross({ x, y }) {
    return (
      <g transform={`translate(${x},${y})`}>
        <circle cx="0" cy="0" r="14" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
        <line x1="-7" y1="-7" x2="7" y2="7" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="7" y1="-7" x2="-7" y2="7" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    );
  }

  function Check({ x, y }) {
    return (
      <g transform={`translate(${x},${y})`}>
        <circle cx="0" cy="0" r="14" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
        <polyline points="-6,0 -1,6 7,-5" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    );
  }

  const scenes = {
    keygen: () => (
      <>
        <Person x={80} y={80} name="Alice" colour="#2563eb" />
        <Arrow x1={110} y1={80} x2={200} y2={60} label="" colour="#6b7280" />
        <Arrow x1={110} y1={80} x2={200} y2={130} label="" colour="#6b7280" />
        <OpenPadlock x={195} y={30} label="Public key" glow={hl.includes('padlock-open')} />
        <PrivateKey x={195} y={115} label="Private key" glow={hl.includes('private-key')} />
        <text x={300} y={100} fill="#6b7280" fontSize="11" fontFamily="Trebuchet MS">Alice generates</text>
        <text x={300} y={116} fill="#6b7280" fontSize="11" fontFamily="Trebuchet MS">her key pair</text>
        <text x={300} y={140} fill="#2563eb" fontSize="11" fontFamily="Courier New">Public:  (n=3233, e=17)</text>
        <text x={300} y={156} fill="#b45309" fontSize="11" fontFamily="Courier New">Private: (n=3233, d=2753)</text>
        <text x={300} y={178} fill="#6b7280" fontSize="10" fontFamily="Trebuchet MS">p=61, q=53 → n=3233</text>
      </>
    ),

    distribute: () => (
      <>
        <Person x={65} y={80} name="Alice" colour="#2563eb" />
        <PrivateKey x={40} y={148} />
        <text x={65} y={170} textAnchor="middle" fill="#b45309" fontSize="9" fontFamily="Trebuchet MS">keeps secret</text>
        <OpenPadlock x={155} y={55} glow={hl.includes('padlock-open')} />
        <OpenPadlock x={220} y={75} glow={hl.includes('padlock-open')} />
        <OpenPadlock x={185} y={125} glow={hl.includes('padlock-open')} />
        <text x={210} y={195} textAnchor="middle" fill="#2563eb" fontSize="10" fontFamily="Trebuchet MS">freely distributed</text>
        <Arrow x1={290} y1={90} x2={350} y2={90} colour="#16a34a" />
        <Arrow x1={290} y1={110} x2={430} y2={130} colour="#dc2626" />
        <Person x={390} y={80} name="Bob" colour="#16a34a" />
        <Person x={480} y={105} name="Eve" colour="#dc2626" />
        <OpenPadlock x={375} y={140} />
        <OpenPadlock x={462} y={162} />
      </>
    ),

    'bob-encrypts': () => (
      <>
        <Person x={75} y={70} name="Bob" colour="#16a34a" />
        <OpenPadlock x={55} y={130} label="Alice's key" />
        <MsgBox x={125} y={140} label="Message" glow={hl.includes('message-box')} />
        <Arrow x1={200} y1={110} x2={310} y2={110} label="Encrypt →" colour="#7c3aed" />
        <ClosedPadlock x={320} y={60} label="Locked" glow={hl.includes('padlock-locked')} />
        <MsgBox x={320} y={130} />
        <text x={348} y={208} textAnchor="middle" fill="#7c3aed" fontSize="10" fontFamily="Courier New">C = M^17 mod 3233</text>
        <text x={490} y={80} fill="#6b7280" fontSize="10" fontFamily="Trebuchet MS">Only Alice's</text>
        <text x={490} y={95} fill="#6b7280" fontSize="10" fontFamily="Trebuchet MS">key opens this</text>
        <text x={420} y={125} fill="#6b7280" fontSize="10" fontFamily="Trebuchet MS">Sent over</text>
        <text x={420} y={140} fill="#6b7280" fontSize="10" fontFamily="Trebuchet MS">the network</text>
      </>
    ),

    'eve-intercepts': () => (
      <>
        <ClosedPadlock x={260} y={70} glow={hl.includes('padlock-locked')} label="Intercepted" />
        <MsgBox x={260} y={140} />
        <text x={287} y={210} textAnchor="middle" fill="#7c3aed" fontSize="10" fontFamily="Courier New">C = [1570, ...]</text>
        <Person x={460} y={90} name="Eve" colour="#dc2626" />
        <OpenPadlock x={430} y={145} label="Has public key" />
        <Arrow x1={435} y1={115} x2={330} y2={115} label="" colour="#dc2626" />
        <Cross x={350} y={115} />
        <text x={460} y={195} textAnchor="middle" fill="#dc2626" fontSize="10" fontFamily="Trebuchet MS">needs d to decrypt!</text>
        <text x={100} y={80} fill="#6b7280" fontSize="10" fontFamily="Trebuchet MS">Eve intercepts</text>
        <text x={100} y={95} fill="#6b7280" fontSize="10" fontFamily="Trebuchet MS">the message but</text>
        <text x={100} y={110} fill="#6b7280" fontSize="10" fontFamily="Trebuchet MS">cannot open it</text>
      </>
    ),

    'alice-decrypts': () => (
      <>
        <ClosedPadlock x={60} y={75} label="Received" />
        <MsgBox x={60} y={148} />
        <Arrow x1={140} y1={120} x2={220} y2={120} colour="#b45309" />
        <PrivateKey x={220} y={110} label="d=2753" glow={hl.includes('private-key')} />
        <Arrow x1={295} y1={120} x2={360} y2={120} colour="#2563eb" />
        <Person x={470} y={80} name="Alice" colour="#2563eb" />
        <OpenPadlock x={365} y={65} glow />
        <MsgBox x={365} y={140} text="Hi" />
        <Check x={450} y={115} />
        <text x={240} y={185} textAnchor="middle" fill="#b45309" fontSize="10" fontFamily="Courier New">M = C^2753 mod 3233</text>
        <text x={420} y={195} textAnchor="middle" fill="#16a34a" fontSize="10" fontFamily="Trebuchet MS">Message recovered!</text>
      </>
    ),

    'sig-intro': () => (
      <>
        <Person x={80} y={80} name="Alice" colour="#2563eb" />
        <PrivateKey x={55} y={148} label="d=2753" glow={hl.includes('private-key')} />
        <Arrow x1={140} y1={100} x2={250} y2={100} label="Signs with" colour="#b45309" />
        <Envelope x={260} y={70} sealed glow={hl.includes('sig-seal')} label="Signed message" />
        <text x={300} y={175} textAnchor="middle" fill="#dc2626" fontSize="10" fontFamily="Trebuchet MS">Wax seal = signature</text>
        <text x={460} y={80} fill="#6b7280" fontSize="10" fontFamily="Trebuchet MS">S = M^d mod n</text>
        <text x={460} y={95} fill="#6b7280" fontSize="10" fontFamily="Trebuchet MS">Only Alice can</text>
        <text x={460} y={110} fill="#6b7280" fontSize="10" fontFamily="Trebuchet MS">create this seal</text>
        <text x={460} y={135} fill="#b45309" fontSize="10" fontFamily="Courier New">d = 2753 (secret)</text>
      </>
    ),

    'sig-verify': () => (
      <>
        <Envelope x={60} y={70} sealed label="Alice's signed msg" />
        <Arrow x1={140} y1={100} x2={230} y2={100} colour="#0891b2" />
        <Person x={340} y={80} name="Bob" colour="#16a34a" />
        <OpenPadlock x={280} y={140} label="Public key" glow={hl.includes('padlock-open')} />
        <Check x={180} y={100} />
        <text x={180} y={150} textAnchor="middle" fill="#16a34a" fontSize="11" fontFamily="Trebuchet MS">Verified ✓</text>
        <text x={460} y={80} fill="#6b7280" fontSize="10" fontFamily="Trebuchet MS">V = S^e mod n</text>
        <text x={460} y={96} fill="#6b7280" fontSize="10" fontFamily="Trebuchet MS">If V = M → valid</text>
        <text x={460} y={112} fill="#16a34a" fontSize="10" fontFamily="Trebuchet MS">Message is authentic</text>
        <text x={460} y={128} fill="#16a34a" fontSize="10" fontFamily="Trebuchet MS">and unaltered ✓</text>
      </>
    ),

    'sig-eve-fails': () => (
      <>
        <Person x={80} y={80} name="Eve" colour="#dc2626" />
        <OpenPadlock x={60} y={148} label="Only public key" glow={hl.includes('padlock-open')} />
        <Arrow x1={140} y1={100} x2={270} y2={100} label="tries to forge" colour="#dc2626" />
        <Envelope x={285} y={70} label="Fake message" />
        <Cross x={350} y={100} />
        <text x={340} y={175} textAnchor="middle" fill="#dc2626" fontSize="10" fontFamily="Trebuchet MS">Cannot create valid seal!</text>
        <text x={490} y={80} fill="#6b7280" fontSize="10" fontFamily="Trebuchet MS">Needs d to forge</text>
        <text x={490} y={96} fill="#6b7280" fontSize="10" fontFamily="Trebuchet MS">d requires factoring n</text>
        <text x={490} y={112} fill="#dc2626" fontSize="10" fontFamily="Trebuchet MS">Infeasible for</text>
        <text x={490} y={128} fill="#dc2626" fontSize="10" fontFamily="Trebuchet MS">large n ✗</text>
      </>
    ),
  };

  const renderScene = scenes[scene];

  return (
    <svg viewBox="0 0 600 220" className="padlock-scene" xmlns="http://www.w3.org/2000/svg">
      <rect width="600" height="220" fill="none" />
      {renderScene ? renderScene() : (
        <text x="300" y="110" textAnchor="middle" fill="#6b7280" fontSize="14">Scene: {scene}</text>
      )}
    </svg>
  );
}
