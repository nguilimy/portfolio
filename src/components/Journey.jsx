import { useLanguage } from '../LanguageContext'

const Briefcase = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="3" y="7" width="18" height="13" rx="2.5" /><path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7" /><path d="M3 12.5h18" />
  </svg>
)
const Cap = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M22 9 12 4 2 9l10 5 10-5Z" /><path d="M6 11.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.5" /><path d="M22 9v6" />
  </svg>
)
const Badge = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <circle cx="12" cy="9" r="6" /><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7" />
  </svg>
)

function Timeline({ icon, title, items, delay = 0 }) {
  return (
    <div className="tl-col">
      <h3 className={`tl-head reveal d${1 + delay}`}>
        <span className="tl-head-icon">{icon}</span>
        {title}
      </h3>
      <ol className="tl">
        {items.map((it, i) => (
          <li key={it.title} className={`tl-item reveal d${Math.min(5, 2 + delay + i)}`}>
            <span className="tl-node" aria-hidden />
            <article className="tl-card">
              <span className="tl-date">{it.date}</span>
              <h4>{it.title}</h4>
              <p className="tl-org">{it.org}</p>
              {it.points.length > 0 && (
                <ul className="tl-points">
                  {it.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
              )}
            </article>
          </li>
        ))}
      </ol>
    </div>
  )
}

/** Experience & Education: two glass timelines + a row of certificates. */
export default function Journey() {
  const { t } = useLanguage()
  const j = t.journey
  return (
    <section id="journey" className="section journey">
      <div className="section-head reveal">
        <span className="eyebrow">{j.eyebrow}</span>
        <h2 className="section-title grad-text">{j.title}</h2>
        <p className="section-sub">{j.sub}</p>
      </div>

      <div className="tl-grid">
        <Timeline icon={<Briefcase />} title={j.experience} items={j.exp} />
        <Timeline icon={<Cap />} title={j.education} items={j.edu} delay={1} />
      </div>

      <div className="certs-row reveal">
        <span className="certs-label">{j.certifications}</span>
        <ul>
          {j.certs.map((c) => (
            <li key={c}><Badge />{c}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
