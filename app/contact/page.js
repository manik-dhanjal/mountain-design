import Hero from '@/components/Hero'
import Socials from '@/components/Socials'
import { formAction, links, site } from '@/data/site'

export const metadata = { title: 'Enquire now' }

const cities = ['Bangalore', 'Chennai', 'Delhi', 'Gurgaon', 'Hyderabad', 'Kolkata', 'Mumbai', 'Pune', 'Other']

export default function Contact() {
  return (
    <>
      <Hero image="img-8741-1.jpg" title="Get in touch" />

      <section className="container contact">
        <div className="contact-details">
          <a href={links.mail.href}>{site.email}</a>
          <a href={links.phone.href}>{site.phone}</a>
          <address><small>The Dak Bungalows,</small>{site.address}</address>
          <Socials names={['instagram', 'linkedin', 'map']} />
        </div>

        <form className="form" action={formAction} method="POST">
          <input type="hidden" name="_subject" value="New enquiry from the website" />
          <input type="hidden" name="_template" value="table" />
          <input type="text" name="_honey" hidden tabIndex={-1} autoComplete="off" />{/* spam trap */}

          <label><span>Name</span><input name="name" placeholder="Name" required /></label>
          <label><span>Phone Number</span><input name="phone" type="tel" placeholder="Phone Number" required /></label>
          <label><span>Email</span><input name="email" type="email" placeholder="Email" required /></label>
          <label>
            <span>Location</span>
            <select name="location" required defaultValue="">
              <option value="" disabled>Select your city</option>
              {cities.map(city => <option key={city}>{city}</option>)}
            </select>
          </label>
          <label><span>Message</span><textarea name="message" rows="4" placeholder="Message" /></label>
          <button className="button dark" type="submit">Send</button>
        </form>
      </section>
    </>
  )
}
