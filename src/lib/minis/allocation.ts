import { allocationBe, pacRetenues, minervalBe, P, type Logement } from '../engine';
import { T, eur, num, EX, ouiNon, date, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Allocation d'études FWB (supérieur) : sous le plafond ? estimation du montant (coefficient K). */
const LOG: Logement[] = ['kotAF', 'kot', 'externeAF', 'externe'];
export default (l: L): MiniSpec => ({
  title: T(l, 'Ai-je droit à l’allocation d’études, et combien ?', 'Do I qualify for the study allowance, and how much?'),
  cta: T(l, 'Voir mon minerval', 'See my tuition fee'),
  exemple: (v) => T(l, `Exemple pour Léa : revenus ${P.be.revenusAnnee} du ménage de ${eur(v.rev, l)}, ${num(v.pac, l)} personnes à charge, en kot`, `Example for Léa: household income ${P.be.revenusAnnee} of ${eur(v.rev, l)}, ${num(v.pac, l)} dependants, renting a student room`),
  inputs: [
    { id: 'rev', label: T(l, `Revenus ${P.be.revenusAnnee} de tout le ménage (avertissement-extrait de rôle ${P.be.avertissementAnnee})`, `${P.be.revenusAnnee} income of the whole household (${P.be.avertissementAnnee} tax assessment)`), help: T(l, 'Revenus imposables globalement et distinctement, plus allocations et revenus de remplacement. Pas vos revenus ni ceux de vos frères et sœurs.', 'Income taxed jointly and separately, plus benefits and replacement income. Not yours nor your siblings’.'), def: EX.revenuEur, unit: '€', max: 1000000 },
    { id: 'pac', label: T(l, 'Personnes à charge sur l’avertissement-extrait de rôle (vous compris)', 'Dependants on the tax assessment (including you)'), def: EX.enfants, max: 15 },
    { id: 'etu', label: T(l, 'Autres étudiants du supérieur dans le ménage', 'Other higher-education students in the household'), def: 0, max: 10 },
    { id: 'log', label: T(l, 'Logement pendant l’année', 'Where you live during the year'), def: 1, choisir: T(l, 'Votre logement ?', 'Your housing?'), options: [
      { value: '1', label: T(l, 'Kot, allocations familiales versées', 'Student room, family allowance paid') }, { value: '2', label: T(l, 'Kot, sans allocations familiales', 'Student room, no family allowance') },
      { value: '3', label: T(l, 'Chez mes parents, allocations familiales versées', 'At home, family allowance paid') }, { value: '4', label: T(l, 'Chez mes parents, sans allocations familiales', 'At home, no family allowance') }] },
    { id: 'km', label: T(l, 'Distance domicile – établissement (si vous habitez chez vos parents)', 'Home-to-school distance (if you live at home)'), def: 0, unit: 'km', max: 500, avance: true, showIf: (v) => v.log >= 3 },
    { id: 'abo', label: T(l, 'Abonnement de transport public belge', 'Belgian public transport season ticket'), def: 1, options: ouiNon(l), choisir: T(l, 'Abonnement ?', 'Season ticket?'), avance: true, showIf: (v) => v.log >= 3 && v.km > P.be.distanceKm },
  ],
  run: (v) => {
    const pac = pacRetenues(v.pac, v.etu);
    const a = allocationBe({ revenus: v.rev, pac, niveau: 'sup', logement: LOG[Math.max(0, Math.min(3, v.log - 1))], km: v.km, abonnement: v.abo === 2 });
    const mv = minervalBe(v.rev, pac);
    if (!a.eligible) return {
      verdict: true,
      head: [T(l, 'Allocation d’études', 'Study allowance'), T(l, 'Revenus trop élevés', 'Income too high')],
      rows: [[T(l, 'Plafond pour vous', 'Your ceiling'), eur(a.plafond, l, 2)], [T(l, 'Dépassement', 'Over by'), eur(a.depasse ?? 0, l, 2)], [T(l, 'Minerval 2026-2027', '2026-2027 tuition fee'), eur(mv.montant, l)]],
    };
    return {
      verdict: true,
      head: [T(l, 'Allocation estimée', 'Estimated allowance'), eur(a.montant, l)],
      rows: [
        [T(l, 'Sous le plafond de', 'Below the ceiling of'), eur(a.plafond, l, 2)],
        [T(l, 'Minerval', 'Tuition fee'), eur(mv.montant, l)],
        [T(l, 'Date limite de la demande', 'Application deadline'), date(P.be.demandeFin, l)],
        [T(l, 'Demande tardive, sous conditions', 'Late application, under conditions'), date(P.be.demandeTardive, l)],
      ],
      details: [[T(l, 'Montant maximum pour votre logement', 'Maximum for your housing'), eur(a.maximum, l, 2)], [T(l, 'Part du maximum versée (coefficient K)', 'Share of the maximum paid (K factor)'), num(a.k, l, 2)], [T(l, 'Complément de distance', 'Distance supplement'), eur(a.complement, l)]],
      alert: T(l, `Estimation : montants de l’arrêté de 2022 indexés (× ${num(P.be.coef, l, 2)}, rapport observé sur les plafonds 2026-2027). La décision de la Direction des allocations d’études fait foi.`, `Estimate: 2022 order amounts indexed (× ${num(P.be.coef, l, 2)}, the ratio seen in the 2026-2027 ceilings). The study-allowance office’s decision is final.`),
      note: T(l, 'Revenus très bas, sous le minimum imposable : une allocation spéciale, plus élevée, remplace ce calcul. L’outil ne la calcule pas.', 'Very low income, below the minimum taxable amount: a special, higher allowance replaces this calculation. The tool does not work it out.'),
      sources: T(l, 'AGCF du 10 février 2022, art. 4 à 9, 14 et 15 ; plafonds 2026-2027 de la FWB.', 'French Community order of 10 February 2022, arts 4 to 9, 14 and 15; FWB 2026-2027 ceilings.'),
    };
  },
});
