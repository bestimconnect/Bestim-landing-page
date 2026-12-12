// One line drawing per problem (ink strokes, one lime shape). Decorative: hidden from screen readers.
const art = [
  // 1: oil can and a calendar page with a question mark
  <g key="0"><rect x="22" y="70" width="70" height="46" rx="8" /><path d="M92 82h22l12-14M40 70V56h36v14" /><path d="M58 128c0 8-8 8-8 0s8-8 8 0z" className="fill-lime" /><rect x="118" y="20" width="56" height="62" rx="8" /><path d="M118 38h56M136 20v-8M156 20v-8M146 70v1M139 54c0-9 14-9 14 0 0 6-7 6-7 12" /></g>,
  // 2: stack of receipts, one torn
  <g key="1"><path d="M40 20h80v110l-10-8-10 8-10-8-10 8-10-8-10 8-10-8-10 8z" /><path d="M56 48h48M56 66h48M56 84h30" /><path d="M130 52l44 14-8 40-36-12z" className="fill-lime" /></g>,
  // 3: odometer with doubtful digits
  <g key="2"><rect x="16" y="54" width="168" height="52" rx="10" /><path d="M56 54v52M96 54v52M136 54v52" /><path d="M32 94V66l8 8M72 66h10v14H72v14h10M112 66h14v28M152 66l8 28 8-28" /><circle cx="168" cy="30" r="14" className="fill-lime" /><path d="M168 24v7M168 36v1" /></g>,
  // 4: car outline and QR squares
  <g key="3"><path d="M14 96l12-30c3-6 8-10 15-10h50c7 0 12 4 15 10l12 30v18H14z" /><circle cx="38" cy="116" r="10" /><circle cx="98" cy="116" r="10" /><rect x="130" y="30" width="54" height="54" rx="6" /><rect x="140" y="40" width="12" height="12" className="fill-lime" /><rect x="162" y="40" width="12" height="12" /><rect x="140" y="62" width="12" height="12" /><path d="M162 62h12v12" /></g>,
  // 5: coins and monthly bars
  <g key="4"><path d="M26 118V92M54 118V68M82 118V82M110 118V44M138 118V76" /><path d="M14 122h140" /><circle cx="166" cy="50" r="22" className="fill-lime" /><path d="M166 40v20M158 46c0-8 16-8 16 0s-16 6-16 14" /></g>,
];

export function ProblemArt({ n, className = "" }: { n: number; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 200 140" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {art[n]}
    </svg>
  );
}
