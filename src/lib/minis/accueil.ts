import { bourseFr, allocationBe, minervalBe, contributionParents, maxCanton, P, type Canton } from '../engine';
import { T, eur, cad, chf, num, date, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Accueil : dans mon pays, suis-je sous le plafond, combien au plus, avant quelle date ? */
const CANTONS: Canton[] = ['GE', 'VS', 'FR'];
export default (l: L): MiniSpec => ({
  title: T(l, 'Ai-je une chance d’avoir une bourse dans mon pays ?', 'Could I get a grant in my country?'),
  cta: T(l, 'Le calcul détaillé', 'The detailed calculation'),
  exemple: (v) => T(l, `Exemple pour Léa : foyer de ${num(v.enfants, l)} enfants à ${v.pays === 3 ? cad(v.revCad, l) : eur(v.rev, l)}`, `Example for Léa: household with ${num(v.enfants, l)} children on ${v.pays === 3 ? cad(v.revCad, l) : eur(v.rev, l)}`),
  inputs: [
    { id: 'pays', label: T(l, 'Où étudiez-vous ?', 'Where do you study?'), def: 0, choisir: T(l, 'Choisissez votre pays', 'Choose your country'), options: [
      { value: '1', label: 'France' }, { value: '2', label: T(l, 'Belgique francophone', 'French-speaking Belgium') }, { value: '3', label: T(l, 'Québec', 'Quebec') }, { value: '4', label: T(l, 'Suisse romande', 'French-speaking Switzerland') }] },
    { id: 'rev', label: T(l, `Revenus ${P.fr.revenusAnnee} du foyer de vos parents`, `Your parents’ ${P.fr.revenusAnnee} household income`), def: EX.revenuEur, unit: '€', max: 1000000, showIf: (v) => v.pays === 1 || v.pays === 2 },
    { id: 'revCad', label: T(l, `Revenu total ${P.qc.revenusAnnee} de vos parents`, `Your parents’ ${P.qc.revenusAnnee} total income`), def: EX.revenuCad, unit: '$', max: 5000000, showIf: (v) => v.pays === 3 },
    { id: 'enfants', label: T(l, 'Enfants à charge de vos parents, vous compris', 'Children your parents support, including you'), def: EX.enfants, max: 15, showIf: (v) => v.pays >= 1 && v.pays !== 4 },
    { id: 'canton', label: T(l, 'Canton', 'Canton'), def: 1, choisir: T(l, 'Votre canton ?', 'Your canton?'), options: [{ value: '1', label: 'Genève' }, { value: '2', label: 'Valais' }, { value: '3', label: 'Fribourg' }], showIf: (v) => v.pays === 4 },
  ],
  run: (v) => {
    const n = Math.max(1, v.enfants);
    if (v.pays === 1) {
      const b = bourseFr(v.rev, { km: 0, autres: n - 1 });
      return { verdict: true, head: [T(l, 'Bourse du CROUS', 'CROUS grant'), b.echelon < 0 ? T(l, 'Au-dessus du plafond', 'Above the ceiling') : T(l, `Échelon ${b.nom}, ${eur(b.annuel, l)} par an`, `Level ${b.nom}, ${eur(b.annuel, l)} a year`)],
        rows: [[T(l, 'Plafond de l’échelon 0 bis pour vous', 'Your level 0 bis ceiling'), eur(b.echelon < 0 ? b.plafond : P.fr.plafonds[b.pts][0], l)], [T(l, 'Dossier social étudiant', 'Student social file'), T(l, `du ${date(P.fr.dseDebut, l)} au ${date(P.fr.dseFin, l)}`, `${date(P.fr.dseDebut, l)} to ${date(P.fr.dseFin, l)}`)], [T(l, 'Dernière date pour demander', 'Last date to apply'), date(P.fr.derniereDemande, l)]],
        alert: T(l, `Sans les points d’éloignement : un éloignement de ${num(P.fr.distance[0][0], l)} km ou plus peut faire monter l’échelon.`, `Without distance points: living ${num(P.fr.distance[0][0], l)} km or more away can raise the level.`), go: [T(l, 'Ajouter la distance →', 'Add the distance →'), T(l, '/fr/simulateur-bourse-crous/', '/en/crous-grant-calculator/')] };
    }
    if (v.pays === 2) {
      const a = allocationBe({ revenus: v.rev, pac: n, niveau: 'sup', logement: 'kotAF' }), m = minervalBe(v.rev, n);
      return { verdict: true, head: [T(l, 'Allocation d’études', 'Study allowance'), a.eligible ? T(l, 'Sous le plafond', 'Below the ceiling') : T(l, 'Au-dessus du plafond', 'Above the ceiling')],
        rows: [[T(l, 'Plafond pour votre ménage', 'Your household’s ceiling'), eur(a.plafond, l, 2)], [T(l, 'Minerval 2026-2027', '2026-2027 tuition fee'), eur(m.montant, l)], [T(l, 'Demande avant le', 'Apply by'), date(P.be.demandeFin, l)], [T(l, 'Demande tardive, sous conditions', 'Late application, under conditions'), date(P.be.demandeTardive, l)]],
        go: [T(l, 'Estimer le montant →', 'Estimate the amount →'), T(l, '/fr/allocation-etudes/', '/en/belgium-study-allowance/')] };
    }
    if (v.pays === 3) {
      const c = contributionParents({ revenu: v.revCad, monoparental: false, autresEnfants: n - 1 });
      return { verdict: true, head: [T(l, 'Contribution attendue de vos parents', 'Expected parental contribution'), cad(c.contribution, l)],
        rows: [[T(l, 'Aucune contribution jusqu’à', 'No contribution up to'), cad(c.seuil, l)], [T(l, 'Aide maximale à l’université (hors prêt)', 'Maximum university aid (excluding loan)'), cad(P.qc.aideMax.univ, l)]],
        go: [T(l, 'Calculer prêt et bourse →', 'Work out loan and bursary →'), T(l, '/fr/pret-et-bourse/', '/en/quebec-loans-and-bursaries/')] };
    }
    if (v.pays === 4) {
      const c = CANTONS[Math.max(0, Math.min(2, v.canton - 1))], m = maxCanton(c, true, 0), m2 = maxCanton(c, false, 0);
      return { head: [T(l, 'Bourse maximale par an (tertiaire)', 'Maximum grant a year (tertiary)'), chf(m.max, l)],
        rows: [[T(l, 'Secondaire II', 'Upper secondary'), chf(m2.max, l)], [T(l, 'Par enfant à votre charge', 'Per child you support'), chf(P.ch[c].enfant, l)], [T(l, 'Pas de bourse sous', 'No grant below'), chf(m.min, l)], [T(l, 'Délai', 'Deadline'), P.ch[c].delai[l]]],
        note: T(l, 'Le montant dépend du budget familial calculé par le canton. Vaud, Neuchâtel, Jura et Berne : barèmes non repris ici.', 'The amount depends on the family budget the canton works out. Vaud, Neuchâtel, Jura and Bern: scales not covered here.') };
    }
    return { vide: true, head: ['', ''], rows: [] };
  },
});
