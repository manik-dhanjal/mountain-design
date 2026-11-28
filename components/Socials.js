import Icon from './Icon'
import { links } from '@/data/site'

// Round icon links, e.g. <Socials names={['phone', 'map', 'mail']} />
export default function Socials({ names }) {
  return (
    <div className="socials">
      {names.map(name => {
        const { href, label } = links[name]
        const external = href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {}
        return <a key={name} href={href} aria-label={label} {...external}><Icon name={name} /></a>
      })}
    </div>
  )
}
