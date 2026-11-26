import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const ex = (H: Helpers) => {
  const B = H.P.be, v = H.P.exemple.valeurs;
  const m = H.M.minervalBe(v.revenuEur, v.enfants);
  const paliers = [0, 1, 2, 3, 4].map((i) => { const p = H.M.plafondBe(i); return [i, p, p + B.modeste, p + B.intermediaire] as const; });
  return { B, v, m, paliers };
};

export default defineGuide({
  id: 'minerval',
  group: 'be',
  order: 70,
  mini: 'minerval',
  tool: 'mini',
  miniHref: 'allocation-etudes',
  related: ['allocation-etudes', 'bourse-etudes-secondaire', 'home'],
  sources: ['beMinerval', 'beDecret', 'beSup'],
  fr: {
    slug: 'minerval',
    nav: 'Minerval 2026-2027',
    card: 'Les quatre paliers du minerval en 2026-2027 : 0, réduit, intermédiaire ou plein, selon vos revenus.',
    title: 'Minerval 2026-2027 : paliers et montant selon vos revenus',
    description: 'Minerval 2026-2027 en Fédération Wallonie-Bruxelles : quatre paliers selon les revenus du ménage, plafonds par personne à charge, acompte et calcul en ligne.',
    h1: 'Minerval 2026-2027 : combien payer selon vos revenus',
    intro: 'Revenus 2024 du ménage et personnes à charge : l’outil trouve votre palier de minerval 2026-2027 et la marge avant le palier suivant.',
    resume: (H) => {
      const { B, paliers } = ex(H);
      return `Le minerval, les frais d’inscription dans l’enseignement supérieur de la Fédération Wallonie-Bruxelles, change à la rentrée 2026. Le décret-programme du 5 juin 2026 l’harmonise en quatre paliers pour les hautes écoles, les écoles supérieures des arts et les universités : ${H.eur(B.minerval.boursier)} pour un étudiant qui obtient l’allocation d’études, ${H.eur(B.minerval.modeste)} pour un étudiant de condition modeste, ${H.eur(B.minerval.intermediaire)} pour un étudiant de condition intermédiaire et ${H.eur(B.minerval.plein)} sans condition particulière. Les paliers se lisent avec les mêmes revenus et les mêmes personnes à charge que l’allocation d’études : la condition modeste va jusqu’au plafond de l’allocation plus ${H.eur(B.modeste)}, la condition intermédiaire jusqu’au plafond plus ${H.eur(B.intermediaire)}. Sans personne à charge, cela donne ${H.eur(paliers[0][1], 2)}, ${H.eur(paliers[0][2], 2)} et ${H.eur(paliers[0][3], 2)}. Le minerval réduit n’est pas automatique : il faut introduire une demande d’allocation d’études. Les montants seront indexés à partir de 2027-2028.`;
    },
    body: (H) => {
      const { B, v, m, paliers } = ex(H);
      return `<h2>Les paliers du minerval selon les personnes à charge</h2>
${H.table(['Personnes à charge', `Minerval ${H.eur(B.minerval.boursier)} jusqu’à`, `${H.eur(B.minerval.modeste)} jusqu’à`, `${H.eur(B.minerval.intermediaire)} jusqu’à`], paliers.map(([i, a, b, c]) => [H.num(i), H.eur(a, 2), H.eur(b, 2), H.eur(c, 2)]), `Au-delà : ${H.eur(B.minerval.plein)}. Revenus ${B.revenusAnnee} du ménage.`, ['l', 'r', 'r', 'r'])}
<p>Le premier palier suppose l’allocation d’études accordée, donc aussi les autres conditions : études, nationalité, patrimoine immobilier (${H.src('beSup', 'conditions du supérieur')}). Les seuils modeste et intermédiaire, eux, ajoutent ${H.eur(B.modeste)} et ${H.eur(B.intermediaire)} au plafond de l’allocation pour l’année 2026-2027 (${H.src('beDecret', 'décret-programme du 5 juin 2026')}).</p>
<h2>L’exemple de Léa</h2>
<p>Avec ${H.eur(v.revenuEur)} et ${H.num(v.enfants)} personnes à charge, la famille de Léa est sous le plafond de ${H.eur(m.plafond, 2)} : minerval de ${H.eur(m.montant)} si l’allocation d’études est accordée, et l’allocation en plus. Si la demande n’était pas introduite, l’établissement réclamerait le minerval plein.</p>
<!--mini:allocation-->
<h2>En pratique : acompte, demande, paiement</h2>
<ol>
<li>Pour valider l’inscription, payez un acompte de ${H.eur(B.acompte)} à l’établissement, ou transmettez-lui l’accusé de réception de votre demande d’allocation d’études.</li>
<li>Introduisez la demande d’allocation d’études du ${H.date(B.demandeDebut)} au ${H.date(B.demandeFin)} : c’est elle qui fixe votre palier, même si vous n’avez droit qu’au minerval réduit. Les dossiers sont traités par ordre d’arrivée.</li>
<li>Après la notification, vous avez ${H.num(B.delaiPaiementJours)} jours pour payer le minerval dû à l’établissement. Si vous aviez déjà payé plus, l’établissement rembourse (${H.src('beMinerval', 'page minerval de la FWB')}).</li>
</ol>
<p>Les doubles inscriptions, l’AESS, le CAPAES et le doctorat ont des montants particuliers. Les étudiants qui ne remplissent pas les conditions d’accès de l’article 3 du décret doivent en plus une contribution de ${H.eur(B.contributionNonEligible)}, sauf exemptions (ressortissants des pays les moins avancés, diplômés du secondaire en Fédération Wallonie-Bruxelles, troisième cycle, AESS, boursiers de Wallonie-Bruxelles International).</p>`;
    },
    faqs: (H) => {
      const { B } = ex(H);
      return [
        { q: 'Combien coûte le minerval en 2026-2027 ?', a: `${H.eur(B.minerval.plein)} sans condition particulière, ${H.eur(B.minerval.intermediaire)} en condition intermédiaire, ${H.eur(B.minerval.modeste)} en condition modeste et rien pour un étudiant qui obtient l’allocation d’études. Ces montants valent pour les hautes écoles, les écoles supérieures des arts et les universités de la Fédération Wallonie-Bruxelles.` },
        { q: 'Faut-il demander le minerval réduit ?', a: `Oui. Le palier est fixé par la Direction des allocations d’études à partir d’une demande d’allocation d’études, introduite du ${H.date(B.demandeDebut)} au ${H.date(B.demandeFin)}. Sans demande, l’établissement applique le montant plein. La demande vaut même si vous savez n’avoir droit qu’au minerval réduit et pas à l’allocation.` },
        { q: 'Le palier de minerval de l’an passé est-il reconduit automatiquement ?', a: 'Non. Le palier dépend des revenus de l’année de référence et se recalcule chaque année avec une nouvelle demande. Les revenus pris en compte pour 2026-2027 sont ceux de 2024. Un ménage dont les revenus ont augmenté peut changer de palier d’une année à l’autre.' },
        { q: 'Que paie-t-on à l’inscription avant la décision ?', a: `Un acompte de ${H.eur(B.acompte)}, ou rien si vous remettez à l’établissement l’accusé de réception de votre demande d’allocation d’études. Le solde se paie dans les ${H.num(B.delaiPaiementJours)} jours qui suivent la notification de la décision. Si vous avez payé trop, l’établissement vous rembourse.` },
        { q: 'Le minerval va-t-il augmenter en 2027-2028 ?', a: 'Les montants sont indexés à partir de l’année académique 2027-2028, sur l’indice des prix de novembre. Pour les montants réduits, la hausse d’une année sur l’autre est plafonnée à 3 % ; les montants indexés sont arrondis à l’euro inférieur. Les montants 2027-2028 ne sont pas encore publiés.' },
      ];
    },
  },
  en: {
    slug: 'belgium-tuition-fee-minerval',
    nav: 'Tuition fee 2026-2027',
    card: 'The four tuition-fee bands in 2026-2027: free, reduced, intermediate or full, by income.',
    title: 'Minerval 2026-2027: Belgian tuition fee bands by income',
    description: 'Minerval, the 2026-2027 tuition fee in the Wallonia-Brussels Federation: four bands by household income, ceilings by dependants, deposit and an online check.',
    h1: 'Minerval 2026-2027: what you pay depending on income',
    intro: '2024 household income and dependants: the tool finds your 2026-2027 minerval (tuition-fee) band and how much room you have before the next one.',
    resume: (H) => {
      const { B, paliers } = ex(H);
      return `The minerval, the higher-education tuition fee in Belgium’s Wallonia-Brussels Federation (FWB), changes in autumn 2026. The programme decree of 5 June 2026 harmonises it in four bands for colleges (hautes écoles), arts schools and universities: ${H.eur(B.minerval.boursier)} for a student granted the study allowance, ${H.eur(B.minerval.modeste)} for modest means, ${H.eur(B.minerval.intermediaire)} for intermediate means and ${H.eur(B.minerval.plein)} otherwise. The bands use the same income and dependants as the study allowance: modest means run up to the allowance ceiling plus ${H.eur(B.modeste)}, intermediate means up to the ceiling plus ${H.eur(B.intermediaire)}. With no dependants that gives ${H.eur(paliers[0][1], 2)}, ${H.eur(paliers[0][2], 2)} and ${H.eur(paliers[0][3], 2)}. The reduced fee is not automatic: you must apply for the study allowance, from ${H.date(B.demandeDebut)} to ${H.date(B.demandeFin)}, even if you only expect a lower fee. Amounts will be indexed from 2027-2028.`;
    },
    body: (H) => {
      const { B, v, m, paliers } = ex(H);
      return `<h2>Minerval bands by number of dependants</h2>
${H.table(['Dependants', `${H.eur(B.minerval.boursier)} fee up to`, `${H.eur(B.minerval.modeste)} up to`, `${H.eur(B.minerval.intermediaire)} up to`], paliers.map(([i, a, b, c]) => [H.num(i), H.eur(a, 2), H.eur(b, 2), H.eur(c, 2)]), `Above: ${H.eur(B.minerval.plein)}. Household income ${B.revenusAnnee}.`, ['l', 'r', 'r', 'r'])}
<p>The first band assumes the study allowance is granted, so the other conditions too: studies, nationality, property (${H.src('beSup', 'higher-education conditions')}). The modest and intermediate thresholds add ${H.eur(B.modeste)} and ${H.eur(B.intermediaire)} to the allowance ceiling for 2026-2027 (${H.src('beDecret', 'programme decree of 5 June 2026')}).</p>
<h2>Léa’s example</h2>
<p>With ${H.eur(v.revenuEur)} and ${H.num(v.enfants)} dependants, Léa’s family is below the ${H.eur(m.plafond, 2)} ceiling: a fee of ${H.eur(m.montant)} if the study allowance is granted, and the allowance on top. Without an application, the institution would charge the full fee.</p>
<!--mini:allocation-->
<h2>In practice: deposit, application, payment</h2>
<ol>
<li>To confirm enrolment, pay a ${H.eur(B.acompte)} deposit to the institution, or give it the acknowledgement of your study-allowance application.</li>
<li>Apply for the study allowance from ${H.date(B.demandeDebut)} to ${H.date(B.demandeFin)}: that application sets your band, even if you only qualify for a reduced fee. Files are handled in order of arrival.</li>
<li>After the decision you have ${H.num(B.delaiPaiementJours)} days to pay the fee due. If you paid more already, the institution refunds you (${H.src('beMinerval', 'FWB tuition-fee page')}).</li>
</ol>
<p>Double enrolments, the AESS and CAPAES teaching qualifications and doctorates have their own amounts. Students who do not meet the access conditions of article 3 of the decree also owe a contribution of ${H.eur(B.contributionNonEligible)}, with exemptions (nationals of least developed countries, holders of an FWB secondary diploma, third cycle, AESS, Wallonia-Brussels International scholars).</p>`;
    },
    faqs: (H) => {
      const { B } = ex(H);
      return [
        { q: 'How much is the minerval in 2026-2027?', a: `${H.eur(B.minerval.plein)} with no special condition, ${H.eur(B.minerval.intermediaire)} for intermediate means, ${H.eur(B.minerval.modeste)} for modest means and nothing for a student granted the study allowance. These amounts apply to colleges, arts schools and universities of the Wallonia-Brussels Federation. The band depends on household income compared with the study-allowance ceiling for your number of dependants.` },
        { q: 'Do I have to apply for the reduced fee?', a: `Yes. The band is set by the study-allowance office from a study-allowance application, made from ${H.date(B.demandeDebut)} to ${H.date(B.demandeFin)}. Without one, the institution charges the full amount. Apply even if you expect only a reduced fee and no allowance.` },
        { q: 'Does last year’s grant holder automatically get the lowest fee?', a: 'No. The band depends on the reference-year income and is worked out again each year with a new application. The income counted for 2026-2027 is 2024 income. A household whose income has risen can move band from one year to the next.' },
        { q: 'What do you pay at enrolment before the decision?', a: `A ${H.eur(B.acompte)} deposit, or nothing if you give the institution the acknowledgement of your study-allowance application. The balance is due within ${H.num(B.delaiPaiementJours)} days of the decision. If you paid too much, the institution refunds you; if the decision puts you in a higher band, you pay the difference.` },
        { q: 'Will the minerval go up in 2027-2028?', a: 'The amounts are indexed from the 2027-2028 academic year on the November price index. For the reduced amounts the year-on-year rise is capped at 3%; indexed amounts are rounded down to the euro. The 2027-2028 amounts are not published yet.' },
      ];
    },
  },
});
