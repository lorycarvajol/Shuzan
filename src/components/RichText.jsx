import { Fragment } from 'react'
import './RichText.css'

/**
 * Balisage en ligne partage par les lecons et les pages legales.
 *
 *   **gras**              mise en valeur
 *   `code`                chiffres et formules, en chasse fixe
 *   {{à compléter}}       information que seul l'editeur peut fournir
 *
 * Les emplacements a completer sont volontairement voyants : une mention
 * legale incomplete est une erreur, elle porte donc la couleur des erreurs.
 */
export default function RichText({ text }) {
  return <>{renderInline(String(text))}</>
}

const PATTERN = /(\*\*[^*]+\*\*|`[^`]+`|\{\{[^}]+\}\})/g

function renderInline(text, prefix = '') {
  return text.split(PATTERN).map((part, i) => {
    const key = `${prefix}${i}`

    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={key}>{renderInline(part.slice(2, -2), `${key}-`)}</strong>
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={key} className="num rich__code">
          {part.slice(1, -1)}
        </code>
      )
    }
    if (part.startsWith('{{') && part.endsWith('}}')) {
      return (
        <mark key={key} className="rich__todo" title="À compléter avant la mise en ligne">
          {part.slice(2, -2)}
        </mark>
      )
    }
    return <Fragment key={key}>{part}</Fragment>
  })
}

/** Y a-t-il encore un emplacement a completer dans ce texte ? */
export function hasPlaceholder(text) {
  return /\{\{[^}]+\}\}/.test(String(text ?? ''))
}
