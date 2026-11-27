import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const ex = (H: Helpers) => {
  const B = H.P.be, v = H.P.exemple.valeurs;
  const kot = H.M.allocationBe({ revenus: v.revenuEur, pac: v.enfants, niveau: 'sup', logement: 'kotAF' });
  const ext = H.M.allocationBe({ revenus: v.revenuEur, pac: v.enfants, niveau: 'sup', logement: 'externeAF', km: v.distance, abonnement: true });
  const maxi = (k: 'externeAF' | 'externe' | 'kotAF' | 'kot') => H.M.r2(B.baseMaxSup[k] * B.coef);
  return { B, v, kot, ext, maxi };
};

export default defineGuide({
  id: 'allocation-etudes',
  group: 'be',
  order: 60,
  mini: 'allocation',
  tool: 'mini',
  miniHref: 'minerval',
  related: ['minerval', 'bourse-etudes-secondaire', 'home'],
  sources: ['beSup', 'beMontant', 'beAgcf', 'beAccueil'],
  fr: {
    slug: 'allocation-etudes',
    nav: 'Allocation d’études (supérieur)',
    card: 'Bourse d’études belge du supérieur : plafond 2026-2027 selon les personnes à charge et montant estimé.',
    title: 'Allocation d’études 2026-2027 : plafonds et montant estimé',
    description: 'Allocation d’études 2026-2027 en Fédération Wallonie-Bruxelles : plafond de revenus par personne à charge, montant estimé en kot ou chez les parents, délai.',
    h1: 'Allocation d’études 2026-2027 : ai-je droit à la bourse, et combien ?',
    intro: 'Revenus 2024 du ménage, personnes à charge, kot ou domicile : l’outil vérifie le plafond 2026-2027 de la Fédération Wallonie-Bruxelles et estime l’allocation.',
    resume: (H) => {
      const { B, v, kot } = ex(H);
      return `L’allocation d’études, la bourse d’études de la Fédération Wallonie-Bruxelles, aide les étudiants du supérieur dont le ménage a des revenus modestes. Pour l’année académique 2026-2027, la Direction des allocations d’études regarde les revenus ${B.revenusAnnee} de toutes les personnes de la composition de ménage, lus sur l’avertissement-extrait de rôle ${B.avertissementAnnee}, sauf ceux de l’étudiant et de ses frères et sœurs. Ces revenus ne doivent pas dépasser un plafond qui dépend du nombre de personnes à charge : ${H.eur(B.supPlafonds[0], 2)} sans personne à charge, ${H.eur(B.supPlafonds[2], 2)} avec deux, et ${H.eur(B.supPar, 2)} de plus par personne au-delà de cinq. Chaque autre étudiant du supérieur dans le ménage compte comme une personne à charge de plus. L’allocation varie de ${H.eur(B.montantMin)} à ${H.eur(B.montantMax)}, payée en une fois. Elle rend aussi le minerval gratuit. <!--ex-->Pour la famille de Léa, ${H.eur(v.revenuEur)} et ${H.num(v.enfants)} personnes à charge, l’estimation en kot est de ${H.eur(kot.montant)}.<!--/ex--> La demande se fait du ${H.date(B.demandeDebut)} au ${H.date(B.demandeFin)}. La période normale est close : une demande tardive reste possible jusqu’au ${H.date(B.demandeTardive)}, sous conditions.`;
    },
    body: (H) => {
      const { B, v, kot, ext, maxi } = ex(H);
      const pl = (i: number) => H.M.plafondBe(i);
      return `<h2>Plafonds 2026-2027 du supérieur</h2>
${H.table(['Personnes à charge', 'Revenus maximum'], [0, 1, 2, 3, 4, 5, 6].map((i) => [H.num(i), H.eur(pl(i), 2)]), `Revenus ${B.revenusAnnee}, avertissement-extrait de rôle ${B.avertissementAnnee}`, ['l', 'r'])}
<p>Les personnes à charge sont celles de l’avertissement-extrait de rôle (codes ${B.codesPac.slice(0, -1).join(', ')} et ${B.codesPac.at(-1)}), majorées d’une unité par autre étudiant du supérieur de plein exercice dans le ménage. Un patrimoine immobilier autre que l’habitation, dont le revenu cadastral indexé et les loyers bruts dépassent ${H.eur(B.patrimoine, 2)}, ferme la porte à l’allocation (${H.src('beSup', 'conditions du supérieur')}).</p>
<h2>Comment le montant est calculé</h2>
<p>L’${H.src('beAgcf', 'arrêté du 10 février 2022')} fixe un montant maximum selon le logement : externe ou interne (kot loué au moins trois mois, pas par un parent), avec ou sans allocations familiales. Entre un plancher de revenus et le plafond, le maximum est multiplié par un coefficient K égal au plancher divisé par les revenus, arrondi à deux décimales. Un externe qui habite à plus de ${H.num(B.distanceKm)} km de son établissement reçoit un complément, majoré s’il a un abonnement de transport public belge.</p>
${H.table(['Logement', 'Maximum estimé 2026-2027'], [
  ['Externe, allocations familiales versées', H.eur(maxi('externeAF'), 2)],
  ['Externe, sans allocations familiales', H.eur(maxi('externe'), 2)],
  ['Kot, allocations familiales versées', H.eur(maxi('kotAF'), 2)],
  ['Kot, sans allocations familiales', H.eur(maxi('kot'), 2)],
], `Montants de l’arrêté × ${H.num(B.coef, 2)}`, ['l', 'r'])}
<p>Ces montants sont une estimation. L’arrêté donne des montants de base indexés chaque année sur l’indice santé (article 14), mais l’administration ne publie pas les montants indexés. Le coefficient de ${H.num(B.coef, 2)} est celui que l’on retrouve exactement entre les plafonds de l’arrêté et ceux publiés pour 2026-2027, et entre les deux seuils de patrimoine. La fourchette officielle reste de ${H.eur(B.montantMin)} à ${H.eur(B.montantMax)}.</p>
<h2>L’exemple de Léa</h2>
<p>${H.eur(v.revenuEur)} de revenus, ${H.num(v.enfants)} personnes à charge : plafond de ${H.eur(kot.plafond, 2)}, Léa est en dessous. Coefficient K de ${H.num(kot.k, 2)}. En kot avec allocations familiales, environ ${H.eur(kot.montant)} ; si elle restait chez ses parents avec un abonnement, environ ${H.eur(ext.montant)}, complément de distance compris.</p>
<!--mini:minerval-->
<h2>Délais et allocation forfaitaire</h2>
<p>La demande se fait en ligne du ${H.date(B.demandeDebut)} au ${H.date(B.demandeFin)} ; une demande tardive reste possible jusqu’au ${H.date(B.demandeTardive)} dans certains cas (${H.src('beAccueil', 'site de la Direction des allocations d’études')}). Après une séparation, un décès, une perte d’emploi, une maladie ou une naissance, une allocation forfaitaire calculée sur la situation récente peut être accordée, sauf si les revenus dépassent une fois et demie les plafonds (${H.src('beMontant', 'page montant')}).</p>`;
    },
    faqs: (H) => {
      const { B } = ex(H);
      return [
        { q: 'Quels revenus compte la Fédération Wallonie-Bruxelles pour l’allocation d’études ?', a: `Les revenus ${B.revenusAnnee} de toutes les personnes de la composition de ménage, sur l’avertissement-extrait de rôle ${B.avertissementAnnee} : revenus imposables globalement et distinctement, allocations et revenus de remplacement, revenus d’une organisation internationale ou non imposés en Belgique. Ne comptent pas les revenus de l’étudiant, sauf avertissement commun, ni ceux des frères et sœurs.` },
        { q: 'Combien de personnes à charge déclarer pour l’allocation d’études ?', a: 'Celles qui figurent sur l’avertissement-extrait de rôle des parents, vous compris. Le nombre est augmenté d’une unité pour chaque autre membre du ménage inscrit dans le supérieur de plein exercice. Un frère à l’université fait donc monter le plafond comme une personne à charge de plus, en plus de compter déjà comme enfant à charge.' },
        { q: 'Quand reçoit-on l’argent de l’allocation d’études ?', a: `En une fois, sur le compte indiqué dans la demande, après l’analyse du dossier par la Direction des allocations d’études. La demande s’introduit du ${H.date(B.demandeDebut)} au ${H.date(B.demandeFin)}. Le délai de traitement dépend du nombre de dossiers ; les documents belges sont récupérés directement auprès des administrations.` },
        { q: 'L’allocation d’études est-elle compatible avec un job étudiant ?', a: 'Oui. Les revenus de l’étudiant ne sont pas comptés dans les ressources du ménage, sauf s’il partage un avertissement-extrait de rôle avec un autre membre du ménage. Un job étudiant ne réduit donc pas l’allocation. Ce qui compte, ce sont les revenus des parents et des autres adultes de la composition de ménage.' },
        { q: 'Pourquoi le montant affiché est-il une estimation ?', a: `Parce que l’arrêté du 10 février 2022 donne des montants de base de 2016, indexés chaque année, et que les montants indexés ne sont pas publiés. Nous appliquons le coefficient de ${H.num(B.coef, 2)}, vérifié sur les plafonds officiels 2026-2027. Les arrondis et les situations particulières, comme l’allocation spéciale des très bas revenus, peuvent faire varier le montant réel.` },
      ];
    },
  },
  en: {
    slug: 'belgium-study-allowance',
    nav: 'Study allowance (higher ed.)',
    card: 'Belgian higher-education study grant: the 2026-2027 ceiling by dependants and an estimated amount.',
    title: 'Study allowance 2026-2027 in Belgium: ceilings and amount',
    description: 'Wallonia-Brussels Federation study allowance for 2026-2027: income ceiling by number of dependants, estimated amount in a student room or at home, and deadline.',
    h1: 'Study allowance 2026-2027: do I qualify, and how much?',
    intro: '2024 household income, dependants, student room or home: the tool checks the Wallonia-Brussels Federation’s 2026-2027 ceiling and estimates the allowance.',
    resume: (H) => {
      const { B, v, kot } = ex(H);
      return `The study allowance (allocation d’études) is the student grant of Belgium’s Wallonia-Brussels Federation (FWB), the French-speaking community. It helps higher-education students whose household has a modest income. For the 2026-2027 academic year the study-allowance office looks at the ${B.revenusAnnee} income of everyone in the household composition, read from the ${B.avertissementAnnee} tax assessment (avertissement-extrait de rôle), leaving out the student’s and siblings’ income. That income must not exceed a ceiling that depends on the number of dependants: ${H.eur(B.supPlafonds[0], 2)} with none, ${H.eur(B.supPlafonds[2], 2)} with two, and ${H.eur(B.supPar, 2)} more per person beyond five. Each other higher-education student in the household counts as one more dependant. The allowance ranges from ${H.eur(B.montantMin)} to ${H.eur(B.montantMax)}, paid in one go. It also makes the tuition fee free. <!--ex-->For Léa’s family, ${H.eur(v.revenuEur)} and ${H.num(v.enfants)} dependants, the estimate in a student room is ${H.eur(kot.montant)}.<!--/ex--> Applications run from ${H.date(B.demandeDebut)} to ${H.date(B.demandeFin)}. The normal period has closed: a late application is still possible until ${H.date(B.demandeTardive)}, under conditions.`;
    },
    body: (H) => {
      const { B, v, kot, ext, maxi } = ex(H);
      const pl = (i: number) => H.M.plafondBe(i);
      return `<h2>2026-2027 higher-education ceilings</h2>
${H.table(['Dependants', 'Maximum income'], [0, 1, 2, 3, 4, 5, 6].map((i) => [H.num(i), H.eur(pl(i), 2)]), `${B.revenusAnnee} income, ${B.avertissementAnnee} tax assessment`, ['l', 'r'])}
<p>Dependants are those on the tax assessment (codes ${B.codesPac.slice(0, -1).join(', ')} and ${B.codesPac.at(-1)}), plus one for each other full-time higher-education student in the household. Property other than the family home whose indexed cadastral income and gross rents exceed ${H.eur(B.patrimoine, 2)} rules the allowance out (${H.src('beSup', 'higher-education conditions')}).</p>
<h2>How the amount is worked out</h2>
<p>The ${H.src('beAgcf', 'order of 10 February 2022')} sets a maximum by housing: living at home or in a rented room (kot, rented for at least three months, not from a parent), with or without family allowance. Between an income floor and the ceiling the maximum is multiplied by a K factor equal to the floor divided by income, rounded to two decimals. A student living at home more than ${H.num(B.distanceKm)} km from their institution gets a supplement, raised with a Belgian public transport season ticket.</p>
${H.table(['Housing', 'Estimated 2026-2027 maximum'], [
  ['At home, family allowance paid', H.eur(maxi('externeAF'), 2)],
  ['At home, no family allowance', H.eur(maxi('externe'), 2)],
  ['Student room, family allowance paid', H.eur(maxi('kotAF'), 2)],
  ['Student room, no family allowance', H.eur(maxi('kot'), 2)],
], `Order amounts × ${H.num(B.coef, 2)}`, ['l', 'r'])}
<p>These amounts are an estimate. The order gives base amounts indexed every year to the health index (article 14), but the office does not publish the indexed amounts. The ${H.num(B.coef, 2)} factor is the exact ratio between the order’s ceilings and those published for 2026-2027, and between the two property thresholds. The official range remains ${H.eur(B.montantMin)} to ${H.eur(B.montantMax)}.</p>
<h2>Léa’s example</h2>
<p>${H.eur(v.revenuEur)} of income, ${H.num(v.enfants)} dependants: ceiling of ${H.eur(kot.plafond, 2)}, Léa is below it. K factor of ${H.num(kot.k, 2)}. In a student room with family allowance, about ${H.eur(kot.montant)}; living at home with a season ticket, about ${H.eur(ext.montant)}, distance supplement included.</p>
<!--mini:minerval-->
<h2>Deadlines and the flat-rate allowance</h2>
<p>Apply online from ${H.date(B.demandeDebut)} to ${H.date(B.demandeFin)}; a late application remains possible until ${H.date(B.demandeTardive)} in some cases (${H.src('beAccueil', 'study-allowance office website')}). After a separation, a death, a job loss, an illness or a birth, a flat-rate allowance based on the recent situation can be granted, unless income exceeds one and a half times the ceilings (${H.src('beMontant', 'amount page')}).</p>`;
    },
    faqs: (H) => {
      const { B } = ex(H);
      return [
        { q: 'Which income does the Wallonia-Brussels Federation count for the study allowance?', a: `The ${B.revenusAnnee} income of everyone in the household composition, from the ${B.avertissementAnnee} tax assessment: income taxed jointly and separately, benefits and replacement income, income from an international organisation or not taxed in Belgium. The student’s own income does not count, unless on a joint assessment, nor do the siblings’.` },
        { q: 'How many dependants should I count for the study allowance?', a: 'Those on your parents’ tax assessment, including you. The number goes up by one for each other household member enrolled full-time in higher education. A brother at university therefore raises the ceiling like one more dependant, on top of already counting as a dependent child.' },
        { q: 'When is the study allowance paid?', a: `In one go, to the account given in the application, once the study-allowance office has reviewed the file. Applications run from ${H.date(B.demandeDebut)} to ${H.date(B.demandeFin)}. Processing time depends on the number of files; Belgian documents are fetched directly from the administrations.` },
        { q: 'Can I have a student job and the study allowance?', a: 'Yes. The student’s income is not counted in the household’s resources, unless shared on a tax assessment with another household member. A student job therefore does not cut the allowance. What counts is the income of your parents and the other adults in the household composition.' },
        { q: 'Why is the amount shown an estimate?', a: `Because the order of 10 February 2022 gives 2016 base amounts, indexed every year, and the indexed amounts are not published. We apply the ${H.num(B.coef, 2)} factor, checked against the official 2026-2027 ceilings. Rounding and special cases, such as the special allowance for very low incomes, can make the real amount differ.` },
      ];
    },
  },
});
