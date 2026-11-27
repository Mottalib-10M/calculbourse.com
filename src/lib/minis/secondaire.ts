import { allocationBe, P } from '../engine';
import { T, eur, num, EX, ensuiteBe, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Allocation d'études du secondaire (FWB) : sous le plafond ? estimation pour un externe ou un interne. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Mon enfant au secondaire a-t-il droit à une bourse ?', 'Does my child at secondary school qualify?'),
  cta: T(l, 'Voir l’allocation du supérieur', 'See the higher-education allowance'),
  exemple: (v) => T(l, `Exemple pour la famille de Léa : ${eur(v.rev, l)} de revenus ${P.be.revenusAnnee}, ${num(v.pac, l)} personnes à charge, externe`, `Example for Léa’s family: ${eur(v.rev, l)} income ${P.be.revenusAnnee}, ${num(v.pac, l)} dependants, day pupil`),
  inputs: [
    { id: 'rev', label: T(l, `Revenus ${P.be.revenusAnnee} de tout le ménage`, `${P.be.revenusAnnee} income of the whole household`), help: T(l, `Revenus imposables globalement et distinctement de l’avertissement-extrait de rôle ${P.be.avertissementAnnee}, plus allocations et revenus de remplacement.`, `Income taxed jointly and separately on the ${P.be.avertissementAnnee} tax assessment, plus benefits and replacement income.`), def: EX.revenuEur, unit: '€', max: 1000000 },
    { id: 'pac', label: T(l, 'Personnes à charge sur l’avertissement-extrait de rôle', 'Dependants on the tax assessment'), def: EX.enfants, max: 15 },
    { id: 'int', label: T(l, 'L’élève est', 'The pupil is'), def: 1, choisir: T(l, 'Externe ou interne ?', 'Day pupil or boarder?'), options: [{ value: '1', label: T(l, 'Externe', 'Day pupil') }, { value: '2', label: T(l, 'Interne', 'Boarder') }] },
  ],
  ensuite: ensuiteBe(l),
  memeEnsuite: 'Externe ou interne change le montant, pas la démarche : la demande d’allocation d’études, faite par le représentant légal ; le cas « pas d’allocation » a sa propre étape.',
  run: (v) => {
    const a = allocationBe({ revenus: v.rev, pac: v.pac, niveau: 'sec', logement: v.int === 2 ? 'interne' : 'externe' });
    if (!a.eligible) return {
      verdict: true,
      reponse: T(l, 'Pas d’allocation : revenus au-dessus du plafond', 'No allowance: income above the ceiling'),
      head: [T(l, 'Plafond de l’allocation d’études', 'Study-allowance ceiling'), eur(a.plafond, l, 2)],
      rows: [], details: [[T(l, 'Dépassement', 'Over by'), eur(a.depasse ?? 0, l, 2)]],
      ensuite: { texte: T(l, 'pas d’allocation du secondaire avec ces revenus : rien à demander cette année.', 'no secondary allowance at this income: nothing to apply for this year.') },
    };
    return {
      verdict: true,
      reponse: T(l, `Oui : environ ${eur(a.montant, l)} d’allocation`, `Yes: about ${eur(a.montant, l)} of allowance`),
      head: [T(l, 'Plafond de l’allocation d’études', 'Study-allowance ceiling'), eur(a.plafond, l, 2)],
      rows: [],
      details: [[T(l, 'Montant maximum', 'Maximum'), eur(a.maximum, l, 2)], [T(l, 'Montants de 2022 indexés', '2022 amounts indexed'), `× ${num(P.be.coef, l, 2)}`]],
      alert: T(l, 'Estimation : la décision de la Direction des allocations d’études fait foi.', 'Estimate: the study-allowance office’s decision is final.'),
      note: T(l, 'Revenus très bas, sous le minimum imposable : une allocation spéciale, plus élevée, remplace ce calcul. L’outil ne la calcule pas.', 'Very low income, below the minimum taxable amount: a special, higher allowance replaces this calculation. The tool does not work it out.'),
      sources: T(l, 'AGCF du 10 février 2022, art. 4 à 6 ; plafonds 2026-2027 du secondaire.', 'French Community order of 10 February 2022, arts 4 to 6; 2026-2027 secondary ceilings.'),
      ensuite: ensuiteBe(l),
    };
  },
});
