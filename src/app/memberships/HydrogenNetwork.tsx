// Decorative hydrogen "network": glowing nodes joined by fine lines (inspired
// by Hydrogen Scotland's connected map and the HEA's molecule shapes), drawn in
// Hiflux blues on a light background. Purely decorative.
const NODES: [number, number, number][] = [
  [80, 70, 7], [190, 40, 5], [300, 95, 9], [420, 50, 6], [520, 120, 8],
  [140, 170, 6], [250, 200, 11], [370, 185, 7], [480, 230, 6], [60, 260, 5],
  [170, 300, 8], [300, 310, 6], [410, 300, 9], [530, 330, 5], [230, 390, 7], [360, 400, 6], [470, 410, 7],
];
const LINKS: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [2, 6], [6, 7], [3, 7], [7, 8], [4, 8], [5, 9], [9, 10], [6, 10],
  [10, 11], [6, 11], [11, 12], [7, 12], [12, 13], [8, 13], [10, 14], [11, 14], [14, 15], [12, 15], [15, 16], [13, 16], [12, 16],
];

export default function HydrogenNetwork({ dark = false }: { dark?: boolean }) {
  return (
    <svg viewBox="0 0 600 460" role="presentation" aria-hidden style={{ width: "100%", height: "100%", overflow: "visible" }}>
      <defs>
        <radialGradient id="hn-glow">
          <stop offset="0" stopColor={dark ? "#3FA9F5" : "#4FA3E3"} stopOpacity={dark ? 0.75 : 0.55} />
          <stop offset="1" stopColor="#4FA3E3" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hn-line" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7FB8E6" />
          <stop offset="1" stopColor="#0072BC" />
        </linearGradient>
      </defs>
      {LINKS.map(([a, b], i) => (
        <line key={i} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} stroke={dark ? "#5FB4F0" : "url(#hn-line)"} strokeWidth={dark ? 1.1 : 1.4} opacity={dark ? 0.7 : 0.55} />
      ))}
      {NODES.map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r * (dark ? 4.5 : 3.2)} fill="url(#hn-glow)">
            <animate attributeName="opacity" values="0.5;1;0.5" dur={`${3 + (i % 4)}s`} repeatCount="indefinite" />
          </circle>
          <circle cx={x} cy={y} r={r} fill={dark ? (i % 2 ? "#BFE3FF" : "#6CC2FF") : i % 3 === 0 ? "#00539B" : i % 3 === 1 ? "#0072BC" : "#4FA3E3"} />
          <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.35} fill="#fff" opacity="0.6" />
        </g>
      ))}
    </svg>
  );
}
