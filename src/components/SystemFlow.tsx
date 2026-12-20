// A swimlane flowchart of one full trip through an app: who acts, which layer handles it, and what is saved.
// The lanes, boxes and arrows come from src/lib/caseStudies.ts. Pure SVG drawn on the server, no JavaScript needed.
import type { FlowEdge as Edge, FlowNode as Node } from '@/lib/caseStudies';


const LANE_W = 200;
const TOP = 56;
const ROW_H = 104;
const W = 168;
const H = 64;
const DH = 84;

const cx = (n: Node) => n.lane * LANE_W + LANE_W / 2;
const cy = (n: Node) => TOP + (n.row - 1) * ROW_H + 50;
const hh = (n: Node) => (n.kind === 'decision' ? DH : H) / 2;

function path(e: Edge, byId: Record<string, Node>) {
  const a = byId[e.from];
  const b = byId[e.to];
  const ax = cx(a);
  const bx = cx(b);
  const ay = cy(a);
  const by = cy(b);
  const half = W / 2;
  if (e.route === 'h') {
    const dir = bx > ax ? 1 : -1;
    const x1 = ax + dir * (a.kind === 'decision' ? half : half);
    const x2 = bx - dir * half;
    return { d: `M${x1} ${ay} H${x2}`, lx: (x1 + x2) / 2, ly: ay - 8, anchor: 'middle' as const };
  }
  if (e.route === 'hv') {
    const x1 = ax + half;
    return { d: `M${x1} ${ay} H${bx} V${by + hh(b)}`, lx: x1 + 8, ly: ay - 8, anchor: 'start' as const };
  }
  const y1 = ay + hh(a);
  const y2 = by - hh(b);
  const mid = (y1 + y2) / 2;
  const d = ax === bx ? `M${ax} ${y1} V${y2}` : `M${ax} ${y1} V${mid} H${bx} V${y2}`;
  return { d, lx: bx + 8, ly: y2 - 8, anchor: 'start' as const };
}

export default function SystemFlow({ lanes, nodes, edges, alt }: { lanes: string[]; nodes: Node[]; edges: Edge[]; alt: string }) {
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const height = TOP + Math.max(...nodes.map((n) => n.row)) * ROW_H;
  const width = LANE_W * lanes.length;
  return (
    <figure className="overflow-hidden rounded-card bg-paper ring-1 ring-line">
      <div className="overflow-x-auto" data-lenis-prevent>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={alt}
          className="block h-auto min-w-[56rem] w-full font-sans">
          <defs>
            <marker id="sf-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill="#8a8a86" />
            </marker>
          </defs>

          {/* Lanes */}
          {lanes.map((l, i) => (
            <g key={l}>
              <rect x={i * LANE_W} y={0} width={LANE_W} height={height} fill={i % 2 ? '#e3e3e0' : '#ececea'} opacity={0.7} />
              <text x={i * LANE_W + LANE_W / 2} y={32} textAnchor="middle" className="fill-ink" style={{ font: '700 13px var(--font-jetbrains), monospace', textTransform: 'uppercase', letterSpacing: '0.02em' }}>
                {l}
              </text>
            </g>
          ))}
          <line x1={0} x2={width} y1={TOP - 8} y2={TOP - 8} stroke="#d9d9d5" />

          {/* Arrows */}
          {edges.map((e) => {
            const p = path(e, byId);
            return (
              <g key={`${e.from}-${e.to}`}>
                <path d={p.d} fill="none" stroke="#8a8a86" strokeWidth={1.6} strokeDasharray={e.dashed ? '5 4' : undefined} markerEnd="url(#sf-arrow)" />
                {e.label && (
                  <text x={p.lx} y={p.ly} textAnchor={p.anchor} fill="#555" style={{ font: '600 11px var(--font-jetbrains), monospace' }}>
                    {e.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* Steps */}
          {nodes.map((n) => {
            const x = cx(n) - W / 2;
            const y = cy(n) - hh(n);
            const dark = n.kind === 'step' || n.kind === 'store';
            const fill = n.kind === 'start' ? '#ff5b1f' : n.kind === 'decision' ? '#ffffff' : '#1b1b1b';
            const text = dark ? '#ffffff' : '#141414';
            const sub = dark ? '#c9c9c5' : n.kind === 'start' ? '#141414' : '#555';
            return (
              <g key={n.id}>
                {n.kind === 'decision' ? (
                  <polygon points={`${cx(n)},${y} ${x + W},${cy(n)} ${cx(n)},${y + DH} ${x},${cy(n)}`} fill={fill} stroke="#141414" strokeWidth={1.5} />
                ) : (
                  <rect x={x} y={y} width={W} height={H} rx={n.kind === 'start' ? 32 : 12} fill={fill} />
                )}
                <text x={cx(n)} y={n.lines.length ? cy(n) - (n.lines.length > 1 ? 14 : 7) : cy(n) + 4} textAnchor="middle" fill={text} style={{ font: '700 13px var(--font-archivo), sans-serif' }}>
                  {n.title}
                </text>
                {n.lines.map((ln, i) => (
                  <text key={ln} x={cx(n)} y={cy(n) + (n.lines.length > 1 ? 3 : 12) + i * 14} textAnchor="middle" fill={sub} style={{ font: '500 11px var(--font-archivo), sans-serif' }}>
                    {ln}
                  </text>
                ))}
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption className="mono flex flex-wrap gap-x-6 gap-y-1 border-t border-line px-4 py-3 text-muted">
        <span>Solid arrow: the app calls the next step</span>
        <span>Dashed arrow: happens in the background</span>
        <span className="sm:ml-auto md:hidden">Scroll sideways to see it all</span>
      </figcaption>
    </figure>
  );
}
