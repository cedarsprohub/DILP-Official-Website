/* The five discipline tags, in the colours the Figma palette assigns them. */

const TAGS = {
  'tag--data': 'bg-yellow-1 text-yellow-ink',
  'tag--core-green': 'bg-mint-1 text-mint-ink',
  'tag--design': 'bg-peach-1 text-peach-ink-strong',
  'tag--core-blue': 'bg-blue-pale text-blue-6',
  'tag--media': 'bg-lilac-1 text-lilac-ink',
};

export default function Tag({ variant = 'tag--core-blue', className = '', children }) {
  return (
    <span
      className={`self-start rounded-md px-2.5 py-1.5 text-[10px] font-semibold tracking-[0.6px] ${
        TAGS[variant] || TAGS['tag--core-blue']
      } ${className}`}
    >
      {children}
    </span>
  );
}

/* -------------------------------------------------------------------------
   The grey pill carrying the two facts every track repeats: how long it
   runs and where. The rule between them is a 1px divider, not a character.
   ------------------------------------------------------------------------- */

export function MetaPill({ items, tight = false, iconSize = 20, className = '' }) {
  const box = iconSize === 16 ? 'size-4' : 'size-5';
  return (
    <div
      className={`flex items-center gap-3 rounded-3xl bg-text-1 py-2 ${tight ? 'px-3' : 'px-4'} ${className}`}
    >
      {items.map((item, i) => (
        <span key={item.label} className="contents">
          {i > 0 && <span className="h-[21px] w-px flex-none bg-text-3" />}
          <span className="flex items-center gap-2">
            <span className={`grid ${box} flex-none place-items-center`} aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.icon} alt="" className="h-auto w-auto max-w-none" />
            </span>
            <span className="text-xs font-medium whitespace-nowrap text-text-8">{item.label}</span>
          </span>
        </span>
      ))}
    </div>
  );
}
