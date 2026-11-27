import { montantFr, P } from '../engine';
import { T, eur, date, ouiNon, ensuiteFr, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Montant d'un échelon : année, mensualité, nombre de mensualités, premier versement. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Combien par mois avec mon échelon ?', 'How much a month at my level?'),
  cta: T(l, 'Trouver mon échelon', 'Find my level'),
  exemple: (v) => T(l, `Exemple pour Léa, échelon ${P.fr.echelons[v.e]}`, `Example for Léa, level ${P.fr.echelons[v.e]}`),
  inputs: [
    { id: 'e', label: T(l, 'Échelon (notification du CROUS)', 'Level (CROUS notice)'), def: 1, options: P.fr.echelons.map((n, i) => ({ value: String(i), label: T(l, `Échelon ${n}`, `Level ${n}`) })) },
    { id: 'ete', label: T(l, 'Deux mensualités de plus l’été (3 ou 4 points d’éloignement, réfugié, sans condition de ressources)', 'Two extra summer payments (3 or 4 distance points, refugee, no means test)'), def: 1, options: ouiNon(l), choisir: T(l, 'Deux mensualités de plus ?', 'Two extra payments?') },
    { id: 'om', label: T(l, 'Études en outre-mer', 'Studying in an overseas territory'), def: 1, options: ouiNon(l), choisir: T(l, 'En outre-mer ?', 'Overseas?'), avance: true },
  ],
  ensuite: ensuiteFr(l),
  run: (v) => {
    const m = montantFr(Math.max(0, Math.min(7, v.e)), v.ete === 2, v.om === 2);
    return {
      head: [T(l, 'Par mois', 'Per month'), eur(m.mensualite, l, 2)],
      rows: [
        [T(l, 'Sur l’année 2026-2027', 'For 2026-2027'), eur(m.annuel, l)],
        [T(l, 'Nombre de mensualités', 'Number of payments'), String(m.mois)],
        [T(l, 'Mensualité de septembre versée fin août si dossier et inscription complets avant le', 'September payment made at the end of August if file and enrolment complete before'), date(P.fr.versementAnticipe, l)],
      ],
      sources: T(l, 'Arrêté du 26 mars 2026 fixant les taux des bourses 2026-2027.', 'Order of 26 March 2026 setting the 2026-2027 grant rates.'),
    };
  },
});
