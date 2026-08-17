import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { getProgress, setTheme, subscribe } from '../lib/progress.js'
import { LEGAL_LINKS } from '../lib/legal.js'
import './Layout.css'

const NAV = [
  { to: '/cours', label: 'Cours' },
  { to: '/entrainement', label: 'Entraînement' },
  { to: '/progression', label: 'Progression' },
]

const THEMES = [
  { id: 'auto', label: 'Système' },
  { id: 'light', label: 'Jour' },
  { id: 'dark', label: 'Nuit' },
]

export default function Layout({ children }) {
  const [theme, setLocalTheme] = useState(() => getProgress().settings.theme ?? 'auto')
  const { pathname } = useLocation()

  useEffect(() => subscribe((state) => setLocalTheme(state.settings.theme ?? 'auto')), [])

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'auto') root.removeAttribute('data-theme')
    else root.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  const cycleTheme = () => {
    const index = THEMES.findIndex((t) => t.id === theme)
    setTheme(THEMES[(index + 1) % THEMES.length].id)
  }

  const current = THEMES.find((t) => t.id === theme) ?? THEMES[0]

  return (
    <>
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>

      <header className="masthead">
        <div className="masthead__inner page">
          <NavLink to="/" className="wordmark" aria-label="Shuzan, accueil">
            <span className="wordmark__kanji kanji" aria-hidden="true">
              珠算
            </span>
            <span className="wordmark__text">
              Shuzan
              <span className="wordmark__sub">École du soroban</span>
            </span>
          </NavLink>

          <nav className="masthead__nav" aria-label="Sections">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `masthead__link ${isActive ? 'is-active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            className="masthead__theme"
            onClick={cycleTheme}
            aria-label={`Apparence : ${current.label}. Changer`}
            title={`Apparence : ${current.label}`}
          >
            <span className="masthead__theme-dial" data-theme-state={theme} aria-hidden="true" />
            <span className="masthead__theme-label">{current.label}</span>
          </button>
        </div>
        <div className="beam" role="presentation" />
      </header>

      <main id="contenu">{children}</main>

      <footer className="footer">
        <div className="beam" role="presentation" />
        <div className="footer__inner page">
          <div className="footer__about">
            <p className="footer__note">
              <span className="kanji">珠算</span> — le calcul aux perles. Aucun compte, aucun serveur : votre progression
              reste dans ce navigateur.
            </p>
            <NavLink to="/progression" className="footer__link">
              Voir ma progression
            </NavLink>
          </div>

          <nav className="footer__legal" aria-label="Informations légales">
            <p className="eyebrow footer__legal-title">Informations</p>
            <ul className="footer__legal-list">
              {LEGAL_LINKS.map((doc) => (
                <li key={doc.id}>
                  <NavLink
                    to={`/informations/${doc.id}`}
                    className={({ isActive }) => `footer__legal-link ${isActive ? 'is-active' : ''}`}
                  >
                    {doc.title}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </footer>
    </>
  )
}
