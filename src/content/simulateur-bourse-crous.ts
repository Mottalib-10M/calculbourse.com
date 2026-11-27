import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

// Léa, personnage d'exemple du site : foyer à P.exemple.valeurs.revenuEur, un frère lycéen, à P.exemple.valeurs.distance km.
const ex = (H: Helpers) => {
  const v = H.P.exemple.valeurs, F = H.P.fr;
  const b = H.M.bourseFr(v.revenuEur, { km: v.distance, autres: v.autresEnfants });
  const loin = H.M.bourseFr(v.revenuEur, { km: F.distance[1][0], autres: v.autresEnfants });
  const deux = H.M.bourseFr(v.revenuEur, { km: v.distance, autres: v.autresEnfants, autresSup: v.autresEnfants });
  return { v, F, b, loin, deux, d: F.distance };
};

export default defineGuide({
  id: 'simulateur-bourse-crous',
  group: 'fr',
  order: 10,
  mini: 'echelon',
  tool: 'mini',
  miniHref: 'bourse-crous',
  related: ['bourse-crous', 'echelon-bourse', 'bourse-criteres-sociaux', 'home'],
  sources: ['frPlafonds', 'frTaux', 'frCirculaire', 'frSp'],
  fr: {
    slug: 'simulateur-bourse-crous',
    nav: 'Simulateur d’échelon',
    card: 'Revenu brut global et points de charge : votre échelon 2026-2027 et la bourse qui va avec.',
    title: 'Bourse CROUS 2026-2027 : simulateur d’échelon et de montant',
    description: 'Simulateur de bourse CROUS 2026-2027 : revenu brut global 2024, points de distance et d’enfants à charge, échelon 0 bis à 7, montant annuel et mensualité.',
    h1: 'Simulateur de bourse CROUS 2026-2027',
    intro: 'Tapez le revenu brut global des parents, la distance et les autres enfants à charge : l’outil donne la bourse sur critères sociaux 2026-2027 de l’étudiant, son échelon et quoi faire ensuite.',
    resume: (H) => {
      const { v, F, b } = ex(H);
      return `La bourse sur critères sociaux se calcule avec deux nombres : le revenu brut global de vos parents, lu sur leur avis d’impôt ${F.avisAnnee} (revenus ${F.revenusAnnee}), et vos points de charge. Les points viennent de la distance entre le domicile familial et l’établissement (de 1 à 4 points), des autres enfants à charge de la famille (2 points chacun, 4 s’ils sont eux-mêmes étudiants dans le supérieur) et d’un handicap reconnu (4 points). Chaque nombre de points, de 0 à ${H.num(F.ptsMax)}, ouvre une ligne de huit plafonds fixée par l’arrêté du 26 mars 2026 : vous êtes à l’échelon le plus élevé dont le plafond n’est pas dépassé. <!--ex-->L’exemple de Léa, dont les parents déclarent ${H.eur(v.revenuEur)} et qui étudie à ${H.num(v.distance)} km avec un frère lycéen, donne ${H.num(b.pts)} points, l’échelon ${b.nom} et ${H.eur(b.annuel)} sur l’année.<!--/ex--> Au-dessus du plafond de l’échelon 0 bis, il n’y a pas de bourse, quel que soit l’éloignement.`;
    },
    body: (H) => {
      const { v, F, b, loin, deux, d } = ex(H);
      return `<h2>Bourse CROUS : les points de charge, un par un</h2>
${H.table(['Situation', 'Points'], [
  [`Établissement à ${H.num(d[0][0])} km ou plus du domicile familial`, H.num(d[0][1])],
  [`À ${H.num(d[1][0])} km ou plus`, H.num(d[1][1])],
  [`À ${H.num(d[2][0])} km ou plus`, H.num(d[2][1])],
  [`À ${H.num(d[3][0])} km ou plus`, H.num(d[3][1])],
  ['Chaque autre enfant à charge de la famille', H.num(F.ptsEnfant)],
  ['Chaque autre enfant étudiant dans le supérieur', H.num(F.ptsEnfantSup)],
  ['Étudiant en situation de handicap (CDAPH) ou aidant d’un parent handicapé', H.num(F.ptsHandicap)],
], 'Points de charge 2026-2027 (circulaire du 13 février 2026, III.3)', ['l', 'r'])}
<p>L’enfant à charge s’entend au sens fiscal : il est rattaché fiscalement à vos parents, sur l’avis d’impôt pris en compte. Vous ne vous comptez pas vous-même. La distance se mesure du domicile familial à l’établissement d’inscription, pas au logement étudiant.</p>
<h2>L’exemple de Léa, et ce qui le ferait bouger</h2>
<p>Léa a ${H.num(b.pts)} points. Avec ${H.eur(v.revenuEur)} de revenu brut global, elle est à l’échelon ${b.nom} : ${H.eur(b.annuel)} versés en ${H.num(b.mois)} mensualités de ${H.eur(b.mensualite, 2)}. Ses parents pourraient gagner ${H.eur(b.marge)} de plus avant qu’elle ne descende d’un échelon. Si elle étudiait à moins de ${H.num(d[0][0])} km, elle perdrait un point ; à ${H.num(d[1][0])} km, elle en gagnerait un et ${loin.nom === b.nom ? 'resterait' : 'passerait'} à l’échelon ${loin.nom}. Si son frère entrait dans le supérieur, elle aurait ${H.num(deux.pts)} points et ${deux.nom === b.nom ? 'resterait' : 'passerait'} à l’échelon ${deux.nom}, soit ${H.eur(deux.annuel)}.</p>
<h2>Le revenu à saisir</h2>
<p>C’est la ligne « revenu brut global » de l’avis d’impôt ${F.avisAnnee} sur les revenus ${F.revenusAnnee}, pas le revenu fiscal de référence ni le net imposable. Si vous êtes rattaché à deux foyers fiscaux (résidence alternée, parents non mariés), les deux revenus s’additionnent ; si le nouveau conjoint d’un parent vous a fiscalement à charge, ce sont les revenus du nouveau couple. Seuls vos propres revenus comptent si vous avez un enfant à charge, si vous êtes marié ou pacsé avec un avis commun et des ressources d’au moins 90 % du Smic net, si vous êtes orphelin de vos deux parents ou réfugié. Les étudiants suivis par l’aide sociale à l’enfance et les pupilles de l’État ou de la Nation ont l’échelon le plus élevé, sans condition de revenus (${H.src('frCirculaire', 'circulaire du 13 février 2026')}).</p>
<!--mini:bareme-->
<h2>Après le simulateur</h2>
<p>Le résultat est celui que le CROUS calcule avec les mêmes textes, à condition que les données soient les bonnes. La décision vient après le dossier social étudiant, déposé du ${H.date(F.dseDebut)} au ${H.date(F.dseFin)} sur messervices.etudiant.gouv.fr. Le ${H.a('bourse-crous', 'montant de chaque échelon')} et le ${H.a('bourse-criteres-sociaux', 'nombre de droits à bourse')} se vérifient sur leurs pages.</p>`;
    },
    faqs: (H) => {
      const { F, d } = ex(H);
      return [
        { q: 'Quel revenu mettre dans le simulateur de bourse CROUS ?', a: `Le revenu brut global de l’avis d’impôt ${F.avisAnnee}, qui porte sur les revenus ${F.revenusAnnee}. Il figure en clair sur l’avis de vos parents. Si vos parents déclarent séparément, additionnez les deux revenus bruts globaux. Ne prenez ni le revenu fiscal de référence, ni le salaire net, ni le montant de l’impôt : le barème des plafonds est écrit pour le revenu brut global.` },
        { q: 'Combien de points pour la distance avec le CROUS ?', a: `Aucun sous ${H.num(d[0][0])} km. Un point de ${H.num(d[0][0])} à ${H.num(d[1][0] - 1)} km, deux points de ${H.num(d[1][0])} à ${H.num(d[2][0] - 1)} km, trois points de ${H.num(d[2][0])} à ${H.num(d[3][0] - 1)} km et quatre au-delà. La distance se compte entre le domicile des parents et l’établissement où vous êtes inscrit. Avec trois ou quatre points d’éloignement, la bourse est aussi versée pendant l’été.` },
        { q: 'Mon frère étudiant me rapporte-t-il plus de points ?', a: `Oui. Un autre enfant à charge donne ${H.num(F.ptsEnfant)} points, et ${H.num(F.ptsEnfantSup)} s’il est inscrit dans l’enseignement supérieur. Le statut compte pour l’année de la demande : si votre frère entre à l’université à la même rentrée que vous, signalez-le dans le dossier social étudiant pour que les deux points supplémentaires soient pris en compte.` },
        { q: 'Le simulateur donne-t-il le même résultat que le CROUS ?', a: 'Il applique les mêmes plafonds, ceux de l’arrêté du 26 mars 2026, et les mêmes règles de points. Les écarts viennent des données : un revenu mal lu, un enfant à charge oublié, une adresse différente. Le CROUS décide après examen du dossier social étudiant et peut demander des pièces. Le résultat ici reste une estimation.' },
        { q: 'Que faire si mes revenus ont baissé depuis ?', a: `Si les revenus ${F.revenusAnnee + 1} de vos parents sont inférieurs d’au moins 15 % à ceux de ${F.revenusAnnee}, vous pouvez demander un réexamen sur la base de l’avis suivant. La demande se fait auprès du CROUS au plus tard le ${H.date(F.reexamenAvant)}. Un décès dans la famille ouvre aussi un réexamen.` },
      ];
    },
  },
  en: {
    slug: 'crous-grant-calculator',
    nav: 'Grant level calculator',
    card: 'Gross household income and dependency points: your 2026-2027 level and the grant it pays.',
    title: 'CROUS grant calculator 2026-2027: your level and amount',
    description: 'CROUS grant calculator for 2026-2027: 2024 gross household income, distance and sibling points, levels 0 bis to 7, yearly amount and monthly payment in France.',
    h1: 'CROUS grant calculator 2026-2027',
    intro: 'This CROUS grant calculator takes the parents’ gross household income, the distance and other dependent children, and gives the student’s 2026-2027 French need-based grant, its level and what to do next.',
    resume: (H) => {
      const { v, F, b } = ex(H);
      return `France’s need-based higher-education grant (bourse sur critères sociaux, paid through the CROUS student services) is worked out from two numbers: your parents’ gross household income (revenu brut global) on their ${F.avisAnnee} tax notice, covering ${F.revenusAnnee} income, and your dependency points. Points come from the distance between the family home and your place of study (1 to 4 points), from the other children your parents support (2 points each, 4 if they are in higher education themselves) and from a recognised disability (4 points). Each point count, from 0 to ${H.num(F.ptsMax)}, opens a row of eight ceilings set by the order of 26 March 2026: you get the highest level whose ceiling you do not exceed. <!--ex-->Léa, whose parents declare ${H.eur(v.revenuEur)} and who studies ${H.num(v.distance)} km away with a brother at school, has ${H.num(b.pts)} points, level ${b.nom} and ${H.eur(b.annuel)} for the year.<!--/ex--> Above the level 0 bis ceiling there is no grant, however far away you study.`;
    },
    body: (H) => {
      const { v, F, b, loin, deux, d } = ex(H);
      return `<h2>CROUS grant calculator: dependency points, one by one</h2>
${H.table(['Situation', 'Points'], [
  [`Place of study ${H.num(d[0][0])} km or more from the family home`, H.num(d[0][1])],
  [`${H.num(d[1][0])} km or more`, H.num(d[1][1])],
  [`${H.num(d[2][0])} km or more`, H.num(d[2][1])],
  [`${H.num(d[3][0])} km or more`, H.num(d[3][1])],
  ['Each other child the family supports', H.num(F.ptsEnfant)],
  ['Each other child in higher education', H.num(F.ptsEnfantSup)],
  ['Student with a disability recognised by the CDAPH, or carer of a disabled parent', H.num(F.ptsHandicap)],
], 'Dependency points 2026-2027 (circular of 13 February 2026, III.3)', ['l', 'r'])}
<p>A dependent child is meant in the tax sense: attached to your parents for tax, on the tax notice used. You do not count yourself. Distance runs from the family home to the institution where you enrol, not to your student flat.</p>
<h2>Léa’s example, and what would move it</h2>
<p>Léa has ${H.num(b.pts)} points. With ${H.eur(v.revenuEur)} of gross household income she is on level ${b.nom}: ${H.eur(b.annuel)} paid in ${H.num(b.mois)} instalments of ${H.eur(b.mensualite, 2)}. Her parents could earn ${H.eur(b.marge)} more before she drops a level. Studying under ${H.num(d[0][0])} km away she would lose a point; at ${H.num(d[1][0])} km she would gain one and ${loin.nom === b.nom ? 'stay on' : 'move to'} level ${loin.nom}. If her brother started higher education she would have ${H.num(deux.pts)} points and ${deux.nom === b.nom ? 'stay on' : 'move to'} level ${deux.nom}, that is ${H.eur(deux.annuel)}.</p>
<h2>Which income to enter</h2>
<p>Use the “revenu brut global” line of the ${F.avisAnnee} tax notice on ${F.revenusAnnee} income, not the reference tax income (revenu fiscal de référence) nor taxable net income. If you are attached to two tax households (shared residence, unmarried parents), both incomes are added; if a parent’s new partner claims you as a dependant, the new couple’s income counts. Only your own income counts if you have a dependent child, if you are married or in a civil partnership with a joint notice and at least 90% of the net minimum wage, if you have lost both parents or are a refugee. Students supported by child welfare services and wards of the state or nation get the top level, with no means test (${H.src('frCirculaire', 'circular of 13 February 2026')}).</p>
<!--mini:bareme-->
<h2>After the calculator</h2>
<p>The result is what the CROUS works out from the same texts, provided the data are right. The decision follows the student social file (dossier social étudiant), filed from ${H.date(F.dseDebut)} to ${H.date(F.dseFin)} on messervices.etudiant.gouv.fr. Check the ${H.a('bourse-crous', 'amount for each level')} and your ${H.a('bourse-criteres-sociaux', 'remaining grant entitlements')} on their pages.</p>`;
    },
    faqs: (H) => {
      const { F, d } = ex(H);
      return [
        { q: 'Which income goes into the CROUS grant calculator?', a: `The gross household income (revenu brut global) on the ${F.avisAnnee} tax notice, which covers ${F.revenusAnnee} income. It is printed on your parents’ notice. If they file separately, add the two figures. Do not use the reference tax income, net pay or the tax due: the ceilings are written for gross household income.` },
        { q: 'How many CROUS points does distance give?', a: `None under ${H.num(d[0][0])} km. One point from ${H.num(d[0][0])} to ${H.num(d[1][0] - 1)} km, two from ${H.num(d[1][0])} to ${H.num(d[2][0] - 1)} km, three from ${H.num(d[2][0])} to ${H.num(d[3][0] - 1)} km and four beyond. Distance runs from your parents’ home to the institution where you enrol. With three or four distance points the grant is also paid over the summer.` },
        { q: 'Does a brother at university give me more points?', a: `Yes. Another dependent child gives ${H.num(F.ptsEnfant)} points, and ${H.num(F.ptsEnfantSup)} if enrolled in higher education. Status counts for the year of the application: if your brother starts university the same autumn as you, say so in the student social file so the two extra points are counted.` },
        { q: 'Does the calculator match the CROUS result?', a: 'It applies the same ceilings, those of the order of 26 March 2026, and the same point rules. Differences come from the data: an income misread, a dependent child left out, a different address. The CROUS decides after reviewing the student social file and may ask for documents. The result here remains an estimate.' },
        { q: 'What if my family’s income has dropped since?', a: `If your parents’ ${F.revenusAnnee + 1} income is at least 15% below ${F.revenusAnnee}, you can ask for a review based on the newer notice. Apply to the CROUS no later than ${H.date(F.reexamenAvant)}. A death in the family also opens a review.` },
      ];
    },
  },
});
