'use client'

// The progress bars under a slideshow. The current bar fills over --slide-time (a CSS animation);
// when it is full, onDone moves to the next slide. Clicking a bar shows that slide.
// With "reduce motion" there is no animation, so nothing moves on its own.
export default function Bars({ slides, cur, onPick, onDone, label, paused, onPause }) {
  return (
    <div className="bars-row">
      <div className="bars" role="group" aria-label={label}>
        {slides.map((s, i) => (
          <button key={i} type="button" className="bar" aria-label={`${i + 1} of ${slides.length}: ${s.label}`}
            aria-current={i === cur ? 'true' : undefined} onClick={() => onPick(i)}>
            <span key={i === cur ? `on-${cur}` : 'off'} className={`bar-fill${i < cur ? ' is-past' : ''}`}
              onAnimationEnd={i === cur ? onDone : undefined} />
          </button>
        ))}
      </div>
      <button type="button" className="bars-pause" onClick={onPause} aria-pressed={paused}>
        {paused ? 'Play' : 'Pause'}
      </button>
    </div>
  )
}
