import Socials from './Socials'
import { site } from '@/data/site'

export default function Footer() {
  return (
    <footer className="footer">
      <img className="footer-logo" src="/images/logo-square.png" alt={site.name} width="300" height="300" loading="lazy" />
      <div className="footer-info">
        <Socials names={['instagram', 'linkedin']} />
        <p><strong>{site.name}</strong> © 2023</p>
        <p>Designed &amp; Developed by <a href="http://manikdhanjal.com">Manik Dhanjal</a></p>
      </div>
    </footer>
  )
}
