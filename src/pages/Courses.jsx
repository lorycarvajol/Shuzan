import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { LESSONS, MODULES, lessonsOfModule } from '../lib/curriculum.js'
import { SKILL_BY_ID } from '../lib/generators.js'
import { getProgress, subscribe } from '../lib/progress.js'
import './Courses.css'

export default function Courses() {
  const [progress, setProgress] = useState(getProgress)
  useEffect(() => subscribe(setProgress), [])

  const read = Object.keys(progress.lessons).length
  const minutes = LESSONS.reduce((acc, l) => acc + l.minutes, 0)
  const next = LESSONS.find((l) => !progress.lessons[l.id])

  return (
    <div className="page">
      <header className="courses__head">
        <p className="eyebrow">Le parcours</p>
        <h1 className="courses__title">Cours</h1>
        <p className="prose courses__lead">
          Les leçons se lisent dans l’ordre : chacune suppose le geste de la précédente. Comptez environ{' '}
          <strong>{minutes} minutes</strong> de lecture au total — et bien davantage de perles.
        </p>
        <div className="courses__meta">
          <span className="tag">
            {read} / {LESSONS.length} lues
          </span>
          {next && (
            <Link to={`/cours/${next.id}`} className="btn btn--gold courses__resume">
              {read ? 'Reprendre' : 'Commencer'} : {next.title}
            </Link>
          )}
        </div>
      </header>

      <div className="beam" role="presentation" />

      <ol className="courses__modules">
        {MODULES.map((module) => {
          const lessons = lessonsOfModule(module.id)
          const done = lessons.filter((l) => progress.lessons[l.id]).length
          return (
            <li key={module.id} className="cmodule">
              <div className="cmodule__aside">
                <p className="cmodule__number num">Module {module.id}</p>
                <h2 className="cmodule__name">{module.name}</h2>
                <p className="cmodule__kanji kanji">{module.kanji}</p>
                <p className="cmodule__about">{module.about}</p>
                <p className="cmodule__count num">
                  {done} / {lessons.length}
                </p>
              </div>

              <ol className="cmodule__lessons">
                {lessons.map((lesson) => {
                  const index = LESSONS.indexOf(lesson) + 1
                  return (
                    <li key={lesson.id}>
                      <Link
                        to={`/cours/${lesson.id}`}
                        className={`lrow ${progress.lessons[lesson.id] ? 'is-done' : ''}`}
                      >
                        <span className="lrow__index num">{String(index).padStart(2, '0')}</span>
                        <span className="lrow__body">
                          <span className="lrow__title">{lesson.title}</span>
                          <span className="lrow__subtitle">{lesson.subtitle}</span>
                          {lesson.practice?.length ? (
                            <span className="lrow__practice">
                              {lesson.practice.map((skillId) => (
                                <span key={skillId} className="lrow__practice-item">
                                  {SKILL_BY_ID[skillId]?.name ?? skillId}
                                </span>
                              ))}
                            </span>
                          ) : null}
                        </span>
                        <span className="lrow__meta">
                          <span className="lrow__minutes num">{lesson.minutes} min</span>
                          <span className="lrow__state" aria-hidden="true" />
                        </span>
                      </Link>
                    </li>
                  )
                })}
              </ol>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
