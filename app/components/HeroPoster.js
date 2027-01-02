/* The opening board of the homepage hero, painted with the page itself so the hero
   is never an empty box while the animation script loads. It is the exact picture the
   canvas draws first (public/tmd-hero-animation.js); the script adds .tmd-live to the
   wrapper when it takes over and the poster hides. If the script never runs, this stays.
   Positions are the canvas layout as percentages (functions L and drawPaper there);
   font sizes and the underline widths are in lib/homepage-styles.js. Change both together. */
const PROBLEMS = ['Insurance runaround', 'Rotating providers', 'Chatbot medicine', 'Long wait times', 'Outrageous bills'];

const BOARD = {
  desktop: { top: 20.5, row: 13, rule: 0.62, ruleX: ['2.2%', '97.8%'], margin: ['9.6%', '8%', '93%'], textX: '11.2%', numX: '9%' },
  mobile: { top: 19.5, row: 11.2, rule: 0.7, ruleX: ['3.5%', '96.5%'], margin: ['18.5%', '7%', '94%'], textX: '22%' },
};
const pct = (n) => `${+n.toFixed(3)}%`;
// Canvas "middle" text sits this far above its alphabetic baseline, per font.
const HAND = '0.2664em';
const MONO = '0.2563em';

export default function HeroPoster({ variant }) {
  const b = BOARD[variant];
  const y = (i) => b.top + i * b.row;
  return (
    <svg className={`tmd-poster tmd-poster-${variant}`} aria-hidden="true" focusable="false">
      {PROBLEMS.map((_, i) => (
        <line key={i} x1={b.ruleX[0]} x2={b.ruleX[1]} y1={pct(y(i) + b.row * b.rule)} y2={pct(y(i) + b.row * b.rule)} stroke="rgba(0,80,100,0.053)" strokeWidth="0.7" />
      ))}
      <line x1={b.margin[0]} x2={b.margin[0]} y1={b.margin[1]} y2={b.margin[2]} stroke="rgba(200,90,80,0.15)" strokeWidth="1.1" />
      {variant === 'desktop' && (
        <g className="tmd-poster-mono">
          <text x="11.2%" y="11.5%" dy={MONO} fill="rgba(175,50,42,0.65)">WHAT&apos;S BROKEN</text>
          <rect className="tmd-poster-u1" x="11.2%" y="14.2%" height="0.9" fill="rgba(175,50,42,0.22)" />
          <text x="52.2%" y="11.5%" dy={MONO} fill="rgba(0,95,100,0.70)">THE TELEDIRECTMD WAY</text>
          <rect className="tmd-poster-u2" x="52.2%" y="14.2%" height="0.9" fill="rgba(0,95,100,0.22)" />
          <line x1="49.5%" x2="49.5%" y1="12.5%" y2="79.7%" stroke="rgba(0,80,90,0.09)" strokeWidth="0.8" strokeDasharray="4 9" />
        </g>
      )}
      {PROBLEMS.map((t, i) => (
        <text key={t} className="tmd-poster-hand" x={b.textX} y={pct(y(i))} dy={HAND}>{t}</text>
      ))}
      {b.numX && PROBLEMS.map((t, i) => (
        <text key={`n-${t}`} className="tmd-poster-num" x={b.numX} y={pct(y(i))} dy={MONO}>{i + 1}</text>
      ))}
    </svg>
  );
}
