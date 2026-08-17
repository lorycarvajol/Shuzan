/**
 * Progression locale. Tout reste dans le navigateur : rien n'est envoye.
 */

import { SKILLS } from './generators.js'

const KEY = 'shuzan.progress.v1'
const HISTORY_MAX = 40

const blank = () => ({
  lessons: {},
  skills: {},
  days: {},
  totals: { attempts: 0, correct: 0 },
  settings: { theme: 'auto' },
})

let cache = null
const listeners = new Set()

function read() {
  if (cache) return cache
  try {
    const raw = localStorage.getItem(KEY)
    cache = raw ? { ...blank(), ...JSON.parse(raw) } : blank()
  } catch {
    cache = blank()
  }
  return cache
}

function write(next) {
  cache = next
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    /* mode prive : on garde la session en memoire */
  }
  listeners.forEach((fn) => fn(next))
}

export function getProgress() {
  return read()
}

export function subscribe(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

const today = () => new Date().toISOString().slice(0, 10)

/** Enregistre une tentative d'exercice. */
export function recordAttempt(skillId, correct) {
  const state = { ...read() }
  const skill = state.skills[skillId] ?? { attempts: 0, correct: 0, streak: 0, bestStreak: 0, history: [] }

  const next = {
    attempts: skill.attempts + 1,
    correct: skill.correct + (correct ? 1 : 0),
    streak: correct ? skill.streak + 1 : 0,
    bestStreak: Math.max(skill.bestStreak, correct ? skill.streak + 1 : 0),
    history: [...skill.history, correct ? 1 : 0].slice(-HISTORY_MAX),
    lastAt: Date.now(),
  }

  const day = state.days[today()] ?? { attempts: 0, correct: 0 }

  write({
    ...state,
    skills: { ...state.skills, [skillId]: next },
    days: { ...state.days, [today()]: { attempts: day.attempts + 1, correct: day.correct + (correct ? 1 : 0) } },
    totals: {
      attempts: state.totals.attempts + 1,
      correct: state.totals.correct + (correct ? 1 : 0),
    },
  })
  return next
}

export function markLessonRead(lessonId) {
  const state = read()
  if (state.lessons[lessonId]) return
  write({ ...state, lessons: { ...state.lessons, [lessonId]: Date.now() } })
}

export function setTheme(theme) {
  const state = read()
  write({ ...state, settings: { ...state.settings, theme } })
}

export function resetProgress() {
  write(blank())
}

/**
 * Maitrise d'une competence : la justesse sur les vingt dernieres tentatives,
 * pondereee par le volume (dix essais avant de parler de maitrise).
 */
export function mastery(skillId) {
  const skill = read().skills[skillId]
  if (!skill || skill.attempts === 0) return { level: 0, accuracy: null, attempts: 0, streak: 0, bestStreak: 0 }
  const recent = skill.history.slice(-20)
  const accuracy = recent.reduce((a, b) => a + b, 0) / recent.length
  const confidence = Math.min(1, skill.attempts / 10)
  return {
    level: accuracy * confidence,
    accuracy,
    attempts: skill.attempts,
    streak: skill.streak,
    bestStreak: skill.bestStreak,
  }
}

export const MASTERY_BANDS = [
  { min: 0.85, label: 'Maîtrisé', id: 'high' },
  { min: 0.55, label: 'En cours', id: 'mid' },
  { min: -1, label: 'Débuté', id: 'low' },
]

const NEVER = { label: 'Jamais tenté', id: 'none' }

/**
 * Le palier depend d'abord du nombre d'essais : n'avoir jamais tente une
 * competence et l'avoir ratee sont deux etats differents.
 */
export function masteryBand(level, attempts = 0) {
  if (!attempts) return NEVER
  return MASTERY_BANDS.find((b) => level >= b.min) ?? MASTERY_BANDS.at(-1)
}

/** Les `n` derniers jours, pour la frise d'activite. */
export function activityStrip(n = 28) {
  const state = read()
  const out = []
  const cursor = new Date()
  for (let i = n - 1; i >= 0; i -= 1) {
    const d = new Date(cursor)
    d.setDate(cursor.getDate() - i)
    const key = d.toISOString().slice(0, 10)
    out.push({ date: key, ...(state.days[key] ?? { attempts: 0, correct: 0 }) })
  }
  return out
}

/** La competence a travailler maintenant : la premiere non maitrisee. */
export function nextSkill() {
  for (const skill of SKILLS) {
    const m = mastery(skill.id)
    if (m.level < 0.85) return skill
  }
  return SKILLS.at(-1)
}
