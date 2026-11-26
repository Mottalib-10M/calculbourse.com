import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const ex = (H: Helpers) => {
  const F = H.P.fr, v = H.P.exemple.valeurs;
  const b = H.M.bourseFr(v.revenuEur, { km: v.distance, autres: v.autresEnfants });
  const lignes = F.echelons.map((n, i) => [n, H.M.montantFr(i), H.M.montantFr(i, true)] as const);
  return { F, b, lignes };
};

export default defineGuide({
  id: 'bourse-crous',
  group: 'fr',
  order: 20,
  mini: 'montant',
  tool: 'mini',
  miniHref: 'simulateur-bourse-crous',
  related: ['simulateur-bourse-crous', 'bourse-etudiant', 'echelon-bourse', 'home'],
  sources: ['frTaux', 'frCirculaire', 'frSp'],
  fr: {
    slug: 'bourse-crous',
    nav: 'Montant par échelon',
    card: 'Ce que rapporte chaque échelon en 2026-2027, par mois et sur l’année, et quand l’argent arrive.',
    title: 'Bourse CROUS 2026-2027 : montant par échelon et par mois',
    description: 'Bourse CROUS 2026-2027 : montant annuel et mensuel de l’échelon 0 bis à 7, versement l’été, majoration outre-mer, premier paiement fin août et calendrier.',
    h1: 'Bourse CROUS : combien par mois en 2026-2027',
    intro: 'Choisissez votre échelon : l’outil donne la mensualité, le total de l’année universitaire 2026-2027 et la date à partir de laquelle la bourse peut arriver.',
    resume: (H) => {
      const { F, lignes } = ex(H);
      return `La bourse du CROUS, ou bourse d’enseignement supérieur sur critères sociaux, est versée en ${H.num(F.mensualites)} mensualités, de septembre à juin. Pour 2026-2027, l’arrêté du 26 mars 2026 fixe le montant annuel de chaque échelon : ${H.eur(lignes[0][1].annuel)} à l’échelon 0 bis, ${H.eur(lignes[1][1].annuel)} à l’échelon 1 et jusqu’à ${H.eur(lignes[7][1].annuel)} à l’échelon 7, soit de ${H.eur(lignes[0][1].mensualite, 2)} à ${H.eur(lignes[7][1].mensualite, 2)} par mois. Certains étudiants touchent deux mensualités de plus, en juillet et en août : ceux qui ont 3 ou 4 points d’éloignement, les réfugiés et ceux qui sont dispensés de condition de ressources. Les études suivies en outre-mer ajoutent ${H.eur(F.outreMer)} par an. Si le dossier social étudiant et l’inscription sont complets avant le ${H.date(F.versementAnticipe)}, la mensualité de septembre arrive dès la fin août. Le montant ne dépend que de l’échelon : deux étudiants au même échelon touchent la même somme, quel que soit leur revenu exact.`;
    },
    body: (H) => {
      const { F, b, lignes } = ex(H);
      return `<h2>Bourse CROUS : les huit échelons en 2026-2027</h2>
${H.table(['Échelon', 'Sur l’année (10 mois)', 'Par mois', 'Avec l’été (12 mois)'], lignes.map(([n, a, e]) => [n, H.eur(a.annuel), H.eur(a.mensualite, 2), H.eur(e.annuel)]), 'Montants fixés par l’arrêté du 26 mars 2026 (JORF du 10 avril 2026)', ['l', 'r', 'r', 'r'])}
<p>La colonne « avec l’été » vaut pour les étudiants qui touchent deux mensualités supplémentaires : la mensualité ne change pas, il y en a simplement ${H.num(F.mensualitesEte)} au lieu de ${H.num(F.mensualites)}. Pour des études en outre-mer, ajoutez ${H.eur(F.outreMer)} sur dix mois ou ${H.eur(F.outreMerEte)} sur douze (${H.src('frTaux', 'arrêté fixant les taux')}).</p>
<h2>Quand l’argent arrive</h2>
<p>Le CROUS verse chaque mensualité au début du mois. Pour la première, deux cas : dossier social étudiant et inscription administrative complets avant le ${H.date(F.versementAnticipe)}, et la mensualité de septembre est payée fin août ; sinon, elle arrive après l’inscription, avec un rappel. Un dossier complet au ${H.date(F.dossierComplet)} donne droit aux mensualités de septembre et d’octobre ; au-delà, la bourse ne court qu’à partir du mois qui suit, et plus aucune demande n’est reçue après le ${H.date(F.derniereDemande)} (${H.src('frCirculaire', 'circulaire du 13 février 2026')}).</p>
<p>Le versement suppose l’assiduité aux cours et la présence aux examens. L’établissement signale au CROUS les abandons, les passages en alternance et les défauts d’assiduité : la bourse est alors suspendue à partir du fait constaté, le mois entamé restant dû.</p>
<h2>Exemple</h2>
<p>Léa est à l’échelon ${b.nom}. Elle touche ${H.eur(b.mensualite, 2)} par mois, ${H.eur(b.annuel)} sur l’année. Ses ${H.num(b.pts)} points ne comprennent qu’un point d’éloignement : pas de mensualités d’été pour elle.</p>
<!--mini:echelon-->
<h2>Les aides qui s’ajoutent</h2>
<p>Le statut de boursier, même à l’échelon 0 bis, ouvre ${H.a('bourse-etudiant', 'l’aide au mérite et l’aide à la mobilité internationale')} : ${H.eur(F.merite)} par an pour une mention très bien au bac, ${H.eur(F.mobiliteMois)} par mois passé à l’étranger dans le cadre du cursus.</p>`;
    },
    faqs: (H) => {
      const { F, lignes } = ex(H);
      return [
        { q: 'Quel est le montant de la bourse CROUS à l’échelon 7 en 2026-2027 ?', a: `${H.eur(lignes[7][1].annuel)} sur l’année, soit ${H.eur(lignes[7][1].mensualite, 2)} par mois pendant ${H.num(F.mensualites)} mois. Avec les deux mensualités d’été, le total passe à ${H.eur(lignes[7][2].annuel)}. C’est l’échelon des revenus les plus faibles, et celui des étudiants dispensés de condition de ressources, comme les anciens de l’aide sociale à l’enfance.` },
        { q: 'L’échelon 0 bis donne-t-il de l’argent ?', a: `Oui : ${H.eur(lignes[0][1].annuel)} par an, ${H.eur(lignes[0][1].mensualite, 2)} par mois. C’est le premier échelon, celui des revenus les plus proches du plafond. Il compte comme une année de bourse : il consomme un des droits à bourse et ouvre l’aide au mérite et l’aide à la mobilité internationale.` },
        { q: 'Quand tombe le premier versement de la bourse CROUS ?', a: `Fin août si votre dossier social étudiant et votre inscription sont complets avant le ${H.date(F.versementAnticipe)}. Sinon, la mensualité de septembre est versée après votre inscription, avec un rappel. Les suivantes arrivent en début de mois. Un retard de dossier au-delà du ${H.date(F.dossierComplet)} fait perdre les premiers mois.` },
        { q: 'Qui touche la bourse en juillet et en août ?', a: `Les boursiers qui ont 3 ou 4 points d’éloignement, c’est-à-dire dont la famille vit à plus de ${H.num(F.distance[2][0])} km, les étudiants réfugiés, apatrides ou sous protection, et ceux dispensés de condition de ressources. Ils reçoivent ${H.num(F.mensualitesEte)} mensualités au lieu de ${H.num(F.mensualites)}.` },
        { q: 'Que devient la bourse CROUS si j’arrête mes études en cours d’année ?', a: 'Elle est suspendue. L’établissement signale au CROUS les abandons, les passages en alternance, les réorientations vers une formation non habilitée et les défauts d’assiduité. Le versement s’arrête au moment du fait constaté ; le mois commencé reste dû. Une interruption pour raison médicale grave suit des règles à part, à signaler au service de scolarité.' },
      ];
    },
  },
  en: {
    slug: 'crous-grant-amount',
    nav: 'Amount by level',
    card: 'What each level pays in 2026-2027, per month and for the year, and when the money arrives.',
    title: 'CROUS grant 2026-2027: amount by level and per month',
    description: 'CROUS grant amounts for 2026-2027 in France: yearly and monthly sum for levels 0 bis to 7, summer payments, overseas top-up, first payment in late August.',
    h1: 'CROUS grant: how much a month in 2026-2027',
    intro: 'Pick your level: the tool gives the monthly payment, the total for the 2026-2027 academic year and the date from which the grant can arrive.',
    resume: (H) => {
      const { F, lignes } = ex(H);
      return `France’s CROUS grant, the need-based higher-education grant (bourse sur critères sociaux), is paid in ${H.num(F.mensualites)} monthly instalments, from September to June. For 2026-2027 the order of 26 March 2026 sets the yearly amount of each level: ${H.eur(lignes[0][1].annuel)} at level 0 bis, ${H.eur(lignes[1][1].annuel)} at level 1 and up to ${H.eur(lignes[7][1].annuel)} at level 7, that is ${H.eur(lignes[0][1].mensualite, 2)} to ${H.eur(lignes[7][1].mensualite, 2)} a month. Some students get two more instalments, in July and August: those with 3 or 4 distance points, refugees and those exempt from the means test. Studying in an overseas territory adds ${H.eur(F.outreMer)} a year. If the student social file and enrolment are complete before ${H.date(F.versementAnticipe)}, the September payment arrives at the end of August. The amount depends on the level only: two students on the same level get the same sum, whatever their exact income.`;
    },
    body: (H) => {
      const { F, b, lignes } = ex(H);
      return `<h2>CROUS grant: the eight levels in 2026-2027</h2>
${H.table(['Level', 'Year (10 months)', 'Per month', 'With summer (12 months)'], lignes.map(([n, a, e]) => [n, H.eur(a.annuel), H.eur(a.mensualite, 2), H.eur(e.annuel)]), 'Amounts set by the order of 26 March 2026 (Journal officiel, 10 April 2026)', ['l', 'r', 'r', 'r'])}
<p>The “with summer” column applies to students who get two extra instalments: the monthly payment is the same, there are just ${H.num(F.mensualitesEte)} instead of ${H.num(F.mensualites)}. For studies in an overseas territory, add ${H.eur(F.outreMer)} over ten months or ${H.eur(F.outreMerEte)} over twelve (${H.src('frTaux', 'order setting the rates')}).</p>
<h2>When the money arrives</h2>
<p>The CROUS pays each instalment at the start of the month. For the first one, two cases: student social file and administrative enrolment complete before ${H.date(F.versementAnticipe)}, and September is paid at the end of August; otherwise it comes after enrolment, with back pay. A file complete by ${H.date(F.dossierComplet)} keeps the September and October instalments; after that the grant runs only from the following month, and no application is accepted after ${H.date(F.derniereDemande)} (${H.src('frCirculaire', 'circular of 13 February 2026')}).</p>
<p>Payment depends on attending classes and sitting exams. Your institution reports drop-outs, switches to work-study and non-attendance to the CROUS: the grant is then suspended from that date, the month already started being paid.</p>
<h2>Example</h2>
<p>Léa is on level ${b.nom}. She receives ${H.eur(b.mensualite, 2)} a month, ${H.eur(b.annuel)} for the year. Her ${H.num(b.pts)} points include only one distance point: no summer instalments for her.</p>
<!--mini:echelon-->
<h2>Aid that comes on top</h2>
<p>Grant-holder status, even at level 0 bis, opens ${H.a('bourse-etudiant', 'merit aid and international mobility aid')}: ${H.eur(F.merite)} a year for top honours in the baccalauréat, ${H.eur(F.mobiliteMois)} a month spent abroad as part of the course.</p>`;
    },
    faqs: (H) => {
      const { F, lignes } = ex(H);
      return [
        { q: 'How much is the CROUS grant at level 7 in 2026-2027?', a: `${H.eur(lignes[7][1].annuel)} for the year, that is ${H.eur(lignes[7][1].mensualite, 2)} a month for ${H.num(F.mensualites)} months. With the two summer instalments the total rises to ${H.eur(lignes[7][2].annuel)}. It is the level for the lowest incomes, and for students exempt from the means test such as former child-welfare cases.` },
        { q: 'Does level 0 bis pay any money?', a: `Yes: ${H.eur(lignes[0][1].annuel)} a year, ${H.eur(lignes[0][1].mensualite, 2)} a month. It is the first level, for incomes closest to the ceiling. It counts as a grant year: it uses up one grant entitlement and opens merit aid and international mobility aid. Above its ceiling, no grant is paid at all.` },
        { q: 'When does the first CROUS payment arrive?', a: `At the end of August if your student social file and enrolment are complete before ${H.date(F.versementAnticipe)}. Otherwise the September instalment is paid after you enrol, with back pay. Later ones arrive at the start of each month. A file completed after ${H.date(F.dossierComplet)} loses the first months.` },
        { q: 'Who is paid in July and August?', a: `Grant holders with 3 or 4 distance points, meaning their family lives more than ${H.num(F.distance[2][0])} km away, students who are refugees, stateless or under protection, and those exempt from the means test. They get ${H.num(F.mensualitesEte)} instalments instead of ${H.num(F.mensualites)}, so two more months of grant over the year.` },
        { q: 'What happens to the CROUS grant if I stop studying mid-year?', a: 'It is suspended. Your institution reports drop-outs, switches to work-study, moves to a course not approved for grants and non-attendance to the CROUS. Payment stops at the date recorded; the month already started is still paid. Stopping for a serious medical reason follows separate rules, to be reported to the registry.' },
      ];
    },
  },
});
