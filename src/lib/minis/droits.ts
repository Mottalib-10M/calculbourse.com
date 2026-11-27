import { droitsFr, P } from '../engine';
import { T, num, EX, ouiNon, ensuiteFr, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Conditions hors revenus : âge, droits à bourse déjà utilisés, crédits ECTS validés. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Ai-je encore droit à une bourse ?', 'Am I still entitled to a grant?'),
  cta: T(l, 'Calculer mon échelon', 'Work out my level'),
  exemple: (v) => T(l, `Exemple pour Léa : ${num(v.age, l)} ans, ${num(v.droits, l)} droit utilisé, ${num(v.ects, l)} crédits validés`, `Example for Léa: ${num(v.age, l)}, ${num(v.droits, l)} entitlement used, ${num(v.ects, l)} credits passed`),
  inputs: [
    { id: 'age', label: T(l, `Âge de l’étudiant au 1er janvier ${P.year}`, `Student’s age on 1 January ${P.year}`), def: EX.age, unit: T(l, 'ans', 'years'), max: 99 },
    { id: 'droits', label: T(l, 'Années de bourse déjà perçues (droits utilisés)', 'Years of grant already received (entitlements used)'), def: EX.droitsUtilises, max: 10 },
    { id: 'ects', label: T(l, 'Crédits ECTS validés depuis le début du cursus', 'ECTS credits passed since the start of the course'), def: EX.ects, max: 600 },
    { id: 'licence', label: T(l, 'Cursus de licence ou plus court (BTS, BUT…)', 'Bachelor’s or shorter course (BTS, BUT…)'), def: 2, options: ouiNon(l), choisir: T(l, 'Licence ou plus court ?', 'Bachelor’s or shorter?') },
    { id: 'handicap', label: T(l, 'Handicap reconnu officiellement (décision de la CDAPH)', 'Officially recognised disability (CDAPH decision)'), def: 1, options: ouiNon(l), choisir: T(l, 'Handicap ?', 'Disability?'), avance: true, decisif: true },
  ],
  ensuite: ensuiteFr(l),
  lignesLibres: 'Conditions d’âge, de droits et de crédits : l’outil ne rend aucun montant.',
  run: (v) => {
    const d = droitsFr({ age: v.age, premiere: v.droits === 0, droitsUtilises: v.droits, ects: v.ects, licence: v.licence === 2, handicap: v.handicap === 2 });
    const raison = !d.ageOk ? T(l, `Âge : ${num(d.ageMax, l)} ans au plus au 1er janvier ${P.year}`, `Age: ${num(d.ageMax, l)} at most on 1 January ${P.year}`)
      : d.restants <= 0 ? T(l, `Droits épuisés : ${num(d.plafondDroits, l)} au plus dans ce cursus`, `Entitlements used up: ${num(d.plafondDroits, l)} at most on this course`)
      : !d.ectsOk ? T(l, `Il manque ${num(d.manque, l)} crédits (${num(d.ectsRequis, l)} exigés pour le ${num(d.droit, l)}e droit)`, `${num(d.manque, l)} credits short (${num(d.ectsRequis, l)} needed for entitlement ${num(d.droit, l)})`) : '';
    return {
      verdict: true,
      reponse: d.eligible ? T(l, 'Oui : âge et études permettent une bourse', 'Yes: age and progress allow a grant') : T(l, 'Non : une condition bloque', 'No: one condition blocks it'),
      head: [T(l, 'Droits restants dans ce cursus', 'Entitlements left on this course'), num(Math.max(0, d.restants), l)],
      rows: [
        [T(l, 'Droit demandé pour 2026-2027', 'Entitlement requested for 2026-2027'), num(d.droit, l)],
        [T(l, 'Crédits exigés pour ce droit', 'Credits required for this entitlement'), num(d.ectsRequis, l)],
        ...(raison ? [[T(l, 'Ce qui bloque', 'What blocks it'), raison] as [string, string]] : []),
      ],
      note: T(l, `Il reste la condition de revenus : voir le simulateur d’échelon. Un passage en année supérieure accordé par l’établissement ouvre le droit quels que soient les crédits ; la limite d’âge recule d’un an par enfant élevé. En principe, ${num(P.fr.droitsMax, l)} années de bourse au plus sur toutes les études ; des années en plus sont possibles (échec pour raison grave, handicap, sport de haut niveau, stage obligatoire).`, `The income test still applies: see the level calculator. Being allowed into the next year by your institution opens the entitlement whatever your credits; the age limit moves back a year per child raised. As a rule, ${num(P.fr.droitsMax, l)} grant years at most over all your studies; extra years are possible (serious-cause failure, disability, elite sport, compulsory internship).`),
      sources: T(l, 'Circulaire du 13 février 2026, parties I.2 et II.', 'Circular of 13 February 2026, parts I.2 and II.'),
      ensuite: d.eligible ? ensuiteFr(l) : { texte: T(l, 'des années en plus restent possibles (échec pour raison grave, handicap, sport de haut niveau, stage obligatoire) : elles se demandent avec le dossier social étudiant.', 'extra years remain possible (serious-cause failure, disability, elite sport, compulsory internship): they are requested with the student social file.'), lien: ['messervices.etudiant.gouv.fr', P.sources.frDse.url] },
    };
  },
});
