import { bourseFr, allocationBe, minervalBe, contributionParents, maxCanton, P, type Canton } from '../engine';
import { T, eur, cad, chf, num, EX, ensuiteFr, ensuiteFrRefus, ensuiteBe, ensuiteMinerval, ensuiteQc, champDemande, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Accueil : dans mon pays, suis-je sous le plafond, combien au plus, avant quelle date ? */
const CANTONS: Canton[] = ['GE', 'VS', 'FR'];
export default (l: L): MiniSpec => ({
  title: T(l, 'Ai-je une chance d’avoir une bourse dans mon pays ?', 'Could I get a grant in my country?'),
  cta: T(l, 'Le calcul détaillé', 'The detailed calculation'),
  exemple: (v) => T(l, `Exemple pour Léa : foyer de ${num(v.enfants, l)} enfants à ${v.pays === 3 ? cad(v.revCad, l) : eur(v.rev, l)}`, `Example for Léa: household with ${num(v.enfants, l)} children on ${v.pays === 3 ? cad(v.revCad, l) : eur(v.rev, l)}`),
  ensuite: ensuiteFr(l),
  inputs: [
    { id: 'pays', label: T(l, 'Pays des études', 'Country of study'), def: 0, choisir: T(l, 'Choisissez le pays', 'Choose the country'), options: [
      { value: '1', label: 'France' }, { value: '2', label: T(l, 'Belgique francophone', 'French-speaking Belgium') }, { value: '3', label: T(l, 'Québec', 'Quebec') }, { value: '4', label: T(l, 'Suisse romande', 'French-speaking Switzerland') }] },
    { id: 'rev', label: T(l, `Revenus ${P.fr.revenusAnnee} des parents de l’étudiant`, `The student’s parents’ ${P.fr.revenusAnnee} income`), help: T(l, `France : ligne « revenu brut global » de l’avis d’impôt ${P.fr.avisAnnee}. Belgique : revenus imposables du ménage, plus allocations et revenus de remplacement, sur l’avertissement-extrait de rôle ${P.be.avertissementAnnee}.`, `France: “revenu brut global” line of the ${P.fr.avisAnnee} tax notice. Belgium: the household’s taxable income, plus benefits and replacement income, on the ${P.be.avertissementAnnee} tax assessment.`), def: EX.revenuEur, unit: '€', max: 1000000, showIf: (v) => v.pays === 1 || v.pays === 2 },
    { id: 'revCad', label: T(l, `Revenu total ${P.qc.revenusAnnee} des parents de l’étudiant`, `The student’s parents’ ${P.qc.revenusAnnee} total income`), help: T(l, 'Revenus totaux déclarés à l’impôt par les deux parents, additionnés ; s’ils sont séparés, seulement le parent chez qui l’étudiant vit.', 'Total income both parents declared for tax, added together; if they are separated, only the parent the student lives with.'), def: EX.revenuCad, unit: '$', max: 5000000, showIf: (v) => v.pays === 3 },
    { id: 'enfants', label: T(l, 'Enfants à charge des parents, l’étudiant compris', 'Children the parents support, the student included'), def: EX.enfants, max: 15, showIf: (v) => v.pays >= 1 && v.pays !== 4 },
    champDemande(l, (v) => v.pays === 2),
    { id: 'canton', label: T(l, 'Canton', 'Canton'), def: 1, choisir: T(l, 'Quel canton ?', 'Which canton?'), options: [{ value: '1', label: 'Genève' }, { value: '2', label: 'Valais' }, { value: '3', label: 'Fribourg' }], showIf: (v) => v.pays === 4 },
  ],
  run: (v) => {
    const n = Math.max(1, v.enfants);
    if (v.pays === 1) {
      const b = bourseFr(v.rev, { km: 0, autres: n - 1 });
      if (b.echelon < 0) return { verdict: true, reponse: T(l, 'Pas de bourse : revenus au-dessus du plafond', 'No grant: income above the ceiling'), head: [T(l, 'Plafond pour une bourse', 'Ceiling for a grant'), eur(b.plafond, l)], rows: [],
        alert: T(l, `Calcul sans la distance : à ${num(P.fr.distance[0][0], l)} km ou plus du domicile, le plafond monte.`, `Worked out without distance: ${num(P.fr.distance[0][0], l)} km or more from home raises the ceiling.`), go: [T(l, 'Ajouter la distance →', 'Add the distance →'), T(l, '/fr/simulateur-bourse-crous/', '/en/crous-grant-calculator/')], ensuite: ensuiteFrRefus(l) };
      return { verdict: true, reponse: T(l, `Oui : environ ${eur(b.annuel, l)} par an`, `Yes: about ${eur(b.annuel, l)} a year`), head: [T(l, 'Échelon de bourse', 'Grant level'), b.nom], rows: [],
        alert: T(l, `Calcul sans la distance : à ${num(P.fr.distance[0][0], l)} km ou plus du domicile, la bourse peut monter.`, `Worked out without distance: ${num(P.fr.distance[0][0], l)} km or more from home can raise the grant.`), go: [T(l, 'Ajouter la distance →', 'Add the distance →'), T(l, '/fr/simulateur-bourse-crous/', '/en/crous-grant-calculator/')], ensuite: ensuiteFr(l, b) };
    }
    if (v.pays === 2) {
      const a = allocationBe({ revenus: v.rev, pac: n, niveau: 'sup', logement: 'kotAF' }), m = minervalBe(v.rev, n);
      const reduit = m.palier !== 'plein', fait = v.demande === 2, plein = P.be.minerval.plein;
      // Sans demande d'allocation, ni allocation ni minerval réduit (décret-programme du 5.6.2026, art. 116 §3) : la réponse dit ce qui se paie.
      const sansDemande = !fait && (a.eligible || reduit);
      return { verdict: true,
        reponse: sansDemande ? T(l, `Sans demande : ${a.eligible ? 'pas d’allocation et ' : ''}minerval plein, ${eur(plein, l)}`, `Without an application: ${a.eligible ? 'no allowance and ' : ''}full fee, ${eur(plein, l)}`)
          : a.eligible ? T(l, 'Oui : revenus sous le plafond de l’allocation d’études', 'Yes: income below the study-allowance ceiling') : reduit ? T(l, `Pas d’allocation, mais un minerval réduit à ${eur(m.montant, l)}`, `No allowance, but a reduced fee of ${eur(m.montant, l)}`) : T(l, 'Pas d’allocation : revenus au-dessus du plafond', 'No allowance: income above the ceiling'),
        head: [T(l, 'Plafond de l’allocation d’études', 'Study-allowance ceiling'), eur(a.plafond, l, 2)],
        rows: [[sansDemande ? T(l, `Avec la demande : minerval ${P.annee}`, `With the application: ${P.annee} fee`) : T(l, `Minerval ${P.annee}`, `${P.annee} tuition fee`), eur(m.montant, l)]],
        go: a.eligible ? [T(l, 'Estimer le montant →', 'Estimate the amount →'), T(l, '/fr/allocation-etudes/', '/en/belgium-study-allowance/')] : undefined,
        ensuite: fait ? ensuiteMinerval(l, m.palier, true) : a.eligible ? ensuiteBe(l) : ensuiteMinerval(l, m.palier) };
    }
    if (v.pays === 3) {
      const c = contributionParents({ revenu: v.revCad, monoparental: false, autresEnfants: n - 1 });
      return { verdict: true, reponse: c.contribution > 0 ? T(l, `Les parents devraient verser ${cad(c.contribution, l)} sur l’année`, `The parents are expected to pay ${cad(c.contribution, l)} over the year`) : T(l, 'Aucune contribution attendue des parents', 'No contribution expected from the parents'),
        head: [T(l, 'Aucune contribution jusqu’à', 'No contribution up to'), cad(c.seuil, l)],
        rows: [],
        details: [[T(l, 'Aide maximale à l’université (hors prêt)', 'Maximum university aid (excluding loan)'), cad(P.qc.aideMax.univ, l)]],
        go: [T(l, 'Calculer prêt et bourse →', 'Work out loan and bursary →'), T(l, '/fr/pret-et-bourse/', '/en/quebec-loans-and-bursaries/')], ensuite: ensuiteQc(l) };
    }
    if (v.pays === 4) {
      const c = CANTONS[Math.max(0, Math.min(2, v.canton - 1))], m = maxCanton(c, true, 0), m2 = maxCanton(c, false, 0);
      const nom = { GE: 'Genève', VS: 'Valais', FR: 'Fribourg' }[c];
      return { head: [T(l, 'Bourse maximale par an (tertiaire)', 'Maximum grant a year (tertiary)'), chf(m.max, l)],
        rows: [[T(l, 'Secondaire II', 'Upper secondary'), chf(m2.max, l)], [T(l, 'Par enfant à la charge de l’étudiant', 'Per child the student supports'), chf(P.ch[c].enfant, l)]],
        details: [[T(l, 'Pas de bourse sous', 'No grant below'), chf(m.min, l)]],
        note: T(l, 'Le montant dépend du budget familial calculé par le canton. Vaud, Neuchâtel, Jura et Berne : barèmes non repris ici.', 'The amount depends on the family budget the canton works out. Vaud, Neuchâtel, Jura and Bern: scales not covered here.'),
        ensuite: { texte: T(l, `demande au canton de ${nom} : ${P.ch[c].delai.fr}.`, `apply to the canton of ${nom}: ${P.ch[c].delai.en}.`) } };
    }
    return { vide: true, head: ['', ''], rows: [] };
  },
});
