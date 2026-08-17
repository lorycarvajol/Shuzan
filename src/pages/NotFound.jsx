import { Link } from 'react-router-dom'
import Soroban from '../components/Soroban.jsx'
import { emptyRods } from '../lib/soroban.js'

export default function NotFound() {
  return (
    <div className="page" style={{ paddingBlock: 'var(--s9)', maxWidth: '38rem' }}>
      <p className="eyebrow">Rien à cette adresse</p>
      <h1 style={{ marginTop: 'var(--s3)', fontSize: 'var(--fs-h1)' }}>Le boulier est à zéro</h1>
      <p className="prose" style={{ marginTop: 'var(--s4)' }}>
        Cette page n’existe pas — aucune perle ne touche la barre. Reprenez par le parcours ou allez directement aux
        exercices.
      </p>
      <div style={{ margin: 'var(--s6) 0' }}>
        <Soroban rods={emptyRods(9)} readOnly label="Boulier à zéro" />
      </div>
      <div style={{ display: 'flex', gap: 'var(--s3)', flexWrap: 'wrap' }}>
        <Link to="/cours" className="btn btn--gold">
          Voir les cours
        </Link>
        <Link to="/entrainement" className="btn">
          S’entraîner
        </Link>
      </div>
    </div>
  )
}
