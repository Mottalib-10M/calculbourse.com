import { allocationBe, P } from '../engine';
import { T, eur, num, EX, date, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Allocation d'études du secondaire (FWB) : sous le plafond ? estimation pour un externe ou un interne. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Mon enfant au secondaire a-t-il droit à une bourse ?', 'Does my child at secondary school qualify?'),
  cta: T(l, 'Voir l’allocation du supérieur', 'See the higher-education allowance'),
  exemple: (v) => T(l, `Exemple pour la famille de Léa : ${eur(v.rev, l)} de revenus ${P.be.revenusAnnee}, ${num(v.pac, l)} personnes à charge, externe`, `Example for Léa’s family: ${eur(v.rev, l)} income ${P.be.revenusAnnee}, ${num(v.pac, l)} dependants, day pupil`),
  inputs: [
    { id: 'rev', label: T(l, `Revenus ${P.be.revenusAnnee} de tout le ménage`, `${P.be.revenusAnnee} income of the whole household`), def: EX.revenuEur, unit: '€', max: 1000000 },
    { id: 'pac', label: T(l, 'Personnes à charge sur l’avertissement-extrait de rôle', 'Dependants on the tax assessment'), def: EX.enfants, max: 15 },
    { id: 'int', label: T(l, 'Votre enfant est', 'Your child is'), def: 1, choisir: T(l, 'Externe ou interne ?', 'Day pupil or boarder?'), options: [{ value: '1', label: T(l, 'Externe', 'Day pupil') }, { value: '2', label: T(l, 'Interne', 'Boarder') }] },
  ],
  run: (v) => {
    const a = allocationBe({ revenus: v.rev, pac: v.pac, niveau: 'sec', logement: v.int === 2 ? 'interne' : 'externe' });
    if (!a.eligible) return {
      verdict: true,
      head: [T(l, 'Allocation du secondaire', 'Secondary-school allowance'), T(l, 'Revenus trop élevés', 'Income too high')],
      rows: [[T(l, 'Plafond pour votre ménage', 'Your household’s ceiling'), eur(a.plafond, l, 2)], [T(l, 'Dépassement', 'Over by'), eur(a.depasse ?? 0, l, 2)]],
    };
    return {
      verdict: true,
      head: [T(l, 'Allocation estimée', 'Estimated allowance'), eur(a.montant, l)],
      rows: [
        [T(l, 'Sous le plafond de', 'Below the ceiling of'), eur(a.plafond, l, 2)],
        [T(l, 'Montant maximum', 'Maximum'), eur(a.maximum, l, 2)],
        [T(l, 'Date limite de la demande', 'Application deadline'), date(P.be.demandeFin, l)],
        [T(l, 'Demande tardive, sous conditions', 'Late application, under conditions'), date(P.be.demandeTardive, l)],
      ],
      alert: T(l, `Estimation : montants de l’arrêté de 2022 indexés (× ${num(P.be.coef, l, 2)}). La décision de la Direction des allocations d’études fait foi.`, `Estimate: 2022 order amounts indexed (× ${num(P.be.coef, l, 2)}). The study-allowance office’s decision is final.`),
      note: T(l, 'Revenus très bas, sous le minimum imposable : une allocation spéciale, plus élevée, remplace ce calcul. L’outil ne la calcule pas.', 'Very low income, below the minimum taxable amount: a special, higher allowance replaces this calculation. The tool does not work it out.'),
      sources: T(l, 'AGCF du 10 février 2022, art. 4 à 6 ; plafonds 2026-2027 du secondaire.', 'French Community order of 10 February 2022, arts 4 to 6; 2026-2027 secondary ceilings.'),
    };
  },
});
