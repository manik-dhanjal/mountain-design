import Button from '@/components/Button'
import Page from '@/components/Page'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <Page>
      <section className="wrap grid plain-head">
        <h1 className="display plain-title">A road going nowhere at all</h1>
        <div className="plain-text">
          <p>There is nothing at this address. The page may have moved when the site was rebuilt.</p>
          <Button href="/">Back to the start</Button>
        </div>
      </section>
    </Page>
  )
}
