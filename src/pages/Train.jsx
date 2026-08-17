import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Soroban from '../components/Soroban.jsx'
import Walkthrough from '../components/Walkthrough.jsx'
import { LEVELS, SKILL_BY_ID, SKILL_FAMILIES, SKILLS, generateExercise } from '../lib/generators.js'
import { LESSONS } from '../lib/curriculum.js'
import { emptyRods, formatFr, rodsToNumber } from '../lib/soroban.js'
import { mastery, recordAttempt } from '../lib/progress.js'
import './Train.css'

const ANSWERING = 'answering'
const CORRECT = 'correct'
const WRONG = 'wrong'

export default function Train() {
  const { skillId } = useParams()
  const navigate = useNavigate()
  const skill = SKILL_BY_ID[skillId] ?? SKILLS[0]

  const [level, setLevel] = useState(1)
  const [exercise, setExercise] = useState(() => generateExercise(skill.id, 1))
  const [status, setStatus] = useState(ANSWERING)
  const [input, setInput] = useState('')
  const [rods, setRods] = useState(() => emptyRods(exercise.rods))
  const [showSteps, setShowSteps] = useState(false)
  const [session, setSession] = useState({ count: 0, correct: 0, streak: 0, marks: [] })

  const inputRef = useRef(null)
  const nextRef = useRef(null)

  const startExercise = useCallback(
    (nextSkillId, nextLevel) => {
      const fresh = generateExercise(nextSkillId, nextLevel)
      setExercise(fresh)
      setRods(emptyRods(fresh.rods))
      setInput('')
      setStatus(ANSWERING)
      setShowSteps(false)
    },
    [],
  )

  // Changer de competence ou de niveau relance immediatement un tirage.
  useEffect(() => {
    startExercise(skill.id, level)
  }, [skill.id, level, startExercise])

  useEffect(() => {
    // En mode boulier, on ne vole pas le focus : la main est sur les perles.
    if (status === ANSWERING) {
      if (skill.input === 'number') inputRef.current?.focus()
    } else {
      nextRef.current?.focus()
    }
  }, [status, exercise.id, skill.input])

  const submit = (event) => {
    event?.preventDefault()
    if (status !== ANSWERING) return

    const given = skill.input === 'soroban' ? rodsToNumber(rods) : Number(input.replace(/[^\d-]/g, ''))
    if (skill.input !== 'soroban' && input.trim() === '') return

    const correct = given === exercise.answer
    setStatus(correct ? CORRECT : WRONG)
    recordAttempt(skill.id, correct)
    setSession((s) => ({
      count: s.count + 1,
      correct: s.correct + (correct ? 1 : 0),
      streak: correct ? s.streak + 1 : 0,
      marks: [...s.marks, correct].slice(-24),
    }))
  }

  const skillMastery = mastery(skill.id)
  const relatedLesson = useMemo(() => LESSONS.find((l) => l.practice?.includes(skill.id)), [skill.id])

  return (
    <div className="train page">
      <header className="train__head">
        <p className="eyebrow">Entraînement</p>
        <h1 className="train__title">
          {skill.name}
          {skill.kanji ? <span className="train__kanji kanji"> {skill.kanji}</span> : null}
        </h1>
        <p className="train__about">{skill.about}</p>
        {relatedLesson && (
          <Link to={`/cours/${relatedLesson.id}`} className="train__lesson-link">
            Revoir la leçon : {relatedLesson.title}
          </Link>
        )}
      </header>

      <div className="beam" role="presentation" />

      <div className="train__grid">
        {/* ---------- choix de la competence ---------- */}
        <aside className="picker" aria-label="Compétences">
          {SKILL_FAMILIES.map((family) => (
            <div key={family.name} className="picker__family">
              <p className="picker__family-name eyebrow">{family.name}</p>
              <ul className="picker__list">
                {family.skills.map((item) => {
                  const m = mastery(item.id)
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        className={`picker__item ${item.id === skill.id ? 'is-current' : ''}`}
                        onClick={() => navigate(`/entrainement/${item.id}`)}
                        aria-current={item.id === skill.id ? 'true' : undefined}
                      >
                        <span className="picker__item-name">{item.name}</span>
                        <span className="picker__item-gauge" aria-hidden="true">
                          <span className="picker__item-fill" style={{ '--level': m.level }} />
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </aside>

        {/* ---------- l'exercice ---------- */}
        <section className="drillbox">
          {/* Sur petit écran, la liste latérale cède la place à un menu natif :
              il s'ouvre par-dessus la page au lieu de la repousser. */}
          <div className="skillpick">
            <label className="skillpick__label" htmlFor="competence">
              Compétence
            </label>
            <select
              id="competence"
              className="skillpick__select"
              value={skill.id}
              onChange={(event) => navigate(`/entrainement/${event.target.value}`)}
            >
              {SKILL_FAMILIES.map((family) => (
                <optgroup key={family.name} label={family.name}>
                  {family.skills.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          <div className="drillbox__bar">
            <div className="levels" role="group" aria-label="Niveau">
              {LEVELS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`levels__item ${item.id === level ? 'is-current' : ''}`}
                  onClick={() => setLevel(item.id)}
                  title={item.hint}
                  aria-pressed={item.id === level}
                >
                  {item.name}
                </button>
              ))}
            </div>

            <div className="sessionbar">
              <span className="sessionbar__marks" aria-hidden="true">
                {session.marks.map((ok, i) => (
                  <span key={i} className={`sessionbar__mark ${ok ? 'is-ok' : 'is-ko'}`} />
                ))}
              </span>
              <span className="sessionbar__score num">
                {session.correct}/{session.count}
                {session.streak > 2 && <span className="sessionbar__streak"> · série {session.streak}</span>}
              </span>
            </div>
          </div>

          <form className={`quiz quiz--${status}`} onSubmit={submit}>
            <Question exercise={exercise} rods={rods} onRods={setRods} status={status} />

            {skill.input === 'number' ? (
              <div className="quiz__answer">
                <label className="quiz__label" htmlFor="reponse">
                  Votre réponse
                </label>
                <input
                  id="reponse"
                  ref={inputRef}
                  className="quiz__input num"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  spellCheck="false"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  readOnly={status !== ANSWERING}
                  placeholder="—"
                />
              </div>
            ) : (
              <div className="quiz__hint">
                <p>
                  Posez le nombre sur le boulier ci-dessus, puis vérifiez. Le boulier affiche{' '}
                  <strong className="num">{formatFr(rodsToNumber(rods))}</strong>.
                </p>
                <button
                  type="button"
                  className="quiz__clear"
                  onClick={() => setRods(emptyRods(exercise.rods))}
                  disabled={status !== ANSWERING}
                >
                  Remettre à zéro
                </button>
              </div>
            )}

            <div className="quiz__controls">
              {status === ANSWERING ? (
                <button type="submit" className="btn btn--gold">
                  Vérifier
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn--gold"
                  ref={nextRef}
                  onClick={() => startExercise(skill.id, level)}
                >
                  Exercice suivant
                </button>
              )}

              {status !== ANSWERING && hasWalkthrough(exercise) && (
                <button type="button" className="btn btn--quiet" onClick={() => setShowSteps((v) => !v)}>
                  {showSteps ? 'Masquer le geste' : 'Montrer le geste'}
                </button>
              )}

              {status === ANSWERING && (
                <button type="button" className="btn btn--quiet" onClick={() => startExercise(skill.id, level)}>
                  Passer
                </button>
              )}
            </div>

            {status !== ANSWERING && (
              <div className={`verdict verdict--${status}`} role="status">
                <span className="verdict__label">{status === CORRECT ? 'Juste' : 'Faux'}</span>
                <span className="verdict__text">
                  {status === CORRECT ? (
                    <>
                      {exercise.prompt} fait bien <strong className="num">{formatFr(exercise.answer)}</strong>.
                    </>
                  ) : (
                    <>
                      La réponse était <strong className="num">{formatFr(exercise.answer)}</strong>.
                    </>
                  )}
                </span>
              </div>
            )}
          </form>

          {status !== ANSWERING && showSteps && <Solution exercise={exercise} />}

          <footer className="drillbox__foot">
            <span className="drillbox__stat">
              Maîtrise : <strong className="num">{skillMastery.attempts ? `${Math.round(skillMastery.level * 100)} %` : '—'}</strong>
            </span>
            <span className="drillbox__stat">
              Tentatives : <strong className="num">{skillMastery.attempts}</strong>
            </span>
            <span className="drillbox__stat">
              Meilleure série : <strong className="num">{skillMastery.bestStreak}</strong>
            </span>
          </footer>
        </section>
      </div>
    </div>
  )
}

/* ================================================================== */

function hasWalkthrough(exercise) {
  return ['arith', 'series', 'product', 'quotient'].includes(exercise.kind)
}

function Question({ exercise, rods, onRods, status }) {
  switch (exercise.kind) {
    case 'read':
      return (
        <div className="question">
          <p className="question__prompt">{exercise.prompt}</p>
          <Soroban rods={exercise.display} readOnly label="Boulier à lire" />
        </div>
      )

    case 'write':
      return (
        <div className="question">
          <p className="question__prompt">{exercise.prompt}</p>
          <p className="question__target num">{formatFr(exercise.target)}</p>
          <Soroban rods={rods} onChange={onRods} showDigits label="Boulier à remplir" />
        </div>
      )

    case 'series':
      return (
        <div className="question">
          <p className="question__prompt">{exercise.prompt}</p>
          <ol className="column">
            {exercise.terms.map((term, i) => (
              <li key={i} className="column__row num">
                <span className="column__sign">{i === 0 ? '' : term < 0 ? '−' : '+'}</span>
                <span className="column__value">{formatFr(Math.abs(term))}</span>
              </li>
            ))}
          </ol>
        </div>
      )

    case 'anzan':
      return <Anzan exercise={exercise} status={status} />

    default:
      return (
        <div className="question">
          <p className="question__prompt">Calculez</p>
          <p className="question__expression num">{exercise.prompt}</p>
        </div>
      )
  }
}

/** Les nombres defilent : le boulier reste dans la tete. */
function Anzan({ exercise, status }) {
  const [phase, setPhase] = useState('ready')
  const [index, setIndex] = useState(-1)

  useEffect(() => {
    setPhase('ready')
    setIndex(-1)
  }, [exercise.id])

  useEffect(() => {
    if (phase !== 'flashing') return undefined
    if (index >= exercise.terms.length - 1) {
      const done = setTimeout(() => setPhase('done'), exercise.flashMs)
      return () => clearTimeout(done)
    }
    const timer = setTimeout(() => setIndex((i) => i + 1), exercise.flashMs)
    return () => clearTimeout(timer)
  }, [phase, index, exercise])

  const term = exercise.terms[index]

  return (
    <div className="question question--anzan">
      <p className="question__prompt">{exercise.prompt}</p>

      <div className="flash" data-phase={phase}>
        {phase === 'ready' && (
          <button type="button" className="btn btn--primary" onClick={() => setPhase('flashing')}>
            Lancer la série ({exercise.terms.length} nombres)
          </button>
        )}
        {phase === 'flashing' && index >= 0 && (
          <span key={index} className="flash__value num">
            {term < 0 ? '−' : '+'}
            {formatFr(Math.abs(term))}
          </span>
        )}
        {phase === 'flashing' && index < 0 && <span className="flash__wait">Prêt…</span>}
        {phase === 'done' && status === ANSWERING && <span className="flash__wait">Somme ?</span>}
        {phase === 'done' && status !== ANSWERING && (
          <span className="flash__recap num">{exercise.terms.map((t, i) => `${i === 0 ? '' : t < 0 ? '− ' : '+ '}${Math.abs(t)}`).join(' ')}</span>
        )}
      </div>
    </div>
  )
}

/** Ce qu'il aurait fallu faire, sur le boulier ou en produits partiels. */
function Solution({ exercise }) {
  if (exercise.kind === 'arith') {
    return (
      <div className="solution">
        <Walkthrough
          start={exercise.walkthrough.start}
          term={exercise.walkthrough.term}
          op={exercise.walkthrough.op}
          rods={exercise.rods}
          title="La solution, geste par geste"
        />
      </div>
    )
  }

  if (exercise.kind === 'series') {
    return (
      <div className="solution">
        <Walkthrough start={0} terms={exercise.terms} rods={exercise.rods} title="La colonne, ligne par ligne" />
      </div>
    )
  }

  if (exercise.kind === 'product') {
    return (
      <div className="solution">
        <div className="partials">
          <p className="eyebrow">Produits partiels</p>
          <ul className="partials__list">
            {exercise.partials.map((p, i) => (
              <li key={i} className="partials__row num">
                <span>{p.label}</span>
                <span className="partials__value">{formatFr(p.value)}</span>
              </li>
            ))}
            <li className="partials__row partials__row--total num">
              <span>Total</span>
              <span className="partials__value">{formatFr(exercise.answer)}</span>
            </li>
          </ul>
        </div>
        <Walkthrough
          start={0}
          terms={exercise.partials.map((p) => p.value)}
          rods={exercise.rods}
          title="Les produits partiels cumulés sur le boulier"
        />
      </div>
    )
  }

  if (exercise.kind === 'quotient') {
    return (
      <div className="solution">
        <div className="partials">
          <p className="eyebrow">Rang par rang</p>
          <ul className="partials__list">
            {exercise.steps.map((step, i) => (
              <li key={i} className="partials__row num">
                <span>
                  {formatFr(step.current)} ÷ {exercise.divisor}
                </span>
                <span className="partials__value">
                  {step.q} {step.remainder ? `reste ${step.remainder}` : ''}
                </span>
              </li>
            ))}
            <li className="partials__row partials__row--total num">
              <span>Quotient</span>
              <span className="partials__value">{formatFr(exercise.answer)}</span>
            </li>
          </ul>
        </div>
      </div>
    )
  }

  return null
}
