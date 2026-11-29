// The mark on every button: eight short strokes around a centre, like the sun over a ridge.
// On hover they turn like a spinner (see .ticks in globals.css).
export default function Ticks({ className = 'ticks' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x="11" y="2" width="2" height="5.5" rx="1" transform={`rotate(${i * 45} 12 12)`} />
      ))}
    </svg>
  )
}
