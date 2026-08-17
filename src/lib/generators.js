/**
 * Generateurs d'exercices aleatoires.
 *
 * Le principe : on tire au hasard, puis on demande au moteur quelles techniques
 * l'operation mobilise, et on rejette le tirage s'il ne travaille pas la
 * competence visee. Un exercice de « petits amis » contient donc toujours au
 * moins un petit ami — jamais un tirage qui passe par hasard.
 */

import { numberToRods, randomRods, rodsToNumber, formatFr } from './soroban.js'
import { techniquesFor, DIRECT, SMALL, BIG, COMBINED } from './technique.js'

export const LEVELS = [
  { id: 1, name: 'Calme', hint: 'Un chiffre à la fois, sans chronomètre dans la tête.' },
  { id: 2, name: 'Soutenu', hint: 'Deux ou trois rangs, le geste doit devenir un réflexe.' },
  { id: 3, name: 'Vif', hint: 'Grands nombres et longues colonnes, comme en concours.' },
]

export const SKILLS = [
  {
    id: 'read',
    name: 'Lire les perles',
    kanji: '読み取り',
    kind: 'read',
    input: 'number',
    family: 'Le boulier',
    about: 'Un boulier apparaît, vous écrivez le nombre.',
  },
  {
    id: 'write',
    name: 'Écrire un nombre',
    kanji: '置き方',
    kind: 'write',
    input: 'soroban',
    family: 'Le boulier',
    about: 'Un nombre apparaît, vous le posez sur les perles.',
  },
  {
    id: 'add-direct',
    name: 'Additions directes',
    kind: 'arith',
    op: '+',
    input: 'number',
    family: 'Gestes directs',
    require: null,
    forbid: [SMALL, BIG, COMBINED],
    about: 'Les perles voulues sont toujours libres. Aucun complément.',
  },
  {
    id: 'sub-direct',
    name: 'Soustractions directes',
    kind: 'arith',
    op: '-',
    input: 'number',
    family: 'Gestes directs',
    require: null,
    forbid: [SMALL, BIG, COMBINED],
    about: 'On écarte simplement les perles qui touchent la barre.',
  },
  {
    id: 'small-add',
    name: 'Petits amis — addition',
    kanji: '小さい友達',
    kind: 'arith',
    op: '+',
    input: 'number',
    family: 'Compléments à 5',
    require: SMALL,
    forbid: [BIG, COMBINED],
    about: 'Chaque tirage force au moins un « +5 puis −k ».',
  },
  {
    id: 'small-sub',
    name: 'Petits amis — soustraction',
    kanji: '小さい友達',
    kind: 'arith',
    op: '-',
    input: 'number',
    family: 'Compléments à 5',
    require: SMALL,
    forbid: [BIG, COMBINED],
    about: 'Relâcher la perle de 5 et rendre la différence.',
  },
  {
    id: 'big-add',
    name: 'Grands amis — addition',
    kanji: '大きい友達',
    kind: 'arith',
    op: '+',
    input: 'number',
    family: 'Compléments à 10',
    require: BIG,
    forbid: [COMBINED],
    about: 'Le report : « +10 puis −k » sur la tige de gauche.',
  },
  {
    id: 'big-sub',
    name: 'Grands amis — soustraction',
    kanji: '大きい友達',
    kind: 'arith',
    op: '-',
    input: 'number',
    family: 'Compléments à 10',
    require: BIG,
    forbid: [COMBINED],
    about: "L'emprunt : « −10 puis +k ».",
  },
  {
    id: 'combined',
    name: 'Amis combinés',
    kind: 'arith',
    op: 'mixed',
    input: 'number',
    family: 'Compléments à 10',
    require: COMBINED,
    forbid: [],
    about: 'Les deux compléments dans le même geste : « +6 = +10 −5 +1 ».',
  },
  {
    id: 'series',
    name: 'Colonne de nombres',
    kanji: '見取り算',
    kind: 'series',
    input: 'number',
    family: 'Épreuves',
    about: "L'épreuve classique du soroban : une colonne à sommer d'un trait.",
  },
  {
    id: 'multiply',
    name: 'Multiplication',
    kanji: '掛け算',
    kind: 'product',
    input: 'number',
    family: 'Épreuves',
    about: 'Produits partiels posés rang par rang.',
  },
  {
    id: 'divide',
    name: 'Division',
    kanji: '割り算',
    kind: 'quotient',
    input: 'number',
    family: 'Épreuves',
    about: 'Divisions exactes, du rang le plus élevé vers les unités.',
  },
  {
    id: 'anzan',
    name: 'Anzan — calcul mental',
    kanji: '暗算',
    kind: 'anzan',
    input: 'number',
    family: 'Épreuves',
    about: 'Les nombres défilent, le boulier reste dans votre tête.',
  },
]

export const SKILL_BY_ID = Object.fromEntries(SKILLS.map((s) => [s.id, s]))

export const SKILL_FAMILIES = SKILLS.reduce((acc, skill) => {
  const bucket = acc.find((f) => f.name === skill.family)
  if (bucket) bucket.skills.push(skill)
  else acc.push({ name: skill.family, skills: [skill] })
  return acc
}, [])

/* ------------------------------------------------------------------ */

const randInt = (min, max) => min + Math.floor(Math.random() * (max - min + 1))
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]
const digitsRange = (n) => (n <= 1 ? [1, 9] : [10 ** (n - 1), 10 ** n - 1])

/** Tire jusqu'a satisfaire `accept`, puis se rabat sur le dernier tirage. */
function until(draw, accept, attempts = 600) {
  let last = draw()
  for (let i = 0; i < attempts; i += 1) {
    if (accept(last)) return last
    last = draw()
  }
  return last
}

const ROD_COUNT = 9

/* ------------------------------------------------------------------ */

function generateArithmetic(skill, level) {
  const op = skill.op === 'mixed' ? pick(['+', '-']) : skill.op
  const spans = {
    1: { a: 1, b: 1 },
    2: { a: 2, b: 1 },
    3: { a: 3, b: 2 },
  }[level] ?? { a: 1, b: 1 }

  // Un emprunt a besoin d'une tige a sa gauche : une soustraction avec report
  // n'existe pas sur un seul chiffre. On elargit le premier terme.
  const needsCarry = skill.require === BIG || skill.require === COMBINED
  if (needsCarry && op === '-') spans.a = Math.max(spans.a, 2)

  const draw = () => {
    const [aMin, aMax] = digitsRange(spans.a)
    const [bMin, bMax] = digitsRange(spans.b)
    let a = randInt(aMin, aMax)
    let b = randInt(bMin, bMax)
    if (op === '-' && b > a) [a, b] = [b, a]
    return { a, b }
  }

  const accept = ({ a, b }) => {
    if (op === '-' && a - b < 0) return false
    const { techniques, overflow } = techniquesFor(a, b, op, ROD_COUNT)
    if (overflow) return false
    if (skill.require && !techniques.includes(skill.require)) return false
    if (skill.forbid?.some((t) => techniques.includes(t))) return false
    return true
  }

  const { a, b } = until(draw, accept)
  const answer = op === '+' ? a + b : a - b
  return {
    kind: 'arith',
    skill: skill.id,
    level,
    op,
    start: a,
    term: b,
    prompt: `${formatFr(a)} ${op === '+' ? '+' : '−'} ${formatFr(b)}`,
    answer,
    rods: Math.max(4, String(Math.max(a, answer)).length + 1),
    walkthrough: { start: a, term: b, op },
  }
}

function generateSeries(skill, level) {
  const config = {
    1: { count: 5, digits: 1, allowNegative: false },
    2: { count: 6, digits: 2, allowNegative: true },
    3: { count: 8, digits: 3, allowNegative: true },
  }[level] ?? { count: 5, digits: 1, allowNegative: false }

  const [min, max] = digitsRange(config.digits)
  const terms = []
  let total = 0
  for (let i = 0; i < config.count; i += 1) {
    const magnitude = randInt(min, max)
    // On ne soustrait que si le total le permet : la colonne reste positive.
    const negative = config.allowNegative && i > 0 && total > magnitude && Math.random() < 0.35
    const term = negative ? -magnitude : magnitude
    total += term
    terms.push(term)
  }

  return {
    kind: 'series',
    skill: skill.id,
    level,
    terms,
    start: 0,
    prompt: 'Sommez la colonne',
    answer: total,
    rods: Math.max(5, String(Math.abs(total)).length + 2),
    walkthrough: { start: 0, terms },
  }
}

function generateProduct(skill, level) {
  const config = { 1: [2, 1], 2: [3, 1], 3: [2, 2] }[level] ?? [2, 1]
  const [aMin, aMax] = digitsRange(config[0])
  const [bMin, bMax] = digitsRange(config[1])
  const a = randInt(aMin, aMax)
  const b = randInt(bMin, bMax)
  const answer = a * b

  // Produits partiels : la decomposition qu'on pose reellement sur les tiges.
  const aDigits = String(a).split('').map(Number)
  const bDigits = String(b).split('').map(Number)
  const partials = []
  aDigits.forEach((da, i) => {
    const weightA = 10 ** (aDigits.length - 1 - i)
    bDigits.forEach((db, j) => {
      const weightB = 10 ** (bDigits.length - 1 - j)
      if (da * db === 0) return
      partials.push({ label: `${da * weightA} × ${db * weightB}`, value: da * weightA * db * weightB })
    })
  })

  return {
    kind: 'product',
    skill: skill.id,
    level,
    prompt: `${formatFr(a)} × ${formatFr(b)}`,
    a,
    b,
    answer,
    partials,
    rods: Math.max(5, String(answer).length + 1),
  }
}

function generateQuotient(skill, level) {
  const config = {
    1: { quotient: [2, 20], divisor: [2, 9] },
    2: { quotient: [10, 99], divisor: [3, 9] },
    3: { quotient: [12, 99], divisor: [11, 49] },
  }[level] ?? { quotient: [2, 20], divisor: [2, 9] }

  const divisor = randInt(config.divisor[0], config.divisor[1])
  const quotient = randInt(config.quotient[0], config.quotient[1])
  const dividend = divisor * quotient

  // Combien de fois le diviseur tient dans chaque rang du dividende.
  const steps = []
  let remainder = 0
  String(dividend)
    .split('')
    .forEach((ch) => {
      const current = remainder * 10 + Number(ch)
      const q = Math.floor(current / divisor)
      remainder = current % divisor
      steps.push({ current, q, remainder })
    })

  return {
    kind: 'quotient',
    skill: skill.id,
    level,
    prompt: `${formatFr(dividend)} ÷ ${formatFr(divisor)}`,
    dividend,
    divisor,
    answer: quotient,
    steps,
    rods: Math.max(5, String(dividend).length + 1),
  }
}

function generateAnzan(skill, level) {
  const config = {
    1: { count: 4, digits: 1, ms: 1300 },
    2: { count: 5, digits: 2, ms: 1000 },
    3: { count: 7, digits: 2, ms: 700 },
  }[level] ?? { count: 4, digits: 1, ms: 1300 }

  const [min, max] = digitsRange(config.digits)
  const terms = []
  let total = 0
  for (let i = 0; i < config.count; i += 1) {
    const magnitude = randInt(min, max)
    const negative = i > 0 && total > magnitude && Math.random() < 0.3
    const term = negative ? -magnitude : magnitude
    total += term
    terms.push(term)
  }

  return {
    kind: 'anzan',
    skill: skill.id,
    level,
    terms,
    flashMs: config.ms,
    prompt: 'Retenez la somme',
    answer: total,
    rods: Math.max(4, String(Math.abs(total)).length + 1),
  }
}

function generateRead(skill, level) {
  const significant = { 1: 2, 2: 3, 3: 5 }[level] ?? 2
  const rods = Math.max(significant + 1, 5)
  const display = randomRods(rods, significant)
  return {
    kind: 'read',
    skill: skill.id,
    level,
    display,
    prompt: 'Quel nombre est posé ?',
    answer: rodsToNumber(display),
    rods,
  }
}

function generateWrite(skill, level) {
  const significant = { 1: 2, 2: 4, 3: 6 }[level] ?? 2
  const rods = Math.max(significant + 1, 5)
  const target = rodsToNumber(randomRods(rods, significant))
  return {
    kind: 'write',
    skill: skill.id,
    level,
    prompt: 'Posez ce nombre sur le boulier',
    target,
    answer: target,
    rods,
    display: numberToRods(target, rods),
  }
}

const GENERATORS = {
  read: generateRead,
  write: generateWrite,
  arith: generateArithmetic,
  series: generateSeries,
  product: generateProduct,
  quotient: generateQuotient,
  anzan: generateAnzan,
}

let counter = 0

/** Fabrique un exercice pour une competence et un niveau. */
export function generateExercise(skillId, level = 1) {
  const skill = SKILL_BY_ID[skillId] ?? SKILLS[0]
  const make = GENERATORS[skill.kind] ?? generateRead
  const exercise = make(skill, level)
  counter += 1
  return { ...exercise, id: `${skill.id}-${level}-${counter}-${Date.now()}` }
}

/** Une serie d'exercices, sans repetition immediate du meme enonce. */
export function generateSet(skillId, level, count) {
  const out = []
  const seen = new Set()
  let guard = 0
  while (out.length < count && guard < count * 30) {
    guard += 1
    const ex = generateExercise(skillId, level)
    const key = ex.prompt + (ex.terms?.join(',') ?? '') + (ex.display?.join('') ?? '')
    if (seen.has(key)) continue
    seen.add(key)
    out.push(ex)
  }
  return out
}
