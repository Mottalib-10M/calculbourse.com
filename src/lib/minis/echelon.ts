import { bourseFr, P } from '../engine';
import { T, eur, num, EX, ouiNon, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Simulateur de bourse CROUS : revenu brut global + points de charge → échelon et montant 2026-2027. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Quel échelon de bourse pour ma famille ?', 'Which grant level for my family?'),
  cta: T(l, 'Voir le montant par échelon', 'See the amount by level'),
  exemple: (v) => T(l, `Exemple pour Léa : revenu brut global de ${eur(v.rbg, l)}, ${num(v.km, l)} km, ${num(v.autres, l)} autre enfant à charge`, `Example for Léa: gross household income of ${eur(v.rbg, l)}, ${num(v.km, l)} km, ${num(v.autres, l)} other dependent child`),
  inputs: [
    { id: 'rbg', label: T(l, `Revenu brut global ${P.fr.revenusAnnee} du foyer (avis d’impôt ${P.fr.avisAnnee})`, `Household gross income ${P.fr.revenusAnnee} (${P.fr.avisAnnee} tax notice)`), help: T(l, 'Ligne « revenu brut global » de l’avis de vos parents ; s’ils sont deux foyers fiscaux, additionnez.', '“Revenu brut global” line on your parents’ notice; add both if they file separately.'), def: EX.revenuEur, unit: '€', max: 1000000 },
    { id: 'km', label: T(l, 'Distance entre le domicile familial et l’établissement', 'Distance from the family home to your place of study'), def: EX.distance, unit: 'km', max: 20000 },
    { id: 'autres', label: T(l, 'Autres enfants à charge de vos parents (vous non compris)', 'Other children your parents support (not counting you)'), def: EX.autresEnfants, max: 15 },
    { id: 'sup', label: T(l, 'Dont étudiants dans le supérieur', 'Of whom in higher education'), def: 0, max: 15, avance: true },
    { id: 'handicap', label: T(l, 'Handicap reconnu officiellement (décision de la CDAPH), ou aidant d’un parent handicapé', 'Officially recognised disability (CDAPH decision), or carer of a disabled parent'), def: 1, options: ouiNon(l), choisir: T(l, 'Handicap ou aidant ?', 'Disability or carer?'), avance: true },
    { id: 'om', label: T(l, 'Études en outre-mer', 'Studying in an overseas territory'), def: 1, options: ouiNon(l), choisir: T(l, 'En outre-mer ?', 'Overseas?'), avance: true },
  ],
  run: (v) => {
    const b = bourseFr(v.rbg, { km: v.km, autres: v.autres, autresSup: v.sup, handicap: v.handicap === 2 }, v.om === 2);
    if (b.echelon < 0) return {
      head: [T(l, 'Échelon', 'Level'), T(l, 'Pas de bourse', 'No grant')],
      rows: [[T(l, 'Points de charge', 'Dependency points'), num(b.pts, l)], [T(l, 'Plafond de l’échelon 0 bis', 'Level 0 bis ceiling'), eur(b.plafond, l)], [T(l, 'Dépassement', 'Over by'), eur(v.rbg - b.plafond, l)]],
      alert: T(l, `Au-dessus du plafond, pas de bourse. Si vos revenus ${P.fr.revenusAnnee + 1} ont baissé d’au moins 15 %, un réexamen est possible.`, `Above the ceiling, no grant. If your ${P.fr.revenusAnnee + 1} income fell by 15% or more, you can ask for a review.`),
    };
    return {
      head: [T(l, 'Échelon', 'Level'), b.nom],
      rows: [
        [T(l, 'Bourse sur l’année', 'Grant for the year'), eur(b.annuel, l)],
        [T(l, `Par mois (${b.mois} mensualités)`, `Per month (${b.mois} payments)`), eur(b.mensualite, l, 2)],
        [T(l, 'Points de charge', 'Dependency points'), num(b.pts, l)],
        [T(l, 'Revenu en plus avant de changer d’échelon', 'Extra income before your level drops'), eur(b.marge, l)],
      ],
      details: b.echelon < 7 ? [[T(l, 'Baisse de revenu qui ferait monter d’un échelon', 'Income drop that would move you up one level'), eur(b.pourMonter, l)]] : undefined,
      sources: T(l, 'Arrêtés du 26 mars 2026 (JORF du 10 avril 2026) ; circulaire du 13 février 2026.', 'Orders of 26 March 2026 (JORF, 10 April 2026); circular of 13 February 2026.'),
    };
  },
});
