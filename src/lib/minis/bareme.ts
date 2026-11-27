import { plafondsDe, P } from '../engine';
import { T, eur, num, EX, ensuiteFr, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Barème inverse : pour un nombre de points, le revenu brut global maximal de chaque échelon. */
const ptsLea = 3; // 1 point d'éloignement (120 km) + 2 points pour un autre enfant à charge
export default (l: L): MiniSpec => ({
  title: T(l, 'Jusqu’à quel revenu pour chaque échelon ?', 'Up to what income for each level?'),
  cta: T(l, 'Calculer mes points et mon échelon', 'Work out my points and level'),
  exemple: (v) => T(l, `Exemple pour Léa : ${num(v.pts, l)} points de charge`, `Example for Léa: ${num(v.pts, l)} dependency points`),
  inputs: [
    { id: 'pts', label: T(l, 'Points de charge (0 à 17)', 'Dependency points (0 to 17)'), help: T(l, `Éloignement (1 à 4), 2 par autre enfant à charge, 4 s’il est étudiant, 4 pour un handicap. Léa, à ${num(EX.distance, l)} km avec un frère lycéen : 3.`, `Distance (1 to 4), 2 per other dependent child, 4 if a student, 4 for a disability. Léa, ${num(EX.distance, l)} km away with a brother at school: 3.`), def: ptsLea, max: P.fr.ptsMax },
  ],
  ensuite: ensuiteFr(l),
  run: (v) => {
    const ligne = plafondsDe(v.pts);
    return {
      head: [T(l, 'Revenu maximal pour être boursier', 'Highest income for any grant'), eur(ligne[0], l)],
      rows: ligne.map((p, i) => [T(l, `Échelon ${P.fr.echelons[i]} jusqu’à`, `Level ${P.fr.echelons[i]} up to`), eur(p, l)] as [string, string]),
      note: T(l, `Revenu brut global ${P.fr.revenusAnnee}, plafonds de l’année 2026-2027.`, `Gross household income ${P.fr.revenusAnnee}, 2026-2027 ceilings.`),
      sources: T(l, 'Arrêté du 26 mars 2026 fixant les plafonds de ressources 2026-2027.', 'Order of 26 March 2026 setting the 2026-2027 income ceilings.'),
    };
  },
});
