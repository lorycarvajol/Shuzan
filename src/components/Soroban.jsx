import { useCallback, useId } from 'react'
import { clampDigit, digitToBeads, placeName, unitPointIndexes } from '../lib/soroban.js'
import './Soroban.css'

/**
 * Le boulier.
 *
 * Une perle ne compte que lorsqu'elle touche la barre. Toute la valeur est donc
 * portee par la position, jamais par la couleur : l'or n'est qu'un rappel.
 *
 * Composant controle. Passez `onChange` pour le rendre manipulable.
 */
export default function Soroban({
  rods,
  onChange,
  readOnly = false,
  showDigits = false,
  showPlaces = false,
  highlight = [],
  size = 'md',
  label = 'Boulier',
  className = '',
}) {
  const id = useId()
  const count = rods.length
  const interactive = Boolean(onChange) && !readOnly
  const marks = unitPointIndexes(count)

  const setRod = useCallback(
    (index, digit) => {
      if (!interactive) return
      const next = [...rods]
      next[index] = clampDigit(digit)
      onChange(next)
    },
    [interactive, onChange, rods],
  )

  const onKeyDown = (event, index) => {
    if (!interactive) return
    const value = rods[index]
    const keys = {
      ArrowUp: () => setRod(index, Math.min(9, value + 1)),
      ArrowDown: () => setRod(index, Math.max(0, value - 1)),
      ArrowRight: () => focusRod(id, index + 1, count),
      ArrowLeft: () => focusRod(id, index - 1, count),
      Home: () => setRod(index, 0),
      Backspace: () => setRod(index, 0),
      Delete: () => setRod(index, 0),
    }
    if (keys[event.key]) {
      event.preventDefault()
      keys[event.key]()
      return
    }
    if (/^[0-9]$/.test(event.key)) {
      event.preventDefault()
      setRod(index, Number(event.key))
      if (index + 1 < count) focusRod(id, index + 1, count)
    }
  }

  return (
    <div
      className={`soroban soroban--${size} ${interactive ? 'soroban--live' : ''} ${className}`}
      style={{ '--rods': count }}
      role="group"
      aria-label={label}
    >
      <div className="soroban__frame">
        <div className="soroban__rods">
          {rods.map((digit, index) => (
            <Rod
              key={index}
              id={`${id}-${index}`}
              digit={digit}
              index={index}
              placeFromRight={count - 1 - index}
              interactive={interactive}
              highlighted={highlight.includes(index)}
              unitPoint={marks.includes(index)}
              onSetRod={setRod}
              onKeyDown={onKeyDown}
            />
          ))}
        </div>

        <div className="soroban__beam" aria-hidden="true">
          <div className="soroban__beam-marks">
            {rods.map((_, index) => (
              <span key={index} className={marks.includes(index) ? 'soroban__unit-point' : ''} />
            ))}
          </div>
        </div>
      </div>

      {(showDigits || showPlaces) && (
        <div className="soroban__legend" aria-hidden="true">
          {rods.map((digit, index) => (
            <div key={index} className="soroban__legend-cell">
              {showDigits && <span className="soroban__legend-digit num">{digit}</span>}
              {showPlaces && count - 1 - index < 3 && (
                <span className="soroban__legend-place">{placeName(count - 1 - index).slice(0, 3)}</span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function Rod({ id, digit, index, placeFromRight, interactive, highlighted, unitPoint, onSetRod, onKeyDown }) {
  const { upper, lower } = digitToBeads(digit)

  const clickUpper = () => onSetRod(index, upper ? digit - 5 : digit + 5)
  const clickLower = (beadIndex) => {
    // Une perle deja au contact renvoie tout le groupe en dessous d'elle.
    const nextLower = beadIndex < lower ? beadIndex : beadIndex + 1
    onSetRod(index, upper * 5 + nextLower)
  }

  const Bead = interactive ? 'button' : 'span'
  const beadProps = (extra) => (interactive ? { type: 'button', tabIndex: -1, ...extra } : { 'aria-hidden': 'true' })

  return (
    <div
      className={`soroban__rod ${highlighted ? 'is-highlighted' : ''}`}
      id={id}
      tabIndex={interactive ? 0 : -1}
      role={interactive ? 'spinbutton' : undefined}
      aria-valuenow={interactive ? digit : undefined}
      aria-valuemin={interactive ? 0 : undefined}
      aria-valuemax={interactive ? 9 : undefined}
      aria-label={interactive ? `Tige des ${placeName(placeFromRight)}` : undefined}
      onKeyDown={(event) => onKeyDown(event, index)}
    >
      <span className="soroban__wire" aria-hidden="true" />

      <div className="soroban__deck soroban__deck--upper">
        <Bead
          className={`soroban__slot ${upper ? 'is-active' : ''}`}
          style={{ '--pos': upper ? 1 : 0 }}
          onClick={interactive ? clickUpper : undefined}
          {...beadProps({ 'aria-label': `Perle de cinq, ${upper ? 'comptée' : 'au repos'}` })}
        >
          <span className="soroban__bead" />
        </Bead>
      </div>

      <div className="soroban__deck soroban__deck--lower">
        {[0, 1, 2, 3].map((beadIndex) => {
          const active = beadIndex < lower
          return (
            <Bead
              key={beadIndex}
              className={`soroban__slot ${active ? 'is-active' : ''}`}
              style={{ '--pos': active ? beadIndex : beadIndex + 1 }}
              onClick={interactive ? () => clickLower(beadIndex) : undefined}
              {...beadProps({ 'aria-label': `Perle de un, ${active ? 'comptée' : 'au repos'}` })}
            >
              <span className="soroban__bead" />
            </Bead>
          )
        })}
      </div>

      {unitPoint && <span className="sr-only">Point d’unité</span>}
    </div>
  )
}

function focusRod(id, index, count) {
  if (index < 0 || index >= count) return
  document.getElementById(`${id}-${index}`)?.focus()
}
