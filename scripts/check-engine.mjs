// Verification exhaustive du moteur : le boulier doit toujours tomber juste.
import { numberToRods, rodsToNumber } from '../src/lib/soroban.js'
import { solveOperation, planAdd, planSub } from '../src/lib/technique.js'

let fails = 0
const fail = (msg) => {
  fails += 1
  if (fails <= 20) console.log('  ECHEC ' + msg)
}

// 1) Plans sur une tige : le delta total doit valoir +b ou -b.
for (let v = 0; v <= 9; v += 1) {
  for (let b = 1; b <= 9; b += 1) {
    for (const sign of [1, -1]) {
      const p = sign > 0 ? planAdd(v, b) : planSub(v, b)
      let local = 0
      let carry = 0
      for (const op of p.ops) {
        if (op.carry) carry += op.carry
        else local += op.rod
      }
      const total = carry * 10 + local
      if (total !== sign * b) fail(`plan v=${v} ${sign > 0 ? '+' : '-'}${b} -> total ${total}`)
      // La tige doit rester dans 0..9 a chaque geste intermediaire.
      let cur = v
      for (const op of p.ops) {
        if (op.carry) continue
        cur += op.rod
        if (cur < 0 || cur > 9) fail(`tige hors bornes v=${v} ${sign > 0 ? '+' : '-'}${b} -> ${cur}`)
      }
    }
  }
}

// 2) Operations completes : addition et soustraction sur 9 tiges.
const RODS = 9
let checked = 0
for (let i = 0; i < 60000; i += 1) {
  const a = Math.floor(Math.random() * 10_000_000)
  const b = Math.floor(Math.random() * 10_000_000)
  const add = solveOperation(numberToRods(a, RODS), b, '+')
  if (!add.overflow && rodsToNumber(add.rods) !== a + b) fail(`${a} + ${b} -> ${rodsToNumber(add.rods)}`)
  if (a >= b) {
    const sub = solveOperation(numberToRods(a, RODS), b, '-')
    if (!sub.overflow && rodsToNumber(sub.rods) !== a - b) fail(`${a} - ${b} -> ${rodsToNumber(sub.rods)}`)
  }
  checked += 2
}

// 3) Les images d'animation doivent finir sur l'etat final de l'etape.
const demo = solveOperation(numberToRods(8, RODS), 7, '+')
for (const st of demo.steps) {
  const last = st.frames[st.frames.length - 1]
  if (last.join() !== st.after.join()) fail('frames incoherentes')
}
console.log('8 + 7 :', demo.steps.map((s) => `${s.formula} [${s.technique}]`).join(' | '))
console.log('12 - 7 :', solveOperation(numberToRods(12, RODS), 7, '-').steps.map((s) => `${s.formula} [${s.technique}]`).join(' | '))
console.log('1000 - 1 :', solveOperation(numberToRods(1000, RODS), 1, '-').steps.map((s) => `${s.formula} [${s.technique}] cascade=${s.cascade}`).join(' | '))
console.log(`\n${checked} operations verifiees — ${fails} echec(s)`)
process.exit(fails ? 1 : 0)
