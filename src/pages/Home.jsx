import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Soroban from '../components/Soroban.jsx'
import { LESSONS, MODULES, lessonsOfModule } from '../lib/curriculum.js'
import { SKILLS } from '../lib/generators.js'
import { emptyRods, formatFr, rodsToNumber } from '../lib/soroban.js'
import { getProgress, mastery, nextSkill, subscribe } from '../lib/progress.js'
import './Home.css'

const HERO_RODS = 9
// Un escalier : chaque tige montre une configuration de perles differente.
const HERO_TARGET = [0, 1, 2, 3, 4, 5, 6, 7, 8]

const TECHNIQUES = [
  {
    kanji: '基本',
    name: 'Direct',
    formula: '+3',
    text: "Les perles voulues sont libres : on les pousse, et c'est fini.",
    lesson: 'add-directe',
  },
  {
    kanji: '小さい友達',
    name: 'Petit ami',
    formula: '+4 = +5 − 1',
    text: "Les perles basses manquent. La perle de 5 apporte trop, on rend la différence.",
    lesson: 'petits-amis',
  },
  {
    kanji: '大きい友達',
    name: 'Grand ami',
    formula: '+7 = +10 − 3',
    text: "La tige est pleine. La voisine de gauche prête 10, on retire le complément.",
    lesson: 'grands-amis',
  },
  {
    kanji: '合成',
    name: 'Combiné',
    formula: '+6 = +10 − 5 + 1',
    text: "Les deux à la suite : on emprunte 10, puis on passe par la perle de 5.",
    lesson: 'amis-combines',
  },
]

export default function Home() {
  const [rods, setRods] = useState(() => emptyRods(HERO_RODS))
  const [progress, setProgress] = useState(getProgress)

  useEffect(() => subscribe(setProgress), [])

  // Sequence d'ouverture : les perles se posent tige par tige, de gauche a droite.
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setRods(HERO_TARGET)
      return undefined
    }
    const timers = HERO_TARGET.map((digit, index) =>
      setTimeout(() => {
        setRods((current) => {
          const next = [...current]
          next[index] = digit
          return next
        })
      }, 260 + index * 95),
    )
    return () => timers.forEach(clearTimeout)
  }, [])

  const value = rodsToNumber(rods)
  const lessonsRead = Object.keys(progress.lessons).length
  const target = nextSkill()

  const masteredCount = useMemo(() => SKILLS.filter((s) => mastery(s.id).level >= 0.85).length, [progress])

  const firstUnread = LESSONS.find((l) => !progress.lessons[l.id]) ?? LESSONS[0]

  return (
    <>
      {/* ---------- l'instrument d'abord ---------- */}
      <section className="hero">
        <div className="hero__inner page">
          <div className="hero__intro">
            <p className="eyebrow hero__eyebrow">
              <span className="kanji">珠算</span> · Soroban
            </p>
            <h1 className="hero__title">
              Touchez
              <br />
              le nombre.
            </h1>
            <p className="hero__lead">
              Dix-sept leçons et un générateur d’exercices sans fin pour apprendre le calcul au boulier japonais — de la
              lecture des perles jusqu’au calcul mental.
            </p>
            <div className="hero__actions">
              <Link to={`/cours/${firstUnread.id}`} className="btn btn--gold">
                {lessonsRead ? 'Reprendre le cours' : 'Commencer la première leçon'}
              </Link>
              <Link to="/entrainement" className="btn hero__btn-ghost">
                Aller à l’entraînement
              </Link>
            </div>
          </div>

          <div className="hero__instrument">
            <Soroban
              rods={rods}
              onChange={setRods}
              size="lg"
              label="Boulier d’essai"
              className="hero__soroban"
            />
            <div className="hero__readout">
              <div className="hero__readout-main">
                <span className="eyebrow hero__readout-label">Sur le boulier</span>
                <span className="hero__readout-value num">{formatFr(value)}</span>
              </div>
              <button type="button" className="hero__reset" onClick={() => setRods(emptyRods(HERO_RODS))}>
                Remettre à zéro
              </button>
            </div>
            <p className="hero__hint">
              Une perle ne compte que si elle touche la barre. Les autres valent zéro — c’est toute la règle de lecture.
            </p>
          </div>
        </div>
      </section>

      <div className="page">
        <div className="beam" role="presentation" />
      </div>

      {/* ---------- les quatre gestes ---------- */}
      <section className="section page">
        <header className="section__head">
          <p className="eyebrow">Ce qu’il y a à apprendre</p>
          <h2 className="section__title">Quatre gestes, et rien d’autre</h2>
          <p className="prose section__lead">
            Toutes les additions et toutes les soustractions du monde, sur n’importe quel nombre de rangs, se ramènent à
            ces quatre situations. Le reste n’est que répétition.
          </p>
        </header>

        <ol className="techniques">
          {TECHNIQUES.map((technique, index) => (
            <li key={technique.name} className="technique">
              <Link to={`/cours/${technique.lesson}`} className="technique__link">
                <span className="technique__rank num">{index + 1}</span>
                <span className="technique__kanji kanji">{technique.kanji}</span>
                <span className="technique__name">{technique.name}</span>
                <span className="technique__formula num">{technique.formula}</span>
                <span className="technique__text">{technique.text}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- le parcours ---------- */}
      <section className="section page">
        <header className="section__head">
          <p className="eyebrow">Le parcours</p>
          <h2 className="section__title">Six modules, dix-sept leçons</h2>
          <p className="prose section__lead">
            Chaque leçon se termine sur les exercices qui la travaillent, et chaque exercice sait montrer le geste qui
            lui correspond.
          </p>
        </header>

        <ol className="modules">
          {MODULES.map((module) => {
            const lessons = lessonsOfModule(module.id)
            const done = lessons.filter((l) => progress.lessons[l.id]).length
            return (
              <li key={module.id} className="module">
                <div className="module__head">
                  <span className="module__kanji kanji">{module.kanji}</span>
                  <span className="module__count num">
                    {done}/{lessons.length}
                  </span>
                </div>
                <h3 className="module__name">{module.name}</h3>
                <p className="module__about">{module.about}</p>
                <ul className="module__lessons">
                  {lessons.map((lesson) => (
                    <li key={lesson.id}>
                      <Link
                        to={`/cours/${lesson.id}`}
                        className={`module__lesson ${progress.lessons[lesson.id] ? 'is-done' : ''}`}
                      >
                        <span className="mark module__lesson-mark" aria-hidden="true" />
                        {lesson.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ol>
      </section>

      {/* ---------- l'entrainement ---------- */}
      <section className="section page">
        <div className="drill card">
          <div className="drill__text">
            <p className="eyebrow">Entraînement</p>
            <h2 className="section__title">Des exercices tirés au sort, jamais approximatifs</h2>
            <p className="prose">
              Chaque tirage passe par le moteur avant de vous être proposé : un exercice de <em>petits amis</em> contient
              toujours au moins un petit ami, et aucun report. Vous travaillez le geste que vous avez choisi, pas un
              mélange au hasard.
            </p>
            <div className="drill__stats">
              <Stat label="Compétences" value={`${masteredCount} / ${SKILLS.length}`} hint="maîtrisées" />
              <Stat label="Exercices faits" value={formatFr(progress.totals.attempts)} hint="depuis le début" />
              <Stat
                label="Justesse"
                value={progress.totals.attempts ? `${Math.round((progress.totals.correct / progress.totals.attempts) * 100)} %` : '—'}
                hint="toutes compétences"
              />
            </div>
            <div className="drill__actions">
              <Link to={`/entrainement/${target.id}`} className="btn btn--primary">
                S’entraîner : {target.name}
              </Link>
              <Link to="/progression" className="btn btn--quiet">
                Voir ma progression
              </Link>
            </div>
          </div>

          <ul className="drill__skills">
            {SKILLS.map((skill) => {
              const m = mastery(skill.id)
              return (
                <li key={skill.id}>
                  <Link to={`/entrainement/${skill.id}`} className="drill__skill">
                    <span className="drill__skill-name">{skill.name}</span>
                    <span className="drill__gauge" aria-hidden="true">
                      <span className="drill__gauge-fill" style={{ '--level': m.level }} />
                    </span>
                    <span className="drill__skill-value num">{m.attempts ? `${Math.round(m.level * 100)}%` : '—'}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>
    </>
  )
}

function Stat({ label, value, hint }) {
  return (
    <div className="stat">
      <span className="stat__value num">{value}</span>
      <span className="stat__label">{label}</span>
      <span className="stat__hint">{hint}</span>
    </div>
  )
}
