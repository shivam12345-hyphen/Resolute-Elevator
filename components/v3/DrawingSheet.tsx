import type { CSSProperties } from 'react';

// A generic drawing sheet: plan view of a hoistway, a section through the shaft, and a title block.
// It is an illustration of what a drawing set contains, not a Resolute project drawing.
// To show a real sheet instead, export it as an image into /public/drawings/ and render it
// with next/image in place of this component.
const K = (i: number): CSSProperties => ({ ['--k' as string]: i });
const T = (x: number, y: number, s: string, extra = '') => (
  <text x={x} y={y} className={`dw-t ${extra}`}>{s}</text>
);

export default function DrawingSheet() {
  return (
    <svg className="dw" viewBox="0 0 520 560" role="img" aria-label="Illustrative drawing sheet showing a plan view of an elevator hoistway and a section through the shaft">
      <defs>
        <pattern id="dw-h" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="currentColor" strokeWidth="1" />
        </pattern>
      </defs>

      {/* sheet border */}
      <rect className="ln" pathLength={1} style={K(0)} x="6" y="6" width="508" height="548" />

      {/* plan view */}
      {T(40, 40, 'Plan view', 'cap')}
      <path className="ln" pathLength={1} style={K(1)} strokeWidth="2.2" d="M60 56H240V226H190M110 226H60Z" />
      <rect className="ln" pathLength={1} style={K(2)} x="70" y="66" width="160" height="150" />
      <rect className="dw-fill" style={K(5)} x="96" y="88" width="108" height="96" />
      <rect className="ln" pathLength={1} style={K(3)} x="96" y="88" width="108" height="96" />
      <path className="ln" pathLength={1} style={K(4)} d="M96 184H204M132 184V196M168 184V196M110 226V196M190 226V196M110 196H190" />
      <rect className="ln" pathLength={1} style={K(4)} x="82" y="116" width="7" height="40" />
      <rect className="ln" pathLength={1} style={K(4)} x="211" y="116" width="7" height="40" />
      <path className="ln dash" pathLength={1} style={K(5)} d="M40 136H262M150 36V246" />
      {T(248, 96, 'Hoistway', 'lab')}
      {T(248, 140, 'Cab', 'lab')}
      {T(248, 214, 'Entrance', 'lab')}
      <path className="ln thin" pathLength={1} style={K(6)} d="M242 92H236M210 136H246M192 210H246" />

      {/* section */}
      {T(318, 40, 'Section', 'cap')}
      <rect className="ln" pathLength={1} style={K(2)} x="330" y="60" width="130" height="300" strokeWidth="2.2" />
      <rect className="dw-fill" style={K(6)} x="350" y="215" width="90" height="85" />
      <rect className="ln" pathLength={1} style={K(4)} x="350" y="215" width="90" height="85" />
      {[100, 200, 300].map((y, i) => (
        <g key={y}>
          <rect className="ln hatch" pathLength={1} style={K(3 + i)} x="300" y={y} width="30" height="9" />
          <rect className="ln hatch" pathLength={1} style={K(3 + i)} x="460" y={y} width="30" height="9" />
          <path className="ln thin" pathLength={1} style={K(5 + i)} d={`M330 ${y}V${y - 40}`} />
        </g>
      ))}
      <rect className="ln hatch" pathLength={1} style={K(5)} x="310" y="360" width="170" height="12" />
      <rect className="dw-hat" x="310" y="360" width="170" height="12" fill="url(#dw-h)" />
      {T(344, 84, 'Overhead', 'lab')}
      {T(344, 130, 'Landing', 'lab')}
      {T(358, 262, 'Cab', 'lab')}
      {T(344, 344, 'Pit', 'lab')}

      {/* notes */}
      {T(40, 290, 'General notes', 'cap')}
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} className="ln note" pathLength={1} style={K(7 + i)} d={`M40 ${312 + i * 16}H${i % 2 ? 230 : 262}`} />
      ))}

      {/* title block */}
      <path className="ln" pathLength={1} style={K(8)} d="M6 430H514M330 430V554M330 492H514" />
      {T(24, 462, 'Resolute Design Studio', 'ttl')}
      {T(24, 488, 'Pit, hoistway and shaft drawings', 'sub')}
      {T(24, 530, 'Made for your project from the answers you give', 'sub')}
      {T(346, 462, 'Sheet', 'cap')}
      {T(346, 484, '01', 'ttl')}
      {T(346, 520, 'Illustrative sheet', 'sub')}
    </svg>
  );
}
