import { remboursementQc, P } from '../engine';
import { T, cad, num, pct, EX, ouiNon, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Remboursement du prêt étudiant du Québec : taux préférentiel + 0,5 %, 6 mois après les études, remise de 15 %. */
const detteLea = P.qc.pretMois.univ * EX.mois * 4; // quatre années de prêt universitaire de 1er cycle
export default (l: L): MiniSpec => ({
  title: T(l, 'Combien vais-je rembourser par mois ?', 'How much will I repay each month?'),
  cta: T(l, 'Calculer mon prêt et ma bourse', 'Work out my loan and bursary'),
  exemple: (v) => T(l, `Exemple pour Léa : ${cad(v.dette, l)} de prêts, taux préférentiel supposé de ${num(v.taux, l, 2)} %, sur ${num(v.ans, l)} ans`, `Example for Léa: ${cad(v.dette, l)} of loans, assumed prime rate of ${num(v.taux, l, 2)}%, over ${num(v.ans, l)} years`),
  inputs: [
    { id: 'dette', label: T(l, 'Total de vos prêts à la fin des études', 'Total of your loans when you finish'), def: detteLea, unit: '$', max: 200000 },
    { id: 'taux', label: T(l, 'Taux préférentiel du jour', 'Current prime rate'), help: T(l, 'Affiché par votre institution financière ; le prêt porte ce taux plus 0,5 %.', 'Shown by your financial institution; the loan carries this rate plus 0.5%.'), def: EX.tauxPrefere, unit: '%', decimals: 2, max: 25 },
    { id: 'ans', label: T(l, 'Durée de remboursement convenue avec l’institution', 'Repayment period agreed with the institution'), def: EX.annees, unit: T(l, 'ans', 'years'), max: 30 },
    { id: 'remise', label: T(l, 'Bourse chaque année et programme fini dans le délai prévu (remise de 15 %)', 'Bursary every year and programme finished on time (15% remission)'), def: 1, options: ouiNon(l), choisir: T(l, 'Remise de dette ?', 'Debt remission?') },
    { id: 'payes', label: T(l, 'Vous payez les intérêts des 6 premiers mois au fur et à mesure', 'You pay the interest of the first 6 months as it falls due'), def: 1, options: ouiNon(l), choisir: T(l, 'Intérêts payés ?', 'Interest paid?'), avance: true },
  ],
  ensuite: { texte: T(l, `le premier avis de remboursement arrive ${num(P.qc.graceMois, l)} mois après la fin des études.`, `the first repayment notice comes ${num(P.qc.graceMois, l)} months after your studies end.`), lien: ['Québec.ca', P.sources.qcRembourser.url] },
  run: (v) => {
    const r = remboursementQc({ dette: v.dette, tauxPrefere: v.taux / 100, annees: v.ans, remise: v.remise === 2, interetsPayes: v.payes === 2 });
    return {
      head: [T(l, 'Par mois', 'Per month'), cad(r.mensualite, l, 2)],
      rows: [
        [T(l, 'Intérêts des 6 mois suivant les études', 'Interest for the 6 months after your studies'), cad(r.interetsGrace, l, 2)],
        [T(l, 'Remise de dette', 'Debt remission'), cad(r.remiseMontant, l, 2)],
        [T(l, 'Intérêts sur toute la durée', 'Total interest'), cad(r.interets, l, 2)],
      ],
      details: [[T(l, 'Taux du prêt', 'Loan rate'), pct(r.taux, l, 2)]],
      note: T(l, `Mensualité constante à taux fixe. Le taux variable suit le taux préférentiel ; la durée se convient avec l’institution financière.`, `Level payment at a fixed rate. A variable rate follows the prime rate; the period is agreed with your financial institution.`),
      sources: T(l, 'Québec.ca : rembourser votre prêt, programme de remise de dette.', 'Québec.ca: repaying your loan, debt remission program.'),
      ensuite: v.remise === 2
        ? { texte: T(l, `demander la remise de dette dans les ${num(P.qc.remiseDelaiAns, l)} ans qui suivent la fin du programme d’études.`, `apply for the debt remission within ${num(P.qc.remiseDelaiAns, l)} years of finishing the programme.`), lien: ['Québec.ca', P.sources.qcRemise.url] }
        : { texte: T(l, `le premier avis de remboursement arrive ${num(P.qc.graceMois, l)} mois après la fin des études ; la durée et le taux, fixe ou variable, se conviennent alors avec l’institution financière.`, `the first repayment notice comes ${num(P.qc.graceMois, l)} months after your studies end; the period and the rate, fixed or variable, are then agreed with the financial institution.`), lien: ['Québec.ca', P.sources.qcRembourser.url] },
    };
  },
});
