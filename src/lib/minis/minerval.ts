import { minervalBe, pacRetenues, P } from '../engine';
import { T, eur, num, EX, ensuiteMinerval, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Minerval 2026-2027 (décret-programme du 5 juin 2026) : 0, 374, 835 ou 1 194 €. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Combien de minerval vais-je payer ?', 'How much tuition fee will I pay?'),
  cta: T(l, 'Estimer mon allocation d’études', 'Estimate my study allowance'),
  exemple: (v) => T(l, `Exemple pour Léa : ${eur(v.rev, l)} de revenus ${P.be.revenusAnnee}, ${num(v.pac, l)} personnes à charge`, `Example for Léa: ${eur(v.rev, l)} income ${P.be.revenusAnnee}, ${num(v.pac, l)} dependants`),
  inputs: [
    { id: 'rev', label: T(l, `Revenus ${P.be.revenusAnnee} de tout le ménage`, `${P.be.revenusAnnee} income of the whole household`), help: T(l, `Revenus imposables globalement et distinctement de l’avertissement-extrait de rôle ${P.be.avertissementAnnee}, plus allocations et revenus de remplacement ; sans ceux de l’étudiant et de ses frères et sœurs.`, `Income taxed jointly and separately on the ${P.be.avertissementAnnee} tax assessment, plus benefits and replacement income; not the student’s nor their siblings’.`), def: EX.revenuEur, unit: '€', max: 1000000 },
    { id: 'pac', label: T(l, 'Personnes à charge (l’étudiant compris)', 'Dependants (the student included)'), def: EX.enfants, max: 15 },
    { id: 'etu', label: T(l, 'Autres étudiants du supérieur dans le ménage', 'Other higher-education students in the household'), def: 0, max: 10 },
  ],
  ensuite: ensuiteMinerval(l, 'modeste'),
  run: (v) => {
    const pac = pacRetenues(v.pac, v.etu), m = minervalBe(v.rev, pac);
    const nom = { boursier: T(l, 'boursier', 'grant holder'), modeste: T(l, 'condition modeste', 'modest means'), intermediaire: T(l, 'condition intermédiaire', 'intermediate means'), plein: T(l, 'sans réduction', 'no reduction') }[m.palier];
    return {
      reponse: m.palier === 'plein' ? T(l, `Minerval plein : ${eur(m.montant, l)}`, `Full fee: ${eur(m.montant, l)}`) : T(l, `Minerval réduit : ${eur(m.montant, l)}, sur demande`, `Reduced fee: ${eur(m.montant, l)}, on application`),
      head: [T(l, 'Tarif', 'Rate'), nom],
      rows: [],
      details: m.palier !== 'plein' ? [[T(l, 'Revenus maximum pour ce tarif', 'Highest income for this rate'), eur(m.plafond, l, 2)], [T(l, 'Marge', 'Room'), eur(m.plafond - v.rev, l, 2)]] : undefined,
      note: m.palier === 'boursier' ? T(l, 'Minerval nul seulement si l’allocation d’études est accordée.', 'Zero fee only once the study allowance is granted.') : undefined,
      sources: T(l, 'Décret-programme du 5 juin 2026, art. 116, 119 et 123 (minerval 2026-2027).', 'Programme decree of 5 June 2026, arts 116, 119 and 123 (2026-2027 tuition fees).'),
      ensuite: ensuiteMinerval(l, m.palier),
    };
  },
});
