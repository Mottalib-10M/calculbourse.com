import { allocationBe, pacRetenues, minervalBe, P, type Logement } from '../engine';
import { T, eur, num, EX, ouiNon, ensuiteBe, ensuiteMinerval, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Allocation d'études FWB (supérieur) : sous le plafond ? estimation du montant (coefficient K). */
const LOG: Logement[] = ['kotAF', 'kot', 'externeAF', 'externe'];
export default (l: L): MiniSpec => ({
  title: T(l, 'Ai-je droit à l’allocation d’études, et combien ?', 'Do I qualify for the study allowance, and how much?'),
  cta: T(l, 'Voir mon minerval', 'See my tuition fee'),
  exemple: (v) => T(l, `Exemple pour Léa : revenus ${P.be.revenusAnnee} du ménage de ${eur(v.rev, l)}, ${num(v.pac, l)} personnes à charge, en kot`, `Example for Léa: household income ${P.be.revenusAnnee} of ${eur(v.rev, l)}, ${num(v.pac, l)} dependants, renting a student room`),
  inputs: [
    { id: 'rev', label: T(l, `Revenus ${P.be.revenusAnnee} de tout le ménage (avertissement-extrait de rôle ${P.be.avertissementAnnee})`, `${P.be.revenusAnnee} income of the whole household (${P.be.avertissementAnnee} tax assessment)`), help: T(l, 'Revenus imposables globalement et distinctement, plus allocations et revenus de remplacement. Sans les revenus de l’étudiant ni ceux de ses frères et sœurs.', 'Income taxed jointly and separately, plus benefits and replacement income. Not the student’s nor their siblings’.'), def: EX.revenuEur, unit: '€', max: 1000000 },
    { id: 'pac', label: T(l, 'Personnes à charge sur l’avertissement-extrait de rôle (l’étudiant compris)', 'Dependants on the tax assessment (the student included)'), def: EX.enfants, max: 15 },
    { id: 'etu', label: T(l, 'Autres étudiants du supérieur dans le ménage', 'Other higher-education students in the household'), def: 0, max: 10 },
    { id: 'log', label: T(l, 'Logement de l’étudiant pendant l’année', 'Where the student lives during the year'), def: 1, choisir: T(l, 'Quel logement ?', 'Which housing?'), options: [
      { value: '1', label: T(l, 'Kot, allocations familiales versées', 'Student room, family allowance paid') }, { value: '2', label: T(l, 'Kot, sans allocations familiales', 'Student room, no family allowance') },
      { value: '3', label: T(l, 'Chez ses parents, allocations familiales versées', 'At home, family allowance paid') }, { value: '4', label: T(l, 'Chez ses parents, sans allocations familiales', 'At home, no family allowance') }] },
    { id: 'km', label: T(l, 'Distance domicile – établissement (si l’étudiant vit chez ses parents)', 'Home-to-school distance (if the student lives at home)'), def: 0, unit: 'km', max: 500, avance: true, showIf: (v) => v.log >= 3 },
    { id: 'abo', label: T(l, 'Abonnement de transport public belge', 'Belgian public transport season ticket'), def: 1, options: ouiNon(l), choisir: T(l, 'Abonnement ?', 'Season ticket?'), avance: true, showIf: (v) => v.log >= 3 && v.km > P.be.distanceKm },
  ],
  ensuite: ensuiteBe(l),
  memeEnsuite: 'Le logement et la distance changent le montant, pas la démarche : la demande d’allocation d’études ; le cas « pas d’allocation » a sa propre étape (minerval).',
  run: (v) => {
    const pac = pacRetenues(v.pac, v.etu);
    const a = allocationBe({ revenus: v.rev, pac, niveau: 'sup', logement: LOG[Math.max(0, Math.min(3, v.log - 1))], km: v.km, abonnement: v.abo === 2 });
    const mv = minervalBe(v.rev, pac);
    if (!a.eligible) return {
      verdict: true,
      reponse: mv.palier !== 'plein' ? T(l, `Pas d’allocation ; minerval réduit à ${eur(mv.montant, l)} avec la demande, sinon ${eur(P.be.minerval.plein, l)}`, `No allowance; reduced fee of ${eur(mv.montant, l)} with the application, otherwise ${eur(P.be.minerval.plein, l)}`) : T(l, 'Pas d’allocation : revenus au-dessus du plafond', 'No allowance: income above the ceiling'),
      head: [T(l, 'Plafond de l’allocation d’études', 'Study-allowance ceiling'), eur(a.plafond, l, 2)],
      rows: [[T(l, `Minerval ${P.annee}`, `${P.annee} tuition fee`), eur(mv.montant, l)]],
      details: [[T(l, 'Dépassement du plafond', 'Over the ceiling by'), eur(a.depasse ?? 0, l, 2)]],
      ensuite: ensuiteMinerval(l, mv.palier),
    };
    return {
      verdict: true,
      reponse: T(l, `Oui : environ ${eur(a.montant, l)} d’allocation`, `Yes: about ${eur(a.montant, l)} of allowance`),
      head: [T(l, 'Plafond de l’allocation d’études', 'Study-allowance ceiling'), eur(a.plafond, l, 2)],
      rows: [[T(l, 'Minerval', 'Tuition fee'), eur(mv.montant, l)]],
      details: [[T(l, 'Montant maximum pour ce logement', 'Maximum for this housing'), eur(a.maximum, l, 2)], [T(l, 'Part du maximum versée', 'Share of the maximum paid'), num(a.k, l, 2)], [T(l, 'Complément de distance', 'Distance supplement'), eur(a.complement, l)], [T(l, 'Montants de 2022 indexés', '2022 amounts indexed'), `× ${num(P.be.coef, l, 2)}`]],
      alert: T(l, 'Estimation : la décision de la Direction des allocations d’études fait foi.', 'Estimate: the study-allowance office’s decision is final.'),
      note: T(l, 'Revenus très bas, sous le minimum imposable : une allocation spéciale, plus élevée, remplace ce calcul. L’outil ne la calcule pas.', 'Very low income, below the minimum taxable amount: a special, higher allowance replaces this calculation. The tool does not work it out.'),
      sources: T(l, 'AGCF du 10 février 2022, art. 4 à 9, 14 et 15 ; plafonds 2026-2027 de la FWB.', 'French Community order of 10 February 2022, arts 4 to 9, 14 and 15; FWB 2026-2027 ceilings.'),
      ensuite: ensuiteBe(l),
    };
  },
});
