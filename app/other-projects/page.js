import Hero from '@/components/Hero'
import Photo from '@/components/Photo'

export const metadata = { title: 'Our Other Projects' }

// Each project: a banner, then rows of facts (lists of lines) and/or photos.
const projects = [
  {
    name: 'The Acron', tagline: 'Resort & Cafe', logo: 'acron-logo.png', banner: 'picture-2.jpg',
    rows: [
      {
        facts: [['3 Star Luxury Resort & Spa', 'Spacious Café 2500 sq ft', 'Luxury Banquet 3000 sq ft', 'Investment: 10.5 Cr'],
          ['Built on 3 acres of land', 'Open spaces for walks, tents, kids play area & open air ovens', 'Location: Mangoli, Nainital']],
      },
      {
        facts: [['24 large spacious rooms', 'Valley views on wide sit-out balconies', 'Hot & cold AC'],
          ['On Kaladhungi to Nainital highway', 'The only luxury resort on this route']],
        photos: ['picture-8.jpg', 'picture-10.jpg'],
      },
      { facts: [['Heated pool & spa', 'Open terraces for parties & views']], photos: ['picture-13.jpg', 'picture-11-1.jpg'] },
    ],
  },
  {
    name: 'Residential', tagline: 'Thano, Dehradun', banner: 'picture-1525.jpg',
    rows: [
      { facts: [['Residential, Thano, Dehradun', 'Year: 2021', 'Duration: 6 months']], photos: ['picture-1456-1.jpg', 'picture-152.jpg', 'whatsapp-image-2021-08-15-at-11-59-45-am-1.jpeg'] },
      { photos: ['picture-195.jpg', 'picture-189.jpg'] },
      { photos: ['picture-15.jpg', 'picture-19.jpg'] },
      { photos: ['picture-13-1.jpg', 'picture-123.jpg'] },
    ],
  },
  {
    name: 'Cygnett Resort', tagline: 'Mountain Breeze',
    rows: [
      {
        facts: [['Year: 2017', 'Duration: 4 years'], ['Built area: 90000 sq ft', 'Project value: 22 Cr'],
          ['Project name: Cygnett Resort Mountain Breeze', 'Location: Jeolikote, Naini Tal']],
      },
    ],
  },
]

export default function OtherProjects() {
  return (
    <>
      <Hero image="picture-11.jpg" title="Our Other Projects" size="tall" className="tinted" />
      {projects.map(project => (
        <article key={project.name}>
          <div className="banner cover tinted">
            {project.banner && <img className="bg" src={`/images/${project.banner}`} alt="" loading="lazy" />}
            <div className="badge">
              {project.logo && <Photo name={project.logo} alt="" />}
              {project.tagline && <h2>{project.name}<small>{project.tagline}</small></h2>}
            </div>
          </div>
          <div className="container project">
            {project.rows.map((row, i) => (
              <div key={i}>
                {row.facts && (
                  <div className="facts-row">
                    {row.facts.map(lines => <ul key={lines[0]} className="info">{lines.map(line => <li key={line}>{line}</li>)}</ul>)}
                  </div>
                )}
                {row.photos && (
                  <div className="photos">
                    {row.photos.map(name => <Photo key={name} name={name} />)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </article>
      ))}
    </>
  )
}
