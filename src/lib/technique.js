/**
 * Le moteur pedagogique : il decide, pour chaque geste, quelle technique du
 * soroban s'applique, et sait derouler une operation geste par geste.
 *
 * Quatre techniques, dans l'ordre ou on les apprend :
 *   direct   — les perles voulues sont libres, on les pousse.
 *   small    — petit ami : complement a 5 (« +4 = +5 −1 »).
 *   big      — grand ami : complement a 10, avec report (« +7 = +10 −3 »).
 *   combined — les deux a la fois (« +6 = +10 −5 +1 »).
 */

import { numberToRods, clampDigit } from './soroban.js'

export const DIRECT = 'direct'
export const SMALL = 'small'
export const BIG = 'big'
export const COMBINED = 'combined'

export const TECHNIQUE_ORDER = [DIRECT, SMALL, BIG, COMBINED]

export const TECHNIQUE_META = {
  [DIRECT]: { label: 'Direct', kanji: '', tone: 'calm' },
  [SMALL]: { label: 'Petit ami', kanji: '小さい友達', tone: 'warm' },
  [BIG]: { label: 'Grand ami', kanji: '大きい友達', tone: 'strong' },
  [COMBINED]: { label: 'Amis combinés', kanji: '', tone: 'peak' },
}

/** La technique la plus exigeante d'une liste. */
export function hardestTechnique(list) {
  let best = DIRECT
  for (const t of list) {
    if (TECHNIQUE_ORDER.indexOf(t) > TECHNIQUE_ORDER.indexOf(best)) best = t
  }
  return best
}

/* ------------------------------------------------------------------ *
 * Plans : que faire pour ajouter / retirer b sur une tige valant v ?
 * ------------------------------------------------------------------ */

/** @returns {{technique:string, formula:string, explain:string, ops:Array}} */
export function planAdd(v0, b0) {
  const v = clampDigit(v0)
  const b = clampDigit(b0)
  if (b === 0) return plan(DIRECT, '+0', 'Rien à ajouter.', [])

  if (b <= 4) {
    const free = 4 - (v % 5)
    if (b <= free) {
      return plan(DIRECT, `+${b}`, `Les perles basses suffisent : on en pousse ${b} vers la barre.`, [
        { rod: b, beads: 'lower' },
      ])
    }
    if (v + b <= 9) {
      const k = 5 - b
      return plan(SMALL, `+${b} = +5 − ${k}`, `Il ne reste pas assez de perles basses. On monte la perle de 5, puis on retire son petit ami : ${k}.`, [
        { rod: +5, beads: 'upper' },
        { rod: -k, beads: 'lower' },
      ])
    }
    const k = 10 - b
    return plan(BIG, `+${b} = +10 − ${k}`, `La tige est trop chargée. On ajoute 10 à gauche, puis on retire le grand ami : ${k}.`, [
      { carry: +1 },
      { rod: -5, beads: 'upper' },
      { rod: -(5 - b), beads: 'lower' },
    ])
  }

  if (b === 5) {
    if (v < 5) {
      return plan(DIRECT, '+5', 'La perle de 5 est libre : on la descend sur la barre.', [{ rod: +5, beads: 'upper' }])
    }
    return plan(BIG, '+5 = +10 − 5', 'La perle de 5 est déjà prise. On ajoute 10 à gauche et on la relâche.', [
      { carry: +1 },
      { rod: -5, beads: 'upper' },
    ])
  }

  // b entre 6 et 9
  if (v + b <= 9) {
    return plan(DIRECT, `+${b} = +5 + ${b - 5}`, `On descend la perle de 5, puis ${b - 5} perle${s(b - 5)} basse${s(b - 5)}.`, [
      { rod: +5, beads: 'upper' },
      { rod: +(b - 5), beads: 'lower' },
    ])
  }
  const k = 10 - b
  if (v % 5 >= k) {
    return plan(BIG, `+${b} = +10 − ${k}`, `On ajoute 10 à gauche, puis on retire le grand ami : ${k}.`, [
      { carry: +1 },
      { rod: -k, beads: 'lower' },
    ])
  }
  return plan(COMBINED, `+${b} = +10 − 5 + ${5 - k}`, `On ajoute 10 à gauche. Pour retirer ${k}, les perles basses ne suffisent pas : on relâche la perle de 5 et on rend ${5 - k}.`, [
    { carry: +1 },
    { rod: -5, beads: 'upper' },
    { rod: +(5 - k), beads: 'lower' },
  ])
}

/** @returns {{technique:string, formula:string, explain:string, ops:Array}} */
export function planSub(v0, b0) {
  const v = clampDigit(v0)
  const b = clampDigit(b0)
  if (b === 0) return plan(DIRECT, '−0', 'Rien à retirer.', [])

  if (b <= 4) {
    if (v % 5 >= b) {
      return plan(DIRECT, `−${b}`, `Assez de perles basses touchent la barre : on en écarte ${b}.`, [
        { rod: -b, beads: 'lower' },
      ])
    }
    if (v >= b) {
      const k = 5 - b
      return plan(SMALL, `−${b} = −5 + ${k}`, `Pas assez de perles basses à retirer. On relâche la perle de 5 et on rend son petit ami : ${k}.`, [
        { rod: -5, beads: 'upper' },
        { rod: +k, beads: 'lower' },
      ])
    }
    const k = 10 - b
    return plan(BIG, `−${b} = −10 + ${k}`, `La tige est trop pauvre. On emprunte 10 à gauche, puis on rend le grand ami : ${k}.`, [
      { carry: -1 },
      { rod: +5, beads: 'upper' },
      { rod: +(5 - b), beads: 'lower' },
    ])
  }

  if (b === 5) {
    if (v >= 5) {
      return plan(DIRECT, '−5', 'La perle de 5 touche la barre : on la remonte.', [{ rod: -5, beads: 'upper' }])
    }
    return plan(BIG, '−5 = −10 + 5', 'Pas de perle de 5 à retirer. On emprunte 10 à gauche et on descend la perle de 5.', [
      { carry: -1 },
      { rod: +5, beads: 'upper' },
    ])
  }

  // b entre 6 et 9
  if (v >= b) {
    return plan(DIRECT, `−${b} = −5 − ${b - 5}`, `On remonte la perle de 5, puis on écarte ${b - 5} perle${s(b - 5)} basse${s(b - 5)}.`, [
      { rod: -5, beads: 'upper' },
      { rod: -(b - 5), beads: 'lower' },
    ])
  }
  const k = 10 - b
  if (v % 5 + k <= 4) {
    return plan(BIG, `−${b} = −10 + ${k}`, `On emprunte 10 à gauche, puis on rend le grand ami : ${k}.`, [
      { carry: -1 },
      { rod: +k, beads: 'lower' },
    ])
  }
  return plan(COMBINED, `−${b} = −10 + 5 − ${5 - k}`, `On emprunte 10 à gauche. Pour rendre ${k}, les perles basses manquent : on descend la perle de 5 et on retire ${5 - k}.`, [
    { carry: -1 },
    { rod: +5, beads: 'upper' },
    { rod: -(5 - k), beads: 'lower' },
  ])
}

function plan(technique, formula, explain, ops) {
  return { technique, formula, explain, ops }
}

function s(n) {
  return n > 1 ? 's' : ''
}

/* ------------------------------------------------------------------ *
 * Deroulement : on transforme un plan en gestes elementaires.
 * ------------------------------------------------------------------ */

/**
 * Applique `b` sur la tige `idx` en mutant `rods`, et renvoie la liste des
 * gestes elementaires (une tige, un delta) ainsi que les techniques employees.
 */
function expand(rods, idx, b, sign, moves, techniques, depth = 0) {
  if (idx < 0) {
    moves.overflow = true
    return
  }
  const p = sign > 0 ? planAdd(rods[idx], b) : planSub(rods[idx], b)
  techniques.push(p.technique)
  for (const op of p.ops) {
    if (op.carry) {
      expand(rods, idx - 1, 1, op.carry, moves, techniques, depth + 1)
    } else if (op.rod) {
      rods[idx] = clampDigit(rods[idx] + op.rod)
      moves.push({ rodIndex: idx, delta: op.rod, beads: op.beads, depth })
    }
  }
  return p
}

/**
 * Deroule une operation complete sur le boulier, tige par tige, dans l'ordre
 * japonais : du rang le plus eleve du terme vers les unites.
 *
 * @returns {{steps:Array, rods:number[], techniques:string[], overflow:boolean}}
 */
export function solveOperation(startRods, term, op) {
  const rods = [...startRods]
  const sign = op === '-' ? -1 : 1
  const digits = numberToRods(Math.abs(term), rods.length)
  const steps = []
  const allTechniques = []

  for (let i = 0; i < digits.length; i += 1) {
    const b = digits[i]
    if (b === 0) continue

    const before = [...rods]
    const moves = []
    const techniques = []
    const p = expand(rods, i, b, sign, moves, techniques)

    // Une image du boulier apres chaque geste : c'est ce qui s'anime.
    const frames = [before]
    const cursor = [...before]
    for (const m of moves) {
      cursor[m.rodIndex] = clampDigit(cursor[m.rodIndex] + m.delta)
      frames.push([...cursor])
    }

    allTechniques.push(...techniques)
    steps.push({
      rodIndex: i,
      placeFromRight: rods.length - 1 - i,
      digit: b,
      sign,
      technique: hardestTechnique(techniques),
      formula: p ? p.formula : '',
      explain: p ? p.explain : '',
      cascade: moves.some((m) => m.depth > 1),
      moves,
      frames,
      before,
      after: [...rods],
      overflow: Boolean(moves.overflow),
    })
  }

  return {
    steps,
    rods,
    techniques: allTechniques,
    primary: hardestTechnique(allTechniques),
    overflow: steps.some((st) => st.overflow),
  }
}

/**
 * Les techniques mobilisees par « a op b » a partir d'un boulier vide.
 * Sert aux generateurs pour cibler exactement la competence travaillee.
 */
export function techniquesFor(a, b, op, rodCount = 9) {
  const start = numberToRods(a, rodCount)
  const res = solveOperation(start, b, op)
  return { techniques: res.techniques, primary: res.primary, overflow: res.overflow }
}
