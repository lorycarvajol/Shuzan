import { Link, useParams } from 'react-router-dom'
import RichText, { hasPlaceholder } from '../components/RichText.jsx'
import NotFound from './NotFound.jsx'
import { LEGAL_BY_ID, LEGAL_DOCS, LEGAL_UPDATED } from '../lib/legal.js'
import './Legal.css'

export default function Legal() {
  const { docId } = useParams()
  const doc = LEGAL_BY_ID[docId]

  if (!doc) return <NotFound />

  const pending = countPlaceholders(doc)

  return (
    <article className="legal page">
      <nav className="legal__crumbs" aria-label="Fil d’Ariane">
        <Link to="/">Accueil</Link>
        <span className="mark legal__crumb-mark" aria-hidden="true" />
        <span>Informations légales</span>
      </nav>

      <header className="legal__head">
        <p className="eyebrow">{doc.eyebrow}</p>
        <h1 className="legal__title">{doc.title}</h1>
        <p className="legal__lead">{doc.lead}</p>
        <p className="legal__updated num">Dernière mise à jour : {LEGAL_UPDATED}</p>
      </header>

      {pending > 0 && (
        <aside className="legal__pending" role="note">
          <p className="legal__pending-label eyebrow">Document incomplet</p>
          <p className="legal__pending-text">
            {pending === 1 ? (
              <>
                Une information reste à compléter avant toute mise en ligne publique : elle apparaît en vermillon dans le
                texte. Elle n’a pas été renseignée d’office, car une mention légale inexacte expose davantage qu’une
                mention manquante.
              </>
            ) : (
              <>
                {pending} informations restent à compléter avant toute mise en ligne publique : elles apparaissent en
                vermillon dans le texte. Elles n’ont pas été renseignées d’office, car une mention légale inexacte expose
                davantage qu’une mention manquante.
              </>
            )}
          </p>
        </aside>
      )}

      <div className="beam" role="presentation" />

      <ol className="legal__sections">
        {doc.sections.map((section, index) => (
          <li key={section.heading} className="lsection">
            <h2 className="lsection__heading">
              <span className="lsection__number num" aria-hidden="true">
                {index + 1}
              </span>
              {section.heading}
            </h2>
            <div className="lsection__body">
              {section.blocks.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </div>
          </li>
        ))}
      </ol>

      <nav className="legal__others" aria-label="Autres documents">
        <p className="eyebrow">Les autres documents</p>
        <ul className="legal__others-list">
          {LEGAL_DOCS.filter((d) => d.id !== doc.id).map((other) => (
            <li key={other.id}>
              <Link to={`/informations/${other.id}`} className="legal__other">
                <span className="legal__other-title">{other.title}</span>
                <span className="legal__other-lead">{other.eyebrow}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  )
}

/* ------------------------------------------------------------------ */

function Block({ block }) {
  switch (block.type) {
    case 'prose':
      return (
        <p className="lsection__prose">
          <RichText text={block.text} />
        </p>
      )

    case 'list':
      return (
        <ul className="lsection__list">
          {block.items.map((item, i) => (
            <li key={i} className="lsection__list-item">
              <span className="mark lsection__list-mark" aria-hidden="true" />
              <span>
                <RichText text={item} />
              </span>
            </li>
          ))}
        </ul>
      )

    case 'fields':
      return (
        <dl className="lfields">
          {block.rows.map((row) => (
            <div key={row.label} className="lfields__row">
              <dt className="lfields__label">{row.label}</dt>
              <dd className={`lfields__value ${row.pending ? 'is-pending' : ''}`}>
                <RichText text={row.value} />
                {row.pending && <span className="lfields__tag">en attente</span>}
              </dd>
            </div>
          ))}
        </dl>
      )

    case 'note':
      return (
        <aside className="lcallout lcallout--note">
          <p className="lcallout__label eyebrow">{block.title ?? 'À savoir'}</p>
          <p className="lcallout__text">
            <RichText text={block.text} />
          </p>
        </aside>
      )

    case 'warning':
      return (
        <aside className="lcallout lcallout--warning">
          <p className="lcallout__label eyebrow">{block.title ?? 'Attention'}</p>
          <p className="lcallout__text">
            <RichText text={block.text} />
          </p>
        </aside>
      )

    default:
      return null
  }
}

function countPlaceholders(doc) {
  const texts = []
  for (const section of doc.sections) {
    for (const block of section.blocks) {
      if (block.text) texts.push(block.text)
      if (block.items) texts.push(...block.items)
      if (block.rows) texts.push(...block.rows.map((r) => r.value))
    }
  }
  return texts.filter(hasPlaceholder).length
}
