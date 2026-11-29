import Enquire from './Enquire'
import Footer from './Footer'
import Header from './Header'

// Every page: the header, the page itself, the enquiry card and the footer.
// header: "over" when the page opens on a photo or on navy, "plain" otherwise.
export default function Page({ header = 'plain', children }) {
  return (
    <>
      <Header tone={header} />
      <main id="main">
        {children}
        <Enquire />
      </main>
      <Footer />
    </>
  )
}
