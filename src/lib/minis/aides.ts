import { aidesFr, P } from '../engine';
import { T, eur, num, ouiNon, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Aides qui s'ajoutent à la bourse : aide au mérite, aide à la mobilité internationale. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Combien avec les aides en plus de ma bourse ?', 'How much with the aid on top of my grant?'),
  cta: T(l, 'Trouver mon échelon', 'Find my level'),
  exemple: (v) => T(l, `Exemple pour Léa : échelon ${P.fr.echelons[v.e]}, sans mention très bien, ${num(v.mob, l)} mois à l’étranger`, `Example for Léa: level ${P.fr.echelons[v.e]}, no top honours, ${num(v.mob, l)} months abroad`),
  inputs: [
    { id: 'e', label: T(l, 'Échelon de bourse', 'Grant level'), def: 1, options: P.fr.echelons.map((n, i) => ({ value: String(i), label: T(l, `Échelon ${n}`, `Level ${n}`) })) },
    { id: 'merite', label: T(l, 'Mention très bien au bac français', 'Top honours (très bien) in the French baccalauréat'), def: 1, options: ouiNon(l), choisir: T(l, 'Mention très bien ?', 'Top honours?') },
    { id: 'mob', label: T(l, 'Mois d’études ou de stage à l’étranger cette année', 'Months of study or internship abroad this year'), def: 0, unit: T(l, 'mois', 'months'), max: 10 },
  ],
  ensuite: { texte: T(l, 'l’aide au mérite ne se demande pas : elle est attribuée d’office aux boursiers concernés qui ont déposé le dossier social étudiant. L’aide à la mobilité s’obtient auprès de l’établissement, sur son contingent.', 'merit aid is not applied for: it is awarded automatically to eligible grant holders who filed the student social file. Mobility aid comes from the institution, from its quota.'), lien: ['messervices.etudiant.gouv.fr', P.sources.frDse.url] },
  run: (v) => {
    const a = aidesFr(Math.max(0, Math.min(7, v.e)), v.merite === 2, v.mob);
    return {
      head: [T(l, 'Total de l’année', 'Total for the year'), eur(a.total, l)],
      rows: [
        [T(l, 'Bourse sur critères sociaux', 'Need-based grant'), eur(a.bourse, l)],
        [T(l, 'Aide au mérite', 'Merit aid'), eur(a.merite, l)],
        [T(l, 'Aide à la mobilité internationale', 'International mobility aid'), eur(a.mobilite, l)],
      ],
      note: T(l, `Aide à la mobilité : ${eur(P.fr.mobiliteMois, l)} par mois, sur un contingent de l’établissement, ${num(P.fr.mobiliteMoisMax, l)} mois au plus sur toutes les études.`, `Mobility aid: ${eur(P.fr.mobiliteMois, l)} a month, from your institution’s quota, ${num(P.fr.mobiliteMoisMax, l)} months at most over your studies.`),
      sources: T(l, 'Arrêté du 26 mars 2026 fixant les taux ; circulaire du 13 février 2026.', 'Order of 26 March 2026 setting the rates; circular of 13 February 2026.'),
    };
  },
});
