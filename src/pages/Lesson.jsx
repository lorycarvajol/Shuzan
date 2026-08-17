import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Soroban from '../components/Soroban.jsx'
import Walkthrough from '../components/Walkthrough.jsx'
import RichText from '../components/RichText.jsx'
import NotFound from './NotFound.jsx'
import { LESSON_BY_ID, LESSONS, MODULES, lessonNeighbours } from '../lib/curriculum.js'
import { SKILL_BY_ID } from '../lib/generators.js'
import { formatFr, numberToRods, rodsToNumber } from '../lib/soroban.js'
import { getProgress, markLessonRead, subscribe } from '../lib/progress.js'
import './Lesson.css'

export default function Lesson() {
  const { lessonId } = useParams()
  const lesson = LESSON_BY_ID[lessonId]
  const [progress, setProgress] = useState(getProgress)
  const endRef = useRef(null)

  useEffect(() => subscribe(setProgress), [])

  // La lecon se marque lue quand on atteint sa fin — pas a l'ouverture.
  useEffect(() => {
    if (!lesson || !endRef.current) return undefined
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) markLessonRead(lesson.id)
      },
      { rootMargin: '0px 0px -20% 0px' },
    )
    observer.observe(endRef.current)
    return () => observer.disconnect()
  }, [lesson])

  if (!lesson) return <NotFound />

  const module = MODULES.find((m) => m.id === lesson.module)
  const { previous, next, index } = lessonNeighbours(lesson.id)
  const isRead = Boolean(progress.lessons[lesson.id])

  return (
    <article className="lesson page">
      <nav className="lesson__crumbs" aria-label="Fil d’Ariane">
        <Link to="/cours">Cours</Link>
        <span className="mark lesson__crumb-mark" aria-hidden="true" />
        <span>{module?.name}</span>
      </nav>

      <header className="lesson__head">
        <p className="eyebrow">
          Leçon {String(index + 1).padStart(2, '0')} · <span className="kanji">{lesson.kanji}</span>
        </p>
        <h1 className="lesson__title">{lesson.title}</h1>
        <p className="lesson__subtitle">{lesson.subtitle}</p>
        <div className="lesson__meta">
          <span className="tag">{lesson.minutes} min</span>
          {isRead && <span className="tag tag--gold">Lue</span>}
        </div>
      </header>

      <div className="beam" role="presentation" />

      <div className="lesson__body">
        {lesson.blocks.map((block, i) => (
          <Block key={i} block={block} />
        ))}
      </div>

      <div ref={endRef} />

      {lesson.practice?.length ? (
        <section className="practice">
          <p className="eyebrow">Passer aux perles</p>
          <h2 className="practice__title">S’entraîner sur cette leçon</h2>
          <p className="prose practice__lead">
            Les exercices ci-dessous ne tirent que des cas travaillés ici. Le bouton <em>Montrer le geste</em> rejoue la
            solution sur le boulier, avec les mêmes explications que ci-dessus.
          </p>
          <ul className="practice__list">
            {lesson.practice.map((skillId) => {
              const skill = SKILL_BY_ID[skillId]
              if (!skill) return null
              return (
                <li key={skillId}>
                  <Link to={`/entrainement/${skillId}`} className="practice__item">
                    <span className="practice__item-name">{skill.name}</span>
                    <span className="practice__item-about">{skill.about}</span>
                    <span className="practice__item-go">S’entraîner →</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </section>
      ) : null}

      <nav className="lesson__nav" aria-label="Leçon précédente et suivante">
        {previous ? (
          <Link to={`/cours/${previous.id}`} className="lesson__nav-link lesson__nav-link--prev">
            <span className="eyebrow">Précédente</span>
            <span className="lesson__nav-title">{previous.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/cours/${next.id}`} className="lesson__nav-link lesson__nav-link--next">
            <span className="eyebrow">Suivante</span>
            <span className="lesson__nav-title">{next.title}</span>
          </Link>
        ) : (
          <Link to="/entrainement" className="lesson__nav-link lesson__nav-link--next">
            <span className="eyebrow">Fin du parcours</span>
            <span className="lesson__nav-title">Tout l’entraînement</span>
          </Link>
        )}
      </nav>
    </article>
  )
}

/* ================================================================== */

function Block({ block }) {
  switch (block.type) {
    case 'lead':
      return (
        <p className="lesson__lead">
          <RichText text={block.text} />
        </p>
      )

    case 'heading':
      return <h2 className="lesson__heading">{block.text}</h2>

    case 'prose':
      return (
        <p className="lesson__prose">
          <RichText text={block.text} />
        </p>
      )

    case 'list':
      return (
        <ul className="lesson__list">
          {block.items.map((item, i) => (
            <li key={i} className="lesson__list-item">
              <span className="mark lesson__list-mark" aria-hidden="true" />
              <span>
                <RichText text={item} />
              </span>
            </li>
          ))}
        </ul>
      )

    case 'rule':
      return (
        <aside className="callout callout--rule">
          <p className="callout__label eyebrow">{block.title ?? 'Règle'}</p>
          <p className="callout__text">
            <RichText text={block.text} />
          </p>
        </aside>
      )

    case 'pitfall':
      return (
        <aside className="callout callout--pitfall">
          <p className="callout__label eyebrow">Piège courant</p>
          <p className="callout__text">
            <RichText text={block.text} />
          </p>
        </aside>
      )

    case 'figure':
      return (
        <figure className="lesson__figure">
          <Soroban
            rods={numberToRods(block.value, block.rods)}
            readOnly
            showDigits={block.showDigits}
            showPlaces={block.showPlaces}
            highlight={block.highlight ?? []}
            label={`Boulier : ${formatFr(block.value)}`}
          />
          {block.caption && <figcaption className="lesson__caption">{block.caption}</figcaption>}
        </figure>
      )

    case 'playground':
      return <Playground value={block.value} rods={block.rods} caption={block.caption} />

    case 'walkthrough':
      return (
        <div className="lesson__walk">
          <Walkthrough
            start={block.start}
            term={block.term}
            terms={block.terms}
            op={block.op}
            rods={block.rods}
            title={block.title}
          />
        </div>
      )

    case 'pairs':
      return (
        <div className="pairs">
          {block.title && <p className="pairs__title">{block.title}</p>}
          <ul className="pairs__grid">
            {block.rows.map(([a, b], i) => (
              <li key={i} className="pairs__row">
                <span className="pairs__n num">{a}</span>
                <span className="mark pairs__mark" aria-hidden="true" />
                <span className="pairs__n num">{b}</span>
              </li>
            ))}
          </ul>
          {block.note && <p className="pairs__note">{block.note}</p>}
        </div>
      )

    case 'digitStrip':
      return (
        <figure className="strip">
          <div className="strip__row">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => (
              <div key={digit} className="strip__cell">
                <Soroban rods={[digit]} readOnly size="sm" label={`Le chiffre ${digit}`} />
                <span className="strip__digit num">{digit}</span>
              </div>
            ))}
          </div>
          {block.caption && <figcaption className="lesson__caption">{block.caption}</figcaption>}
        </figure>
      )

    case 'thresholds':
      return <Thresholds caption={block.caption} />

    default:
      return null
  }
}

/* ---------- blocs interactifs ---------- */

function Playground({ value = 0, rods: count = 7, caption }) {
  const [rods, setRods] = useState(() => numberToRods(value, count))

  return (
    <figure className="lesson__figure lesson__figure--live">
      <Soroban rods={rods} onChange={setRods} showDigits label="Boulier d’essai" />
      <div className="lesson__live-bar">
        <span className="lesson__live-value num">{formatFr(rodsToNumber(rods))}</span>
        <button type="button" className="btn btn--quiet" onClick={() => setRods(numberToRods(0, count))}>
          Remettre à zéro
        </button>
      </div>
      {caption && <figcaption className="lesson__caption">{caption}</figcaption>}
    </figure>
  )
}

function Thresholds({ caption }) {
  const rows = Array.from({ length: 10 }, (_, v) => {
    const free = 4 - (v % 5)
    const fiveFree = v < 5
    return { v, free, fiveFree, maxDirect: free + (fiveFree ? 5 : 0) }
  })

  return (
    <figure className="table-figure">
      <table className="ttable">
        <thead>
          <tr>
            <th scope="col">Tige</th>
            <th scope="col">Perles basses libres</th>
            <th scope="col">Perle de 5</th>
            <th scope="col">On peut ajouter jusqu’à</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.v} className={row.maxDirect === 0 ? 'is-blocked' : ''}>
              <th scope="row" className="num">
                {row.v}
              </th>
              <td className="num">{row.free}</td>
              <td>{row.fiveFree ? 'libre' : 'prise'}</td>
              <td className="num">{row.maxDirect === 0 ? 'rien' : `+${row.maxDirect}`}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {caption && <figcaption className="lesson__caption">{caption}</figcaption>}
    </figure>
  )
}

/* ---------- balisage en ligne : **gras** et `code` ---------- */

// Le balisage en ligne vit dans components/RichText.jsx : les leçons et les
// pages légales partagent le même moteur, pour qu'il ne diverge pas.
