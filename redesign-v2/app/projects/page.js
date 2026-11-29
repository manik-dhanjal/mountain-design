import Page from '@/components/Page'
import ProjectCards from '@/components/ProjectCards'
import { projects } from '@/data/projects'

export const metadata = {
  title: 'Projects',
  description: 'Homes, cottages and resorts in the hills of Uttarakhand by Mountain Design & Build: The Dak Bungalows, the A-frames at Thano, The Acron and Cygnett Resort Mountain Breeze.',
  alternates: { canonical: '/projects/' },
}

export default function Projects() {
  return (
    <Page>
      <section className="wrap grid plain-head">
        <h1 className="display plain-title">Built in the hills</h1>
        <p className="plain-text">Homes, cottages and resorts across the hills of Uttarakhand, each one designed and built by Mountain Design &amp; Build.</p>
      </section>
      <section className="wrap section-end" aria-label="All projects">
        <ProjectCards projects={projects} layout="index" headingLevel={2} />
      </section>
    </Page>
  )
}
