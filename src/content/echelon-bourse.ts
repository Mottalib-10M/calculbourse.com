import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const ex = (H: Helpers) => {
  const F = H.P.fr, v = H.P.exemple.valeurs;
  const b = H.M.bourseFr(v.revenuEur, { km: v.distance, autres: v.autresEnfants });
  const lignes = [0, 2, 4, 6, 8, 10].map((p) => [p, H.M.plafondsDe(p)] as const);
  return { F, b, lignes, l: H.M.plafondsDe(b.pts) };
};

export default defineGuide({
  id: 'echelon-bourse',
  group: 'fr',
  order: 30,
  mini: 'bareme',
  tool: 'mini',
  miniHref: 'simulateur-bourse-crous',
  related: ['simulateur-bourse-crous', 'bourse-crous', 'bourse-criteres-sociaux', 'home'],
  sources: ['frPlafonds', 'frCirculaire'],
  fr: {
    slug: 'echelon-bourse',
    nav: 'Plafonds par échelon',
    card: 'Le barème à l’envers : pour vos points de charge, le revenu maximal de chaque échelon.',
    title: 'Échelon bourse 2026-2027 : plafond de revenus par échelon',
    description: 'Échelon de bourse 2026-2027 : revenu brut global maximal de l’échelon 0 bis à 7 selon vos points de charge, d’après l’arrêté du 26 mars 2026 lu ligne à ligne.',
    h1: 'Échelon de bourse : le plafond de revenus de chaque échelon',
    intro: 'Entrez vos points de charge : l’outil affiche, pour 2026-2027, le revenu brut global à ne pas dépasser pour chacun des huit échelons de la bourse sur critères sociaux.',
    resume: (H) => {
      const { F, lignes } = ex(H);
      return `L’échelon de la bourse sur critères sociaux se lit dans un tableau à deux entrées publié chaque printemps au Journal officiel. Pour 2026-2027, c’est l’arrêté du 26 mars 2026 : ${H.num(F.ptsMax + 1)} lignes, de 0 à ${H.num(F.ptsMax)} points de charge, et huit colonnes, de l’échelon 0 bis à l’échelon 7. Chaque case est un revenu brut global maximal. Sans aucun point, il faut ne pas dépasser ${H.eur(lignes[0][1][0])} pour l’échelon 0 bis et ${H.eur(lignes[0][1][7])} pour l’échelon 7 ; avec ${H.num(lignes[2][0])} points, ces plafonds montent à ${H.eur(lignes[2][1][0])} et ${H.eur(lignes[2][1][7])}. Chaque point supplémentaire relève tous les plafonds de la ligne. Lire le tableau à l’envers répond à une question que le simulateur officiel ne traite pas : jusqu’à quel revenu une famille garde-t-elle un échelon donné, et de combien une hausse de salaire ou une prime peut-elle le faire perdre ? Les revenus pris en compte sont ceux de ${F.revenusAnnee}, déclarés en ${F.avisAnnee}.`;
    },
    body: (H) => {
      const { F, b, lignes, l } = ex(H);
      return `<h2>Le barème 2026-2027, une ligne sur deux</h2>
${H.table(['Points', ...F.echelons.map((e) => `Éch. ${e}`)], lignes.map(([p, r]) => [H.num(p), ...r.map((x) => H.eur(x))]), 'Revenu brut global maximal par échelon (arrêté du 26 mars 2026)', ['l', 'r', 'r', 'r', 'r', 'r', 'r', 'r', 'r'])}
<p>Le tableau complet compte ${H.num(F.ptsMax + 1)} lignes ; l’outil affiche celle de vos points. Les plafonds sont révisés chaque année par ${H.src('frPlafonds', 'l’arrêté publié au Journal officiel')}.</p>
<h2>Comment lire votre ligne</h2>
<p>Vous êtes à l’échelon le plus élevé dont le plafond est supérieur ou égal à votre revenu brut global. Exemple : Léa a ${H.num(b.pts)} points ; sa ligne dit ${H.eur(l[1])} pour l’échelon 1 et ${H.eur(l[2])} pour l’échelon 2. Avec ${H.eur(H.P.exemple.valeurs.revenuEur)}, elle est sous le premier et au-dessus du second : échelon ${b.nom}. Une baisse de ${H.eur(b.pourMonter)} la ferait passer à l’échelon 2 ; une hausse de plus de ${H.eur(b.marge)}, à l’échelon 0 bis.</p>
<h2>Les écarts entre échelons ne sont pas réguliers</h2>
<p>L’échelon 7 est réservé aux revenus quasi nuls : ${H.eur(lignes[0][1][7])} sans point. Entre l’échelon 6 et l’échelon 5, l’écart est grand ; entre les échelons du milieu, il est plus serré. Une petite variation de revenu peut donc faire changer d’échelon au milieu du barème, alors qu’en bas il faut un gros écart. Le montant versé, lui, ne dépend que de l’échelon : ${H.a('bourse-crous', 'voir les montants')}.</p>
<!--mini:echelon-->
<h2>Où trouver ses points</h2>
<p>Les points viennent de l’éloignement (de 1 à 4), des autres enfants à charge (${H.num(F.ptsEnfant)} chacun, ${H.num(F.ptsEnfantSup)} s’ils sont étudiants) et d’un handicap reconnu (${H.num(F.ptsHandicap)}), selon la ${H.src('frCirculaire', 'circulaire du 13 février 2026')}. Le ${H.a('simulateur-bourse-crous', 'simulateur d’échelon')} les compte pour vous.</p>`;
    },
    faqs: (H) => {
      const { F, lignes } = ex(H);
      return [
        { q: 'Quel est le plafond de revenus pour l’échelon 0 bis en 2026-2027 ?', a: `${H.eur(lignes[0][1][0])} de revenu brut global sans aucun point de charge. Le plafond monte avec les points : ${H.eur(lignes[1][1][0])} avec ${H.num(lignes[1][0])} points, ${H.eur(lignes[3][1][0])} avec ${H.num(lignes[3][0])}. Au-dessus du plafond de l’échelon 0 bis de votre ligne, aucune bourse n’est due, même si l’éloignement est grand.` },
        { q: 'Combien de points de charge au maximum ?', a: `Le tableau s’arrête à ${H.num(F.ptsMax)} points. Au-delà, c’est la ligne de ${H.num(F.ptsMax)} points qui s’applique. Atteindre ce total suppose une famille nombreuse avec plusieurs étudiants et un grand éloignement : chaque enfant étudiant compte ${H.num(F.ptsEnfantSup)} points, l’éloignement jusqu’à 4. Plus de points, c’est un plafond plus haut à chaque échelon.` },
        { q: 'L’échelon change-t-il chaque année ?', a: `Oui, il est recalculé à chaque demande, avec les revenus de deux ans plus tôt et les plafonds de l’année. Les plafonds sont fixés à nouveau chaque printemps ; ceux de 2026-2027 viennent de l’arrêté du 26 mars 2026. Un frère qui entre dans le supérieur ou un déménagement des parents changent aussi les points.` },
        { q: 'À quoi sert de connaître la marge avant l’échelon suivant ?', a: 'À mesurer l’effet d’une hausse de revenu des parents : une prime, une heure supplémentaire déclarée ou un changement d’emploi en année N−2 peuvent faire perdre un échelon deux ans plus tard. À l’inverse, une baisse de revenu de 15 % ou plus permet de demander un réexamen sur l’année suivante.' },
      ];
    },
  },
  en: {
    slug: 'crous-grant-levels',
    nav: 'Ceilings by level',
    card: 'The scale read backwards: for your points, the highest income for each grant level.',
    title: 'CROUS grant levels 2026-2027: income ceiling of each level',
    description: 'French grant levels for 2026-2027: highest gross household income for levels 0 bis to 7 by dependency points, from the order of 26 March 2026, read row by row.',
    h1: 'Grant levels: the income ceiling of each level',
    intro: 'Enter your dependency points: the tool shows, for 2026-2027, the gross household income not to exceed for each of the eight levels of France’s need-based grant.',
    resume: (H) => {
      const { F, lignes } = ex(H);
      return `The level of France’s need-based grant (bourse sur critères sociaux) is read from a two-way table published each spring in the Journal officiel. For 2026-2027 it is the order of 26 March 2026: ${H.num(F.ptsMax + 1)} rows, from 0 to ${H.num(F.ptsMax)} dependency points, and eight columns, from level 0 bis to level 7. Each cell is a maximum gross household income. With no points, you must not exceed ${H.eur(lignes[0][1][0])} for level 0 bis and ${H.eur(lignes[0][1][7])} for level 7; with ${H.num(lignes[2][0])} points those ceilings rise to ${H.eur(lignes[2][1][0])} and ${H.eur(lignes[2][1][7])}. Each extra point lifts every ceiling in the row. Reading the table backwards answers a question the official simulator leaves open: up to what income does a family keep a given level, and by how much can a pay rise or a bonus make it drop? The income counted is ${F.revenusAnnee} income, declared in ${F.avisAnnee}.`;
    },
    body: (H) => {
      const { F, b, lignes, l } = ex(H);
      return `<h2>CROUS grant levels: the 2026-2027 scale, every other row</h2>
${H.table(['Points', ...F.echelons.map((e) => `Lvl ${e}`)], lignes.map(([p, r]) => [H.num(p), ...r.map((x) => H.eur(x))]), 'Highest gross household income per level (order of 26 March 2026)', ['l', 'r', 'r', 'r', 'r', 'r', 'r', 'r', 'r'])}
<p>The full table has ${H.num(F.ptsMax + 1)} rows; the tool shows the one for your points. Ceilings are revised every year by ${H.src('frPlafonds', 'the order published in the Journal officiel')}.</p>
<h2>How to read your row</h2>
<p>You are on the highest level whose ceiling is at or above your gross household income. Example: Léa has ${H.num(b.pts)} points; her row says ${H.eur(l[1])} for level 1 and ${H.eur(l[2])} for level 2. With ${H.eur(H.P.exemple.valeurs.revenuEur)} she is under the first and over the second: level ${b.nom}. A drop of ${H.eur(b.pourMonter)} would move her to level 2; a rise of more than ${H.eur(b.marge)}, to level 0 bis.</p>
<h2>The gaps between levels are uneven</h2>
<p>Level 7 is for near-zero incomes: ${H.eur(lignes[0][1][7])} with no points. Between levels 6 and 5 the gap is wide; between the middle levels it is tighter. A small income change can move you a level in the middle of the scale, while at the bottom it takes a large one. The amount paid depends only on the level: ${H.a('bourse-crous', 'see the amounts')}.</p>
<!--mini:echelon-->
<h2>Where your points come from</h2>
<p>Points come from distance (1 to 4), other dependent children (${H.num(F.ptsEnfant)} each, ${H.num(F.ptsEnfantSup)} if students) and a recognised disability (${H.num(F.ptsHandicap)}), under the ${H.src('frCirculaire', 'circular of 13 February 2026')}. The ${H.a('simulateur-bourse-crous', 'level calculator')} counts them for you.</p>`;
    },
    faqs: (H) => {
      const { F, lignes } = ex(H);
      return [
        { q: 'What is the income ceiling for level 0 bis in 2026-2027?', a: `${H.eur(lignes[0][1][0])} of gross household income with no dependency points. The ceiling rises with points: ${H.eur(lignes[1][1][0])} with ${H.num(lignes[1][0])} points, ${H.eur(lignes[3][1][0])} with ${H.num(lignes[3][0])}. Above the level 0 bis ceiling of your row no grant is due, however far away you study or however many siblings you have.` },
        { q: 'What is the most dependency points you can have?', a: `The table stops at ${H.num(F.ptsMax)} points. Beyond that, the ${H.num(F.ptsMax)}-point row applies. Reaching it takes a large family with several students and a long distance: each child in higher education counts ${H.num(F.ptsEnfantSup)} points, distance up to 4. More points means a higher ceiling at every level.` },
        { q: 'Does the level change every year?', a: 'Yes, it is worked out again with every application, using income from two years earlier and that year’s ceilings. Ceilings are reset each spring; those for 2026-2027 come from the order of 26 March 2026. A sibling entering higher education or parents moving house also change the points.' },
        { q: 'Why know the room before the next level?', a: 'To gauge the effect of a rise in your parents’ income: a bonus, declared overtime or a new job two years earlier can cost a level later. Conversely, an income drop of 15% or more lets you ask for a review based on the following year.' },
      ];
    },
  },
});
