import { contributionEtudiant, contributionParents, depensesQc, pretBourse, P, type Ordre } from '../engine';
import { T, cad, num, EX, ouiNon, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Programme de prêts et bourses du Québec 2026-2027 : dépenses admises − contributions = prêt + bourse. */
const ORDRES: Ordre[] = ['fp', 'preu', 'tech', 'univ', 'cycles23'];
export default (l: L): MiniSpec => ({
  title: T(l, 'Combien en prêt, combien en bourse ?', 'How much as a loan, how much as a bursary?'),
  cta: T(l, 'Calculer le remboursement du prêt', 'Work out the loan repayment'),
  exemple: (v) => T(l, `Exemple pour Léa : université, ${num(v.mois, l)} mois, hors du domicile, ${cad(v.emploi, l)} gagnés l’été, parents à ${cad(v.parents, l)}`, `Example for Léa: university, ${num(v.mois, l)} months, away from home, ${cad(v.emploi, l)} earned over the summer, parents on ${cad(v.parents, l)}`),
  inputs: [
    { id: 'ordre', label: T(l, 'Quelles études faites-vous ?', 'What are you studying?'), def: 4, choisir: T(l, 'Quelles études ?', 'Which studies?'), options: [
      { value: '1', label: T(l, 'Formation professionnelle', 'Vocational (secondary)') }, { value: '2', label: T(l, 'Collégial préuniversitaire', 'Pre-university college') },
      { value: '3', label: T(l, 'Collégial technique', 'Technical college') }, { value: '4', label: T(l, 'Université, 1er cycle', 'University, undergraduate') }, { value: '5', label: T(l, 'Université, 2e ou 3e cycle', 'University, graduate') }] },
    { id: 'mois', label: T(l, 'Mois d’études dans l’année (de septembre à août)', 'Months of study in the year (September to August)'), def: EX.mois, unit: T(l, 'mois', 'months'), max: 12 },
    { id: 'chez', label: T(l, 'Vous habitez chez vos parents pendant les études', 'You live with your parents while studying'), def: 1, options: ouiNon(l), choisir: T(l, 'Chez vos parents ?', 'Living at home?') },
    { id: 'droits', label: T(l, 'Droits de scolarité et frais de l’établissement sur l’année', 'Tuition and institution fees for the year'), help: T(l, 'Le montant facturé par votre établissement ; l’exemple est une hypothèse.', 'The amount your institution bills; the example is an assumption.'), def: EX.droitsScolarite, unit: '$', max: 100000 },
    { id: 'emploi', label: T(l, 'Vos revenus d’emploi de l’année', 'Your employment income for the year'), def: EX.revenuEmploi, unit: '$', max: 500000 },
    { id: 'parents', label: T(l, 'Revenu total de vos parents', 'Your parents’ total income'), def: EX.revenuCad, unit: '$', max: 5000000, showIf: (v) => v.auto !== 2 },
    { id: 'autres', label: T(l, 'Autres enfants à leur charge', 'Other children they support'), def: EX.autresEnfants, max: 15, showIf: (v) => v.auto !== 2 },
    { id: 'auto', label: T(l, 'Vous êtes autonome (enfant, 24 mois de travail, 90 crédits, baccalauréat…)', 'You are independent (child, 24 months of work, 90 credits, bachelor’s…)'), def: 1, options: ouiNon(l), choisir: T(l, 'Autonome ?', 'Independent?'), avance: true },
    { id: 'mono', label: T(l, 'Un seul parent est pris en compte', 'Only one parent counts'), def: 1, options: ouiNon(l), choisir: T(l, 'Un seul parent ?', 'One parent?'), avance: true, showIf: (v) => v.auto !== 2 },
    { id: 'an', label: T(l, 'Vous aviez une aide l’an passé', 'You had aid last year'), def: 2, options: ouiNon(l), choisir: T(l, 'Aide l’an passé ?', 'Aid last year?'), avance: true },
  ],
  run: (v) => {
    const ordre = ORDRES[Math.max(0, Math.min(4, v.ordre - 1))], mois = Math.max(1, Math.min(12, v.mois)), auto = v.auto === 2;
    const dep = depensesQc({ ordre, mois, chezParents: v.chez === 2, droits: v.droits });
    const ce = contributionEtudiant({ revenus: v.emploi, moisSansDepenses: 12 - mois, avecParents: !auto || v.chez === 2, aideAnPasse: v.an === 2 });
    const cp = auto ? { contribution: 0 } : contributionParents({ revenu: v.parents, monoparental: v.mono === 2, autresEnfants: v.autres });
    const r = pretBourse({ depenses: dep.total, contributions: ce.contribution + cp.contribution, ordre, mois });
    return {
      head: [T(l, 'Bourse', 'Bursary'), cad(r.bourse, l)],
      rows: [
        [T(l, 'Prêt', 'Loan'), cad(r.pret, l)],
        [T(l, 'Dépenses admises', 'Allowable expenses'), cad(dep.total, l)],
        [T(l, 'Votre contribution', 'Your contribution'), cad(ce.contribution, l)],
        [T(l, 'Contribution des parents', 'Parental contribution'), cad(cp.contribution, l)],
      ],
      details: [[T(l, 'Frais de subsistance', 'Living costs'), cad(dep.subsistance, l)], [T(l, 'Matériel scolaire', 'School supplies'), cad(dep.materiel, l)], [T(l, 'Droits de scolarité retenus', 'Tuition counted'), cad(dep.droits, l)], [T(l, 'Prêt maximal avant la bourse', 'Loan cap before the bursary'), cad(r.pretMax, l)]],
      alert: r.besoins === 0 ? T(l, 'Les contributions couvrent les dépenses admises : ni prêt ni bourse.', 'Contributions cover the allowable expenses: no loan, no bursary.') : undefined,
      note: T(l, 'Calcul sans enfant à votre charge, sans pension alimentaire, sans autres revenus et sans la réduction accordée pour un emploi d’été loin du domicile des parents. Le calcul officiel de l’Aide financière aux études fait foi.', 'Worked out with no dependent child, no support payments, no other income and without the reduction for a summer job away from your parents’ home. The official calculation by Aide financière aux études is final.'),
      sources: T(l, '« Une aide à votre portée 2026-2027 », sections 3 à 5.', '“Une aide à votre portée 2026-2027”, sections 3 to 5.'),
    };
  },
});
