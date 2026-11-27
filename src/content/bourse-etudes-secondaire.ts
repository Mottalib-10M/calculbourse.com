import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const ex = (H: Helpers) => {
  const B = H.P.be, v = H.P.exemple.valeurs;
  const ext = H.M.allocationBe({ revenus: v.revenuEur, pac: v.enfants, niveau: 'sec', logement: 'externe' });
  const int = H.M.allocationBe({ revenus: v.revenuEur, pac: v.enfants, niveau: 'sec', logement: 'interne' });
  return { B, v, ext, int };
};

export default defineGuide({
  id: 'bourse-etudes-secondaire',
  group: 'be',
  order: 80,
  mini: 'secondaire',
  tool: 'mini',
  miniHref: 'allocation-etudes',
  related: ['allocation-etudes', 'minerval', 'home'],
  sources: ['beSec', 'beMontant', 'beAgcf', 'beAccueil'],
  fr: {
    slug: 'bourse-etudes-secondaire',
    nav: 'Bourse du secondaire',
    card: 'Allocation d’études pour un élève du secondaire : plafonds 2026-2027 et montant estimé, externe ou interne.',
    title: 'Bourse d’études secondaire 2026-2027 : plafonds et montant',
    description: 'Bourse d’études du secondaire 2026-2027 en Wallonie-Bruxelles : plafond de revenus par personne à charge, montant estimé pour un externe ou un interne, demande.',
    h1: 'Bourse d’études au secondaire : mon enfant y a-t-il droit ?',
    intro: 'Revenus 2024 du ménage, personnes à charge, externe ou interne : l’outil vérifie le plafond 2026-2027 de l’allocation d’études du secondaire et estime le montant.',
    resume: (H) => {
      const { B, v, ext } = ex(H);
      return `L’allocation d’études n’est pas réservée au supérieur. La Fédération Wallonie-Bruxelles l’accorde aussi aux élèves du secondaire de plein exercice, ordinaire ou spécialisé, général, technique ou professionnel, inscrits dans une école qu’elle organise ou subventionne. Les plafonds du secondaire sont plus bas que ceux du supérieur : ${H.eur(B.secPlafonds[0], 2)} sans personne à charge, ${H.eur(B.secPlafonds[2], 2)} avec deux, ${H.eur(B.secPar, 2)} de plus par personne au-delà de cinq, pour les revenus ${B.revenusAnnee} de toutes les personnes de la composition de ménage du représentant légal. Le montant dépend surtout du statut de l’élève : un interne, logé à l’internat, reçoit nettement plus qu’un externe. Les élèves de l’enseignement pour adultes, de l’IFAPME et des CEFA n’y ont pas droit. <!--ex-->Pour un frère de Léa externe au secondaire, avec ${H.eur(v.revenuEur)} de revenus et ${H.num(v.enfants)} personnes à charge, l’estimation est de ${H.eur(ext.montant)}.<!--/ex--> La demande se fait du ${H.date(B.demandeDebut)} au ${H.date(B.demandeFin)}. La période normale est close : une demande tardive reste possible jusqu’au ${H.date(B.demandeTardive)}, sous conditions.`;
    },
    body: (H) => {
      const { B, v, ext, int } = ex(H);
      return `<h2>Bourse d’études secondaire : plafonds 2026-2027</h2>
${H.table(['Personnes à charge', 'Revenus maximum'], [0, 1, 2, 3, 4, 5, 6].map((i) => [H.num(i), H.eur(H.M.plafondBe(i, 'sec'), 2)]), `Revenus ${B.revenusAnnee} du ménage, avertissement-extrait de rôle ${B.avertissementAnnee}`, ['l', 'r'])}
<p>Comme au supérieur, les revenus de l’élève et de ses frères et sœurs ne comptent pas, et un patrimoine immobilier dont le revenu cadastral indexé et les loyers bruts dépassent ${H.eur(B.patrimoine, 2)} exclut l’allocation (${H.src('beSec', 'conditions du secondaire')}).</p>
<h2>Externe ou interne</h2>
<p>L’${H.src('beAgcf', 'arrêté du 10 février 2022')} prévoit deux montants maximums pour le secondaire, l’un pour l’élève externe, l’autre pour l’interne. Indexés avec le coefficient de ${H.num(B.coef, 2)} relevé sur les plafonds 2026-2027, ils donnent environ ${H.eur(ext.maximum, 2)} et ${H.eur(int.maximum, 2)}. Entre le plancher de revenus et le plafond, le maximum est multiplié par le coefficient K, plancher divisé par revenus. Le complément de distance et la distinction des allocations familiales ne jouent qu’au supérieur.</p>
<h2>Exemple</h2>
<p>La famille de Léa, ${H.eur(v.revenuEur)} et ${H.num(v.enfants)} personnes à charge, est sous le plafond du secondaire de ${H.eur(ext.plafond, 2)}. Coefficient K de ${H.num(ext.k, 2)} : environ ${H.eur(ext.montant)} pour un externe, ${H.eur(int.montant)} pour un interne.</p>
<!--mini:allocation-->
<h2>Faire la demande</h2>
<p>La demande se fait chaque année, du ${H.date(B.demandeDebut)} au ${H.date(B.demandeFin)}, avec une attestation d’inscription dans l’année d’études. La Direction des allocations d’études récupère elle-même l’avertissement-extrait de rôle et la composition de ménage belges ; elle ne demande les documents des autres membres du ménage que lorsqu’un gestionnaire prend contact. L’argent est versé en une fois (${H.src('beMontant', 'page montant')}).</p>`;
    },
    faqs: (H) => {
      const { B } = ex(H);
      return [
        { q: 'Quelles écoles secondaires ouvrent droit à l’allocation d’études ?', a: 'Les établissements secondaires de plein exercice organisés ou subventionnés par la Fédération Wallonie-Bruxelles : enseignement ordinaire ou spécialisé, général, technique ou professionnel, ainsi que le secondaire complémentaire. L’enseignement pour adultes, l’IFAPME et les CEFA, en alternance, n’y donnent pas droit. La demande se refait chaque année.' },
        { q: 'Qui fait la demande pour un élève mineur ?', a: `Le représentant légal de l’élève, du ${H.date(B.demandeDebut)} au ${H.date(B.demandeFin)}. Ce sont les revenus de toutes les personnes de sa composition de ménage qui comptent. Une demande par enfant et par année scolaire ; il faut la refaire chaque année. Passé le délai, une demande tardive reste possible jusqu’au ${H.date(B.demandeTardive)}, sous conditions.` },
        { q: 'Combien rapporte la bourse d’études au secondaire ?', a: `Le montant dépend des revenus, des personnes à charge et du statut externe ou interne. La fourchette officielle de toutes les allocations va de ${H.eur(B.montantMin)} à ${H.eur(B.montantMax)}, mais au secondaire les maximums sont plus bas qu’au supérieur. L’outil donne une estimation à partir de l’arrêté de 2022 indexé.` },
        { q: 'Peut-on demander l’allocation du secondaire et celle du supérieur pour deux enfants ?', a: 'Oui, chaque enfant fait l’objet de sa propre demande. Pour l’allocation du supérieur, chaque autre étudiant du supérieur dans le ménage augmente le nombre de personnes à charge retenu ; un élève du secondaire, lui, compte comme personne à charge ordinaire sur l’avertissement-extrait de rôle.' },
      ];
    },
  },
  en: {
    slug: 'belgium-secondary-school-grant',
    nav: 'Secondary school grant',
    card: 'Study allowance for a secondary pupil: 2026-2027 ceilings and estimated amount, day pupil or boarder.',
    title: 'Secondary school study grant 2026-2027: Belgian ceilings',
    description: 'Secondary school grant 2026-2027 in Belgium’s Wallonia-Brussels Federation: income ceiling by dependants, estimated amount for day pupils or boarders, deadline.',
    h1: 'Secondary school study grant: does my child qualify?',
    intro: '2024 household income, dependants, day pupil or boarder: the tool checks the 2026-2027 secondary-school study-allowance ceiling and estimates the amount.',
    resume: (H) => {
      const { B, v, ext } = ex(H);
      return `The study allowance (allocation d’études) is not only for higher education. Belgium’s Wallonia-Brussels Federation also grants it to pupils in full-time secondary education, mainstream or special needs, general, technical or vocational, at a school it runs or funds. Secondary ceilings are lower than higher-education ones: ${H.eur(B.secPlafonds[0], 2)} with no dependants, ${H.eur(B.secPlafonds[2], 2)} with two, ${H.eur(B.secPar, 2)} more per person beyond five, for the ${B.revenusAnnee} income of everyone in the legal guardian’s household composition. The amount depends mainly on the pupil’s status: a boarder gets much more than a day pupil. Pupils in adult education, the IFAPME and the CEFA work-study centres are not covered. <!--ex-->For a brother of Léa’s attending as a day pupil, with ${H.eur(v.revenuEur)} of income and ${H.num(v.enfants)} dependants, the estimate is ${H.eur(ext.montant)}.<!--/ex--> Applications run from ${H.date(B.demandeDebut)} to ${H.date(B.demandeFin)}. The normal period has closed: a late application is still possible until ${H.date(B.demandeTardive)}, under conditions.`;
    },
    body: (H) => {
      const { B, v, ext, int } = ex(H);
      return `<h2>Secondary school study grant: 2026-2027 ceilings</h2>
${H.table(['Dependants', 'Maximum income'], [0, 1, 2, 3, 4, 5, 6].map((i) => [H.num(i), H.eur(H.M.plafondBe(i, 'sec'), 2)]), `${B.revenusAnnee} household income, ${B.avertissementAnnee} tax assessment`, ['l', 'r'])}
<p>As in higher education, the pupil’s and siblings’ income does not count, and property whose indexed cadastral income and gross rents exceed ${H.eur(B.patrimoine, 2)} rules the allowance out (${H.src('beSec', 'secondary-school conditions')}).</p>
<h2>Day pupil or boarder</h2>
<p>The ${H.src('beAgcf', 'order of 10 February 2022')} sets two maximums for secondary school, one for day pupils and one for boarders. Indexed with the ${H.num(B.coef, 2)} factor taken from the 2026-2027 ceilings, they come to about ${H.eur(ext.maximum, 2)} and ${H.eur(int.maximum, 2)}. Between the income floor and the ceiling the maximum is multiplied by the K factor, floor divided by income. The distance supplement and the family-allowance distinction apply only in higher education.</p>
<h2>Example</h2>
<p>Léa’s family, ${H.eur(v.revenuEur)} and ${H.num(v.enfants)} dependants, is under the secondary ceiling of ${H.eur(ext.plafond, 2)}. K factor ${H.num(ext.k, 2)}: about ${H.eur(ext.montant)} for a day pupil, ${H.eur(int.montant)} for a boarder.</p>
<!--mini:allocation-->
<h2>Applying</h2>
<p>Apply every year from ${H.date(B.demandeDebut)} to ${H.date(B.demandeFin)}, with a certificate of enrolment in the school year. The study-allowance office fetches the Belgian tax assessment and household composition itself; it asks for other household members’ documents only once a case officer gets in touch. The money is paid in one go (${H.src('beMontant', 'amount page')}).</p>`;
    },
    faqs: (H) => {
      const { B } = ex(H);
      return [
        { q: 'Which secondary schools qualify for the study allowance?', a: 'Full-time secondary schools run or funded by the Wallonia-Brussels Federation: mainstream or special needs, general, technical or vocational, and complementary secondary education. Adult education, the IFAPME and the CEFA work-study centres do not qualify. The application must be made again every school year, by the pupil’s legal guardian.' },
        { q: 'Who applies for a pupil under 18?', a: `The pupil’s legal guardian, from ${H.date(B.demandeDebut)} to ${H.date(B.demandeFin)}. The income of everyone in the guardian’s household composition counts. One application per child and per school year; it must be renewed every year. After the deadline, a late application is still possible until ${H.date(B.demandeTardive)}, under conditions.` },
        { q: 'How much is the secondary school study grant?', a: `It depends on income, dependants and day-pupil or boarder status. The official range for all allowances is ${H.eur(B.montantMin)} to ${H.eur(B.montantMax)}, but secondary maximums are lower than in higher education. The tool gives an estimate based on the indexed 2022 order.` },
        { q: 'Can a family claim the secondary and the higher-education allowance for two children?', a: 'Yes, each child has their own application. For the higher-education allowance, each other higher-education student in the household raises the number of dependants counted; a secondary pupil counts as an ordinary dependant on the tax assessment. Both applications are filed with the same office.' },
      ];
    },
  },
});
