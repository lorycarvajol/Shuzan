// Les exercices doivent etre justes ET travailler vraiment la competence visee.
import { SKILLS, LEVELS, generateExercise } from '../src/lib/generators.js'
import { techniquesFor } from '../src/lib/technique.js'
import { rodsToNumber, numberToRods } from '../src/lib/soroban.js'

let fails = 0
const fail = (m) => {
  fails += 1
  if (fails <= 25) console.log('  ECHEC ' + m)
}

const N = 300
for (const skill of SKILLS) {
  for (const level of LEVELS) {
    let missTarget = 0
    const t0 = Date.now()
    for (let i = 0; i < N; i += 1) {
      const ex = generateExercise(skill.id, level.id)

      if (!Number.isInteger(ex.answer) || ex.answer < 0) fail(`${skill.id} n${level.id} reponse ${ex.answer}`)

      if (ex.kind === 'arith') {
        const expect = ex.op === '+' ? ex.start + ex.term : ex.start - ex.term
        if (expect !== ex.answer) fail(`${skill.id} arith ${ex.prompt}`)
        const { techniques } = techniquesFor(ex.start, ex.term, ex.op)
        if (skill.require && !techniques.includes(skill.require)) missTarget += 1
        if (skill.forbid?.some((t) => techniques.includes(t))) missTarget += 1
      }
      if (ex.kind === 'series' || ex.kind === 'anzan') {
        const sum = ex.terms.reduce((a, b) => a + b, 0)
        if (sum !== ex.answer) fail(`${skill.id} serie somme ${sum} != ${ex.answer}`)
        let run = 0
        for (const t of ex.terms) {
          run += t
          if (run < 0) fail(`${skill.id} total intermediaire negatif`)
        }
      }
      if (ex.kind === 'product') {
        if (ex.a * ex.b !== ex.answer) fail(`${skill.id} produit`)
        const sum = ex.partials.reduce((a, p) => a + p.value, 0)
        if (sum !== ex.answer) fail(`${skill.id} produits partiels ${sum} != ${ex.answer}`)
      }
      if (ex.kind === 'quotient') {
        if (ex.divisor * ex.answer !== ex.dividend) fail(`${skill.id} quotient non exact`)
      }
      if (ex.kind === 'read' && rodsToNumber(ex.display) !== ex.answer) fail('lecture')
      if (ex.kind === 'write' && rodsToNumber(numberToRods(ex.target, ex.rods)) !== ex.answer) fail('ecriture')
      if (ex.rods > 13) fail(`${skill.id} trop de tiges: ${ex.rods}`)
    }
    const ms = Date.now() - t0
    const flag = missTarget ? `  <-- ${missTarget}/${N} hors cible` : ''
    const slow = ms > 1500 ? `  <-- lent ${ms}ms` : ''
    console.log(`${skill.id.padEnd(12)} n${level.id}  ${String(ms).padStart(5)}ms${flag}${slow}`)
    if (missTarget > N * 0.02) fail(`${skill.id} n${level.id} : ciblage insuffisant (${missTarget}/${N})`)
  }
}

console.log(`\n${fails} echec(s)`)
process.exit(fails ? 1 : 0)
