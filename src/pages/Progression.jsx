import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { LESSONS, MODULES, lessonsOfModule } from '../lib/curriculum.js'
import { SKILL_FAMILIES } from '../lib/generators.js'
import { formatFr } from '../lib/soroban.js'
import { activityStrip, getProgress, mastery, masteryBand, nextSkill, resetProgress, subscribe } from '../lib/progress.js'
import './Progression.css'

export default function Progression() {
  const [progress, setProgress] = useState(getProgress)
  const [confirming, setConfirming] = useState(false)
  useEffect(() => subscribe(setProgress), [])

  const { attempts, correct } = progress.totals
  const accuracy = attempts ? Math.round((correct / attempts) * 100) : null
  const lessonsRead = Object.keys(progress.lessons).length
  const days = activityStrip(28)
  const activeDays = days.filter((d) => d.attempts > 0).length
  const busiest = Math.max(1, ...days.map((d) => d.attempts))
  const target = nextSkill()

  return (
    <div className="prog page">
      <header className="prog__head">
        <p className="eyebrow">Votre travail</p>
        <h1 className="prog__title">Progression</h1>
        <p className="prose prog__lead">
          Tout est enregistré dans ce navigateur, et nulle part ailleurs. La maîtrise se calcule sur vos vingt dernières
          tentatives par compétence, pondérée par le nombre d’essais — dix exercices avant qu’un pourcentage veuille dire
          quelque chose.
        </p>
      </header>

      <div className="beam" role="presentation" />

      <section className="prog__totals">
        <Total value={formatFr(attempts)} label="Exercices" hint="depuis le début" />
        <Total value={accuracy === null ? '—' : `${accuracy} %`} label="Justesse" hint="toutes compétences" />
        <Total value={`${lessonsRead} / ${LESSONS.length}`} label="Leçons lues" hint="sur le parcours" />
        <Total value={`${activeDays} / 28`} label="Jours actifs" hint="quatre dernières semaines" />
      </section>

      {/* ---------- la frise ---------- */}
      <section className="section">
        <header className="section__head">
          <p className="eyebrow">Quatre semaines</p>
          <h2 className="section__title">Régularité</h2>
          <p className="prose section__lead">
            Un losange par jour. Sa taille suit le nombre d’exercices ; l’or indique une journée juste, le vermillon une
            journée où les erreurs ont dominé.
          </p>
        </header>

        <ol className="strip28">
          {days.map((day) => {
            const ratio = day.attempts ? day.correct / day.attempts : 0
            const scale = day.attempts ? 0.45 + 0.55 * (day.attempts / busiest) : 0.3
            return (
              <li
                key={day.date}
                className={`strip28__day ${day.attempts ? (ratio >= 0.6 ? 'is-good' : 'is-rough') : 'is-empty'}`}
                style={{ '--scale': scale }}
                title={`${day.date} — ${day.attempts} exercice(s), ${day.correct} juste(s)`}
              >
                <span className="strip28__mark" />
                <span className="sr-only">
                  {day.date} : {day.attempts} exercices, {day.correct} justes
                </span>
              </li>
            )
          })}
        </ol>
      </section>

      {/* ---------- les competences ---------- */}
      <section className="section">
        <header className="section__head">
          <p className="eyebrow">Compétences</p>
          <h2 className="section__title">Où vous en êtes</h2>
          <p className="prose section__lead">
            La prochaine à travailler est <strong>{target.name}</strong> — la première de la liste qui n’est pas encore
            maîtrisée.
          </p>
        </header>

        <div className="prog__families">
          {SKILL_FAMILIES.map((family) => (
            <div key={family.name} className="pfamily">
              <p className="pfamily__name eyebrow">{family.name}</p>
              <ul className="pfamily__list">
                {family.skills.map((skill) => {
                  const m = mastery(skill.id)
                  const band = masteryBand(m.level, m.attempts)
                  return (
                    <li key={skill.id}>
                      <Link to={`/entrainement/${skill.id}`} className="srow">
                        <span className="srow__name">{skill.name}</span>
                        <span className="srow__bar" aria-hidden="true">
                          <span className={`srow__fill is-${band.id}`} style={{ '--level': m.level }} />
                        </span>
                        <span className={`srow__band is-${band.id}`}>{band.label}</span>
                        {m.attempts ? (
                          <span className="srow__stats num">
                            {m.attempts} essai{m.attempts > 1 ? 's' : ''}
                            {m.bestStreak > 2 ? ` · meilleure série ${m.bestStreak}` : ''}
                          </span>
                        ) : null}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- les lecons ---------- */}
      <section className="section">
        <header className="section__head">
          <p className="eyebrow">Lecture</p>
          <h2 className="section__title">Le parcours</h2>
        </header>

        <ol className="prog__modules">
          {MODULES.map((module) => {
            const lessons = lessonsOfModule(module.id)
            const done = lessons.filter((l) => progress.lessons[l.id]).length
            return (
              <li key={module.id} className="pmodule">
                <div className="pmodule__top">
                  <h3 className="pmodule__name">{module.name}</h3>
                  <span className="pmodule__count num">
                    {done}/{lessons.length}
                  </span>
                </div>
                <ul className="pmodule__marks">
                  {lessons.map((lesson) => (
                    <li key={lesson.id}>
                      <Link
                        to={`/cours/${lesson.id}`}
                        className={`pmodule__mark ${progress.lessons[lesson.id] ? 'is-done' : ''}`}
                        title={lesson.title}
                      >
                        <span className="sr-only">{lesson.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ol>
      </section>

      {/* ---------- remise a zero ---------- */}
      <section className="section prog__reset">
        <div className="prog__reset-text">
          <h2 className="section__title">Repartir de zéro</h2>
          <p className="prose">
            Efface les leçons lues, les compteurs et l’historique de ce navigateur. Rien ne part ailleurs, et rien ne
            peut être récupéré ensuite.
          </p>
        </div>
        {confirming ? (
          <div className="prog__reset-actions">
            <button
              type="button"
              className="btn prog__reset-confirm"
              onClick={() => {
                resetProgress()
                setConfirming(false)
              }}
            >
              Oui, tout effacer
            </button>
            <button type="button" className="btn btn--quiet" onClick={() => setConfirming(false)}>
              Annuler
            </button>
          </div>
        ) : (
          <button type="button" className="btn" onClick={() => setConfirming(true)} disabled={!attempts && !lessonsRead}>
            Effacer ma progression
          </button>
        )}
      </section>
    </div>
  )
}

function Total({ value, label, hint }) {
  return (
    <div className="total">
      <span className="total__value num">{value}</span>
      <span className="total__label">{label}</span>
      <span className="total__hint">{hint}</span>
    </div>
  )
}
