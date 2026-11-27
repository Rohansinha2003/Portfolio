import { site } from '~/data/site'
import { Reveal } from './motion'

export function ExperienceList() {
  return (
    <div className="rows">
      {site.experiences.map((exp) => (
        <Reveal as="article" className="row exp" key={`${exp.company}-${exp.role}`}>
          <div className="exp-side">
            <span className="eyebrow">{exp.period}</span>
            <h3 className="exp-role">{exp.role}</h3>
            <div className="exp-company">
              <span>{exp.company}</span>
              {exp.badge && <span className="tag-grad">{exp.badge}</span>}
            </div>
            {exp.location && <span className="muted">{exp.location}</span>}
          </div>
          <div className="exp-main">
            <p className="exp-desc">{exp.description}</p>
            <ul className="dash-list">
              {exp.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <div className="chips">
              {exp.tags.map((t) => (
                <span className="chip" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  )
}
