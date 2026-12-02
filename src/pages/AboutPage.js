import PageIntro from '../components/PageIntro.js'
import { conceptTeam } from '../data/storeData.js'

const values = [
  {
    number: '01',
    title: 'Everyday ease',
    description: 'Pieces that feel natural from the first wear to the last plan of the day.',
  },
  {
    number: '02',
    title: 'Details with purpose',
    description: 'Thoughtful touches that earn their place in your everyday rotation.',
  },
  {
    number: '03',
    title: 'Style on your terms',
    description: 'Wear what feels like you, and leave room for everything else.',
  },
]

function AboutPage() {
  return (
    <div className="page-wrap">
      <PageIntro
        description="Richboyz is clothing for the life you want to live—and the everyday moments that move you toward it."
        eyebrow="The Richboyz point of view"
        title="A different idea of rich."
      >
        <a
          className="text-link intro-source-link"
          href="https://richboyz.com/pages/about"
          rel="noreferrer"
          target="_blank"
        >
          Read the original brand story <span aria-hidden="true">↗</span>
        </a>
      </PageIntro>

      <section className="container about-feature">
        <div className="about-feature-image">
          <img
            alt="Richboyz campaign image representing the brand's everyday-wear point of view"
            loading="lazy"
            src="https://richboyz.com/cdn/shop/files/20261016_RB_BFS336271.webp?v=1792571198&width=1600"
          />
        </div>
        <div className="about-feature-copy">
          <p className="eyebrow">Have the life you want.</p>
          <h2>Move through life without forcing it.</h2>
          <p>
            To Richboyz, being rich is feeling comfortable in what you wear,
            confident in your choices, and free to make room for what matters.
          </p>
          <p>
            Its public brand story describes everyday clothing with considered
            details and wearable silhouettes—pieces made to feel like you and
            fit the way you live.
          </p>
        </div>
      </section>

      <section className="container content-section values-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A point of view in every detail</p>
            <h2>Made for real life.</h2>
          </div>
        </div>
        <div className="row g-3">
          {values.map((value) => (
            <div className="col-md-4" key={value.number}>
              <article className="value-card">
                <span className="value-number">{value.number}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            </div>
          ))}
        </div>
      </section>

      <section className="container content-section team-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Illustrative profiles</p>
            <h2>A concept studio team.</h2>
          </div>
        </div>
        <p className="demo-note team-disclaimer">
          These fictional profiles are included for the class project and are not actual Richboyz employees.
        </p>
        <div className="row g-4">
          {conceptTeam.map((person) => (
            <div className="col-md-4" key={person.name}>
              <article className="team-card">
                <div className="team-avatar" aria-hidden="true">{person.initials}</div>
                <h3>{person.name}</h3>
                <p className="team-role">{person.role}</p>
                <p className="team-detail">{person.detail}</p>
              </article>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default AboutPage
