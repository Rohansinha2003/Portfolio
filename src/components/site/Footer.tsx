import { Link } from '@tanstack/react-router'
import { site } from '~/data/site'

export const socials = [
  { label: 'GitHub', href: `https://github.com/${site.github}` },
  { label: 'LinkedIn', href: site.linkedin },
  { label: 'X', href: site.x },
  { label: 'LeetCode', href: site.leetcode },
  { label: 'GeeksforGeeks', href: site.gfg },
  { label: 'Kaggle', href: site.kaggle },
  { label: 'Hugging Face', href: site.huggingface },
].filter((s) => s.href)

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-row">
        <div className="footer-meta">
          <span>Designed and built by {site.name}</span>
          <span>{site.city}</span>
          <Link to="/resume" className="ulink">
            Résumé
          </Link>
          <span>© 2026</span>
        </div>
        <div className="footer-socials">
          {socials.map((s) => (
            <a key={s.label} className="pill pill-ghost" href={s.href} target="_blank" rel="noreferrer">
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
