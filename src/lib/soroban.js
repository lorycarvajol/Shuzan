/**
 * Modele du soroban.
 *
 * Une tige (rod) porte un chiffre 0-9 : une perle haute (godama) vaut 5,
 * quatre perles basses (ichidama) valent 1 chacune. Une perle ne compte que
 * lorsqu'elle touche la barre de calcul (hari).
 *
 * L'etat du boulier est un tableau de chiffres, index 0 = tige la plus a gauche
 * (le rang le plus eleve).
 */

export const DEFAULT_RODS = 9

/** Decompose un chiffre en perles. */
export function digitToBeads(digit) {
  const d = clampDigit(digit)
  return { upper: d >= 5 ? 1 : 0, lower: d % 5 }
}

/** Recompose un chiffre depuis ses perles. */
export function beadsToDigit(upper, lower) {
  return clampDigit(upper * 5 + lower)
}

export function clampDigit(d) {
  if (!Number.isFinite(d)) return 0
  return Math.min(9, Math.max(0, Math.trunc(d)))
}

/** Boulier a zero. */
export function emptyRods(count = DEFAULT_RODS) {
  return new Array(count).fill(0)
}

/** Place un nombre sur `count` tiges, aligne a droite. */
export function numberToRods(value, count = DEFAULT_RODS) {
  const n = Math.abs(Math.trunc(value || 0))
  const digits = String(n).split('').map(Number)
  if (digits.length > count) {
    // On garde les rangs de poids faible, seuls representables.
    return digits.slice(digits.length - count)
  }
  return [...new Array(count - digits.length).fill(0), ...digits]
}

/** Lit le nombre affiche sur le boulier. */
export function rodsToNumber(rods) {
  return rods.reduce((acc, d) => acc * 10 + clampDigit(d), 0)
}

/** Nombre de tiges necessaires pour ecrire `value`. */
export function rodsNeeded(value) {
  return String(Math.abs(Math.trunc(value || 0))).length
}

/**
 * Points d'unite (teiiten) : sur un vrai soroban, un repere marque une tige
 * sur trois en partant de la droite. Ils decoupent les nombres en tranches
 * de mille.
 */
export function unitPointIndexes(count) {
  const marks = []
  for (let i = count - 1; i >= 0; i -= 3) marks.push(i)
  return marks
}

/** Formatage francais : 1 234 567 (espace insecable fine). */
export function formatFr(value) {
  const n = Math.trunc(value || 0)
  const sign = n < 0 ? '−' : ''
  return sign + String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}

/** Le rang d'une tige : « unites », « dizaines »... */
const PLACE_NAMES = [
  'unités',
  'dizaines',
  'centaines',
  'milliers',
  'dizaines de milliers',
  'centaines de milliers',
  'millions',
]

export function placeName(indexFromRight) {
  return PLACE_NAMES[indexFromRight] ?? `rang 10^${indexFromRight}`
}

/** Etat aleatoire du boulier, avec un nombre de chiffres significatifs donne. */
export function randomRods(count, significantDigits) {
  const rods = emptyRods(count)
  const width = Math.min(significantDigits, count)
  const start = count - width
  for (let i = start; i < count; i += 1) {
    rods[i] = Math.floor(Math.random() * 10)
  }
  // Le chiffre de tete ne doit pas etre nul, sinon le nombre est plus court.
  if (width > 1 && rods[start] === 0) rods[start] = 1 + Math.floor(Math.random() * 9)
  return rods
}
