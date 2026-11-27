import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const ex = (H: Helpers) => {
  const F = H.P.fr, v = H.P.exemple.valeurs;
  const b = H.M.bourseFr(v.revenuEur, { km: v.distance, autres: v.autresEnfants });
  const lea = H.M.aidesFr(b.echelon, true, 5); // hypothèse : mention très bien et un semestre de cinq mois à l'étranger
  return { F, b, lea };
};

export default defineGuide({
  id: 'bourse-etudiant',
  group: 'fr',
  order: 50,
  mini: 'aides',
  tool: 'mini',
  miniHref: 'bourse-crous',
  related: ['bourse-crous', 'simulateur-bourse-crous', 'bourse-criteres-sociaux', 'home'],
  sources: ['frTaux', 'frCirculaire'],
  fr: {
    slug: 'bourse-etudiant',
    nav: 'Aides en plus de la bourse',
    card: 'Aide au mérite et aide à la mobilité internationale : ce qui s’ajoute à la bourse sur l’année.',
    title: 'Bourse étudiant 2026-2027 : aide au mérite, mobilité, total',
    description: 'Bourse étudiant 2026-2027 : ce qui s’ajoute à la bourse du CROUS, aide au mérite pour une mention très bien, aide à la mobilité internationale, total annuel.',
    h1: 'Bourse étudiant : le total de l’année avec les aides en plus',
    intro: 'Votre échelon, une éventuelle mention très bien et vos mois à l’étranger : l’outil additionne la bourse, l’aide au mérite et l’aide à la mobilité pour 2026-2027.',
    resume: (H) => {
      const { F, lea, b } = ex(H);
      return `La bourse sur critères sociaux n’est pas la seule aide de l’État pour un étudiant boursier en France. Deux aides s’y ajoutent, réservées aux boursiers. L’aide au mérite, ${H.eur(F.merite)} par an en ${H.num(F.mensualites)} mensualités, va aux bacheliers qui ont obtenu la mention très bien au baccalauréat français ; elle est versée sans demande particulière, à partir de la liste transmise par le recteur, ${H.num(F.meriteMax)} fois au plus. L’aide à la mobilité internationale, ${H.eur(F.mobiliteMois)} par mois, finance un séjour d’études ou un stage à l’étranger prévu dans le cursus, de 1 à ${H.num(F.mobiliteMoisMax)} mois consécutifs, ${H.num(F.mobiliteMoisMax)} mois au plus sur toutes les études ; elle se demande au service des relations internationales de l’établissement, qui choisit les dossiers dans la limite de son contingent. <!--ex-->Léa, à l’échelon ${b.nom}, avec une mention très bien et un semestre de cinq mois à l’étranger, toucherait ${H.eur(lea.total)} sur l’année.<!--/ex-->`;
    },
    body: (H) => {
      const { F, lea } = ex(H);
      return `<h2>Bourse étudiant : les trois montants de l’année</h2>
${H.table(['Aide', 'Montant 2026-2027', 'Pour qui'], [
  ['Bourse sur critères sociaux', `${H.eur(F.taux[0])} à ${H.eur(F.taux[7])}`, 'Selon l’échelon'],
  ['Aide au mérite', H.eur(F.merite), 'Boursier, mention très bien au bac'],
  ['Aide à la mobilité internationale', `${H.eur(F.mobiliteMois)} par mois`, 'Boursier, séjour ou stage à l’étranger'],
], 'Arrêté du 26 mars 2026 fixant les taux ; circulaire du 13 février 2026', ['l', 'r', 'l'])}
<h2>L’aide au mérite</h2>
<p>Elle concerne l’étudiant boursier en 2026-2027 qui a eu la mention très bien au baccalauréat français et suit une formation ouvrant droit à bourse. Il n’y a rien à demander en dehors du dossier social étudiant : le CROUS reçoit la liste des bacheliers et identifie les bénéficiaires. Elle est versée en ${H.num(F.mensualites)} mensualités, pas pendant l’été, et se perd en cas de redoublement, sauf raison médicale. Un étudiant ne peut en recevoir plus de ${H.num(F.meriteMax)} (${H.src('frCirculaire', 'circulaire du 13 février 2026')}).</p>
<h2>L’aide à la mobilité internationale</h2>
<p>Le séjour doit faire partie du cursus : programme d’échanges ou stage international, pour préparer un diplôme national ou un diplôme d’établissement conférant un grade. La durée aidée va de 1 à ${H.num(F.mobiliteMoisMax)} mois consécutifs. Le dossier, avec le projet de séjour, va au service des relations internationales ; le chef d’établissement retient les candidatures selon leur intérêt pédagogique, dans la limite du contingent annuel. Le montant de la mensualité, ${H.eur(F.mobiliteMois)}, est fixé par ${H.src('frTaux', 'l’arrêté des taux')} ; l’établissement le paie.</p>
<h2>L’exemple de Léa</h2>
<p>Bourse ${H.eur(lea.bourse)}, aide au mérite ${H.eur(lea.merite)}, cinq mois de mobilité ${H.eur(lea.mobilite)} : ${H.eur(lea.total)} sur l’année. Les deux aides se cumulent entre elles et avec la bourse.</p>
<!--mini:echelon-->`;
    },
    faqs: (H) => {
      const { F } = ex(H);
      return [
        { q: 'Comment obtenir l’aide au mérite en 2026-2027 ?', a: `Il faut être boursier sur critères sociaux en 2026-2027, avoir eu la mention très bien au baccalauréat français et être inscrit dans une formation ouvrant droit à bourse. Aucune demande à part : déposez votre dossier social étudiant, le CROUS fait le lien avec la liste du rectorat. Elle rapporte ${H.eur(F.merite)} par an.` },
        { q: 'L’aide au mérite continue-t-elle en deuxième année ?', a: `Oui, si vous restez boursier et passez en année supérieure : ${H.num(F.meriteMax)} aides au plus. Un redoublement la fait perdre, sauf raison médicale. Si vous perdez la bourse une année parce que vos revenus ont dépassé le plafond, l’aide revient l’année où vous redevenez boursier.` },
        { q: 'Combien rapporte l’aide à la mobilité internationale ?', a: `${H.eur(F.mobiliteMois)} par mois de séjour, de 1 à ${H.num(F.mobiliteMoisMax)} mois consécutifs, et ${H.num(F.mobiliteMoisMax)} mois au plus sur l’ensemble des études. Elle n’est pas automatique : votre établissement choisit les dossiers en fonction de son contingent, du projet et du pays d’accueil.` },
        { q: 'Peut-on cumuler bourse, aide au mérite et aide à la mobilité ?', a: 'Oui, les trois se cumulent. L’aide au mérite se cumule aussi avec une aide ponctuelle du dispositif des aides spécifiques. Pendant un séjour à l’étranger dans le cursus, la bourse continue d’être versée à condition d’obtenir une dispense d’assiduité des autorités pédagogiques.' },
      ];
    },
  },
  en: {
    slug: 'student-grant-extra-aid',
    nav: 'Aid on top of the grant',
    card: 'Merit aid and international mobility aid: what comes on top of the grant over the year.',
    title: 'Student grant extras 2026-2027: merit aid, mobility, total',
    description: 'French student grant extras 2026-2027: what adds to the CROUS grant, merit aid for top baccalauréat honours, international mobility aid per month, year total.',
    h1: 'Student grant: the year’s total with the extra aid',
    intro: 'Student grant extras depend on your level, top honours if you have them and your months abroad: the tool adds up the grant, merit aid and mobility aid for 2026-2027.',
    resume: (H) => {
      const { F, lea, b } = ex(H);
      return `France’s need-based grant (bourse sur critères sociaux) is not the only state aid for a grant holder. Two more payments are reserved for grant holders. Merit aid, ${H.eur(F.merite)} a year in ${H.num(F.mensualites)} instalments, goes to students who passed the French baccalauréat with top honours (mention très bien); it is paid without a separate application, from the list sent by the education authority, ${H.num(F.meriteMax)} times at most. International mobility aid, ${H.eur(F.mobiliteMois)} a month, funds a study stay or internship abroad that is part of the course, from 1 to ${H.num(F.mobiliteMoisMax)} consecutive months and ${H.num(F.mobiliteMoisMax)} months at most over all your studies; you apply to your institution’s international office, which picks files within its yearly quota. <!--ex-->Léa, on level ${b.nom}, with top honours and a five-month semester abroad, would get ${H.eur(lea.total)} for the year.<!--/ex-->`;
    },
    body: (H) => {
      const { F, lea } = ex(H);
      return `<h2>Student grant extras: the three amounts for the year</h2>
${H.table(['Aid', '2026-2027 amount', 'Who'], [
  ['Need-based grant', `${H.eur(F.taux[0])} to ${H.eur(F.taux[7])}`, 'By level'],
  ['Merit aid', H.eur(F.merite), 'Grant holder, top baccalauréat honours'],
  ['International mobility aid', `${H.eur(F.mobiliteMois)} a month`, 'Grant holder, study or internship abroad'],
], 'Order of 26 March 2026 setting the rates; circular of 13 February 2026', ['l', 'r', 'l'])}
<h2>Merit aid</h2>
<p>It goes to a 2026-2027 grant holder who passed the French baccalauréat with top honours and is on a grant-eligible course. Nothing to apply for beyond the student social file: the CROUS receives the list of graduates and identifies who qualifies. It is paid in ${H.num(F.mensualites)} instalments, not over the summer, and is lost if you repeat a year, except for medical reasons. No student can receive it more than ${H.num(F.meriteMax)} times (${H.src('frCirculaire', 'circular of 13 February 2026')}).</p>
<h2>International mobility aid</h2>
<p>The stay must be part of the course: an exchange programme or an international internship, towards a national degree or an institution degree carrying a university grade. The funded period runs from 1 to ${H.num(F.mobiliteMoisMax)} consecutive months. The file, with the stay plan, goes to the international office; the head of the institution selects applications on their academic merit, within the yearly quota. The monthly amount, ${H.eur(F.mobiliteMois)}, is set by ${H.src('frTaux', 'the rates order')}; the institution pays it.</p>
<h2>Léa’s example</h2>
<p>Grant ${H.eur(lea.bourse)}, merit aid ${H.eur(lea.merite)}, five months of mobility ${H.eur(lea.mobilite)}: ${H.eur(lea.total)} for the year. Both extras can be combined with each other and with the grant.</p>
<!--mini:echelon-->`;
    },
    faqs: (H) => {
      const { F } = ex(H);
      return [
        { q: 'How do I get merit aid in 2026-2027?', a: `You must hold a need-based grant in 2026-2027, have passed the French baccalauréat with top honours and be on a grant-eligible course. No separate application: file your student social file and the CROUS matches it with the education authority’s list. It pays ${H.eur(F.merite)} a year.` },
        { q: 'Does merit aid continue in second year?', a: `Yes, if you remain a grant holder and move up a year: ${H.num(F.meriteMax)} payments at most. Repeating a year ends it, except for medical reasons. If you lose the grant one year because income went over the ceiling, the aid returns the year you become a grant holder again.` },
        { q: 'How much does international mobility aid pay?', a: `${H.eur(F.mobiliteMois)} per month abroad, from 1 to ${H.num(F.mobiliteMoisMax)} consecutive months, and ${H.num(F.mobiliteMoisMax)} months at most over all your studies. It is not automatic: your institution selects files according to its quota, the study plan and the host country. Ask its international relations office.` },
        { q: 'Can you combine the grant, merit aid and mobility aid?', a: 'Yes, all three can be combined. Merit aid can also be combined with one-off help under the specific-aid scheme. During a stay abroad that is part of the course, the grant keeps being paid provided the academic authorities grant an attendance waiver.' },
      ];
    },
  },
});
