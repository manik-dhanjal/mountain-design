// The few line icons the site needs (paths from the Feather set, MIT).
const paths = {
  close: <path d="M18 6 6 18M6 6l12 12" />,
  prev: <path d="m15 18-6-6 6-6" />,
  next: <path d="m9 18 6-6-6-6" />,
}

export default function Icon({ name, size = 20, strokeWidth = 1.6 }) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {paths[name]}
    </svg>
  )
}
