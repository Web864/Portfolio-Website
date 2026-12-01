// Infinite scrolling list of skills. Pauses on hover; wraps as a static list for reduced motion
// (see index.css). The duplicate group is hidden from assistive technology.
export default function Marquee({ items, label = 'Skills and tools' }) {
  return (
    <div className="marquee overflow-hidden" role="group" aria-label={label}>
      <div className="marquee-track">
        <div className="marquee-group">
          {items.map((i) => (
            <span key={i} className="chip whitespace-nowrap">
              {i}
            </span>
          ))}
        </div>
        <div className="marquee-group" aria-hidden="true">
          {items.map((i) => (
            <span key={i} className="chip whitespace-nowrap">
              {i}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
