// Desk things, drawn here rather than photographed: a paperclip and a binder clip.

export function Paperclip({ className = '' }) {
  return (
    <svg className={`clip clip--paper ${className}`} viewBox="0 0 26 70" aria-hidden="true" focusable="false">
      <path d="M9 22v32a4 4 0 0 0 8 0V12a8 8 0 0 0-16 0v44a12 12 0 0 0 24 0V22" fill="none" stroke="currentColor"
        strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function BinderClip({ className = '' }) {
  return (
    <svg className={`clip clip--binder ${className}`} viewBox="0 0 48 58" aria-hidden="true" focusable="false">
      <path d="M15 24 10 3h28l-5 21" fill="none" stroke="#b9c0c9" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M5 24h38l-4 26a4 4 0 0 1-4 3H13a4 4 0 0 1-4-3z" fill="#151b24" />
      <path d="M7 27h34" stroke="#3a4352" strokeWidth="1.5" />
    </svg>
  )
}
