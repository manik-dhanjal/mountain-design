import Link from 'next/link'
import Ticks from './Ticks'

// A link styled as a button: the label on the left, the ticks on the right.
// tone: ink (navy), paper (white) or lamp (yellow, for enquiries).
export default function Button({ href, children, tone = 'ink', className = '', ...rest }) {
  const cls = `btn btn--${tone} ${className}`.trim()
  const inner = <><span>{children}</span><Ticks /></>
  return href.startsWith('/')
    ? <Link href={href} className={cls} {...rest}>{inner}</Link>
    : <a href={href} className={cls} {...rest}>{inner}</a>
}
