import { useRef } from 'react'
import { profile, projects } from '../config'
import { useLanguage } from '../LanguageContext'
import Socials from './Socials'
import CvDownload from './CvDownload'
import TechIcon from './TechIcon'
import { logoFor } from '../logos'

// Floating tech logos around the portrait
// Positions orbit the vertical center of the stage (~50% y)
const floaters = [
  { n: 'React',      x: -8,  y: 22, d: 0,   z: 14 },
  { n: 'Python',     x: 92,  y: 18, d: 1.2, z: 22 },
  { n: 'TypeScript', x: 100, y: 48, d: 0.6, z: 18 },
  { n: 'Node.js',    x: -14, y: 52, d: 1.8, z: 26 },
  { n: 'Firebase',   x: 90,  y: 76, d: 2.4, z: 12 },
  { n: 'MongoDB',    x: -6,  y: 78, d: 0.9, z: 20 },
  { n: 'Docker',     x: 42,  y: -6, d: 1.5, z: 16 },
]

const Cap = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M22 9 12 4 2 9l10 5 10-5Z" /><path d="M6 11.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.5" /><path d="M22 9v6" />
  </svg>
)
const Pin = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" />
  </svg>
)

export default function Hero() {
  const stage = useRef(null)
  const raf = useRef(0)
  const { t } = useLanguage()

  // Mouse parallax — written straight to the DOM (no React re-render)
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return
    const { clientX, clientY } = e
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(() => {
      const r = stage.current.getBoundingClientRect()
      const x = ((clientX - r.left) / r.width - 0.5) * 2
      const y = ((clientY - r.top) / r.height - 0.5) * 2
      stage.current.style.setProperty('--mx', x.toFixed(3))
      stage.current.style.setProperty('--my', y.toFixed(3))
      document.documentElement.style.setProperty('--tilt-x', x.toFixed(3))
      document.documentElement.style.setProperty('--tilt-y', y.toFixed(3))
    })
  }
  const onLeave = () => {
    cancelAnimationFrame(raf.current)
    stage.current.style.setProperty('--mx', 0)
    stage.current.style.setProperty('--my', 0)
    document.documentElement.style.setProperty('--tilt-x', 0)
    document.documentElement.style.setProperty('--tilt-y', 0)
  }

  return (
    <section id="home" className="hero" onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="hero-text">
        <div className="pill reveal">
          <span className="dot" /> {t.hero.status}
        </div>
        <h1 className="hero-name reveal d1">
          <span className="hero-first">{profile.firstName}</span>
          <br />
          <span className="grad-text hero-last">{profile.lastName}</span>
        </h1>
        <div className="hero-role reveal d2">
          <span className="line" /> {t.hero.role}
        </div>
        <p className="hero-tagline reveal d3">{t.hero.tagline}</p>
        <div className="hero-cta reveal d4">
          <a href="#projects" className="btn-gradient">{t.hero.viewProjects}</a>
          {profile.cv ? (
            <CvDownload label={t.hero.cv} />
          ) : (
            <a href="#contact" className="btn-ghost">{t.hero.contactMe}</a>
          )}
        </div>
        <ul className="hero-stats reveal d5">
          <li><strong>{String(projects.length).padStart(2, '0')}</strong><span>{t.hero.stats.projects}</span></li>
          <li><strong>03</strong><span>{t.hero.stats.languages}</span></li>
          <li><strong>{t.hero.stats.yearValue}</strong><span>{t.hero.stats.year}</span></li>
        </ul>
        <Socials className="reveal d5" />
      </div>

      <div className="hero-stage" ref={stage}>
        {/* Glass portal + orbit rings behind the photo */}
        <div className="hero-halo" aria-hidden>
          <span className="halo-glow" />
          <span className="halo-disc" />
          <span className="halo-ring r1"><i /></span>
          <span className="halo-ring r2"><i /></span>
        </div>
        {/* Empty slot: the floating photo (AvatarTraveler) is positioned here */}
        <div className="hero-portrait-wrap">
          <div className="hero-portrait" id="avatar-slot-hero" role="img" aria-label={`${profile.firstName} ${profile.lastName}`} />
        </div>
        {floaters.map((f) => (
          <span
            key={f.n}
            className={`floater ${f.n === 'React' ? 'spin' : ''}`}
            style={{ left: `${f.x}%`, top: `${f.y}%`, animationDelay: `${f.d}s`, '--z': f.z, '--glow': logoFor(f.n)?.glow }}
            title={f.n}
          >
            <TechIcon name={f.n} size={28} />
          </span>
        ))}
        <div className="hero-badge hb-study">
          <span className="hb-icon"><Cap /></span>
          <span className="hb-text">{t.hero.badgeStudy}</span>
        </div>
        <div className="hero-badge hb-loc">
          <span className="hb-icon"><Pin /></span>
          <span className="hb-text"><small>{t.hero.badgeBased}</small>{profile.location}</span>
        </div>
      </div>
    </section>
  )
}
