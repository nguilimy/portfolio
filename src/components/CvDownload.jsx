import { profile } from '../config'
import { useLanguage } from '../LanguageContext'

const files = { en: profile.cv, fr: profile.cvFr }

/** "Download my CV" button (in the visitor's site language) + a small EN / FR choice. */
export default function CvDownload({ label, className = '' }) {
  const { lang } = useLanguage()
  const main = lang === 'fr' && files.fr ? 'fr' : 'en'
  return (
    <span className={`cv-download ${className}`}>
      <a href={files[main]} className="btn-ghost" download>{label}</a>
      {files.fr && (
        <span className="cv-langs" aria-label="CV language">
          {['en', 'fr'].map((l) => (
            <a key={l} href={files[l]} download className={l === main ? 'on' : ''} title={l === 'en' ? 'English CV' : 'CV en français'}>
              {l.toUpperCase()}
            </a>
          ))}
        </span>
      )}
    </span>
  )
}
