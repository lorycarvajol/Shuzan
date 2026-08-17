import { useEffect, useMemo, useRef, useState } from 'react'
import Soroban from './Soroban.jsx'
import { formatFr, numberToRods, placeName, rodsToNumber } from '../lib/soroban.js'
import { TECHNIQUE_META, solveOperation } from '../lib/technique.js'
import './Walkthrough.css'

/**
 * Deroule une operation geste par geste sur le boulier.
 *
 * Un arret par geste elementaire : on voit vraiment le « +10 » partir a gauche
 * avant que le « −3 » ne revienne sur les unites.
 */
export default function Walkthrough({ start = 0, term, terms, op = '+', rods: rodCount, title, autoplay = false }) {
  const termList = useMemo(() => {
    if (Array.isArray(terms)) return terms
    if (term === undefined) return []
    return [op === '-' ? -Math.abs(term) : Math.abs(term)]
  }, [term, terms, op])

  const count = rodCount ?? defaultRodCount(start, termList)
  const stops = useMemo(() => buildTimeline(start, termList, count), [start, termList, count])

  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(autoplay)
  const timer = useRef(null)

  useEffect(() => {
    setIndex(0)
    setPlaying(autoplay)
  }, [stops, autoplay])

  useEffect(() => {
    if (!playing) return undefined
    if (index >= stops.length - 1) {
      setPlaying(false)
      return undefined
    }
    timer.current = setTimeout(() => setIndex((i) => Math.min(i + 1, stops.length - 1)), 1050)
    return () => clearTimeout(timer.current)
  }, [playing, index, stops.length])

  const stop = stops[index]
  const atEnd = index === stops.length - 1
  const meta = stop.technique ? TECHNIQUE_META[stop.technique] : null

  return (
    <figure className="walk">
      <div className="walk__head">
        <p className="eyebrow">{title ?? 'Geste par geste'}</p>
        <p className="walk__expression num">
          {stop.expression.map((token, i) => (
            <span key={i} className={token.active ? 'walk__term is-active' : 'walk__term'}>
              {token.text}
            </span>
          ))}
        </p>
      </div>

      <Soroban rods={stop.rods} readOnly highlight={stop.highlight} label={`Boulier : ${formatFr(rodsToNumber(stop.rods))}`} />

      <div className="walk__readout">
        <span className="walk__readout-label eyebrow">Sur le boulier</span>
        <span className="walk__readout-value num">{formatFr(rodsToNumber(stop.rods))}</span>
      </div>

      <div className="walk__story">
        <div className="walk__story-top">
          {stop.formula ? <span className="walk__formula num">{stop.formula}</span> : null}
          {meta && stop.technique !== 'direct' ? (
            <span className={`tag tag--gold walk__technique`} data-tone={meta.tone}>
              {meta.label}
            </span>
          ) : null}
        </div>
        <p className="walk__move num">{stop.moveLabel}</p>
        <p className="walk__explain">{stop.explain}</p>
      </div>

      <figcaption className="walk__controls">
        <div className="walk__ticks" aria-hidden="true">
          {stops.map((s, i) => (
            <span key={i} className={`walk__tick ${i <= index ? 'is-done' : ''} ${s.isStepStart ? 'is-step' : ''}`} />
          ))}
        </div>

        <div className="walk__buttons">
          <button
            type="button"
            className="btn btn--quiet"
            onClick={() => {
              setPlaying(false)
              setIndex((i) => Math.max(0, i - 1))
            }}
            disabled={index === 0}
          >
            Précédent
          </button>

          <button
            type="button"
            className="btn btn--primary"
            onClick={() => {
              if (atEnd) {
                setIndex(0)
                setPlaying(true)
              } else {
                setPlaying((p) => !p)
              }
            }}
          >
            {atEnd ? 'Rejouer' : playing ? 'Pause' : 'Lecture'}
          </button>

          <button
            type="button"
            className="btn btn--quiet"
            onClick={() => {
              setPlaying(false)
              setIndex((i) => Math.min(stops.length - 1, i + 1))
            }}
            disabled={atEnd}
          >
            Suivant
          </button>
        </div>

        <span className="walk__count num">
          {index + 1} / {stops.length}
        </span>
      </figcaption>
    </figure>
  )
}

/* ------------------------------------------------------------------ */

function defaultRodCount(start, terms) {
  const total = terms.reduce((acc, t) => acc + t, Math.abs(start))
  return Math.max(4, String(Math.abs(total)).length + 1)
}

function buildTimeline(start, terms, count) {
  let rods = numberToRods(start, count)
  let running = start

  const stops = [
    {
      rods,
      expression: buildExpression(start, terms, -1),
      moveLabel: 'Position de départ',
      explain: start === 0 ? 'Le boulier est à zéro : aucune perle ne touche la barre.' : `Le boulier affiche ${formatFr(start)}.`,
      highlight: [],
      isStepStart: true,
    },
  ]

  terms.forEach((signed, termIndex) => {
    const op = signed < 0 ? '-' : '+'
    const value = Math.abs(signed)
    const result = solveOperation(rods, value, op)
    const expression = buildExpression(start, terms, termIndex)

    result.steps.forEach((step) => {
      step.moves.forEach((move, moveIndex) => {
        stops.push({
          rods: step.frames[moveIndex + 1],
          expression,
          formula: step.formula,
          technique: step.technique,
          explain: moveIndex === 0 ? step.explain : step.cascade && move.depth > 0 ? 'Le report se propage : la tige de gauche était pleine.' : step.explain,
          moveLabel: moveLabel(move, count),
          highlight: [move.rodIndex],
          isStepStart: moveIndex === 0,
        })
      })
    })

    rods = result.rods
    running += signed
  })

  if (stops.length > 1) {
    const last = stops[stops.length - 1]
    last.explain = `${last.explain} Résultat : ${formatFr(running)}.`
  }

  return stops
}

function buildExpression(start, terms, activeIndex) {
  return [
    { text: formatFr(start), active: false },
    ...terms.map((t, i) => ({
      text: `${t < 0 ? ' − ' : ' + '}${formatFr(Math.abs(t))}`,
      active: i === activeIndex,
    })),
  ]
}

function moveLabel(move, count) {
  const abs = Math.abs(move.delta)
  const sign = move.delta > 0 ? '+' : '−'
  const place = placeName(count - 1 - move.rodIndex)
  const beads =
    move.beads === 'upper'
      ? 'la perle de 5'
      : `${abs} perle${abs > 1 ? 's' : ''} basse${abs > 1 ? 's' : ''}`
  const prefix = move.depth > 0 ? (move.delta > 0 ? 'report · ' : 'emprunt · ') : ''
  return `${prefix}${sign}${abs} — ${beads}, tige des ${place}`
}
