/** Petits outils communs aux mini-simulateurs (fichier ignoré par le registre : préfixe « _ »). */
import { formatMoney, formatNumber, formatPercent, displayDate } from '../format';
import { money } from '../monnaie';
import { P } from '../engine/params';
import type { Ensuite } from '../mini-types';
/** Le personnage d'exemple unique du site (params-2026.json, trame 2026-11-26). */
export const EX = P.exemple.valeurs;
export type L = 'fr' | 'en';
export const T = <A>(l: L, fr: A, en: A) => (l === 'en' ? en : fr);
export const eur = (x: number, l: L, d = 0) => formatMoney(x, d, l);
export const cad = (x: number, l: L, d = 0) => money(x, 'CAD', d, l);
export const chf = (x: number, l: L, d = 0) => money(x, 'CHF', d, l);
export const num = (x: number, l: L, d = 0) => formatNumber(x, d, l);
export const pct = (x: number, l: L, d = 0) => formatPercent(x, d, l);
export const date = (iso: string, l: L) => displayDate(iso, l === 'en' ? 'en-GB' : 'fr-FR');
export const ouiNon = (l: L) => [{ value: '1', label: T(l, 'Non', 'No') }, { value: '2', label: T(l, 'Oui', 'Yes') }];

/** Jour du lecteur, AAAA-MM-JJ. shortcut: au build c'est le jour du build ; si une échéance tombe entre le build et la
 *  lecture, React refait le texte côté client (écart d'hydratation signalé en console) : rebâtir le site après chaque échéance. */
export const auj = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const S = P.sources, F = P.fr, B = P.be;

/** France : où et avant quand déposer le dossier social étudiant (circulaire du 13.2.2026, II.2, V). */
export function ensuiteFr(l: L): Ensuite {
  const j = auj(), lien: [string, string] = ['messervices.etudiant.gouv.fr', S.frDse.url];
  if (j <= F.dseFin) return { texte: T(l, `déposer le dossier social étudiant sur messervices.etudiant.gouv.fr avant le ${date(F.dseFin, l)}.`, `file the student social file (dossier social étudiant) on messervices.etudiant.gouv.fr by ${date(F.dseFin, l)}.`), lien };
  if (j <= F.derniereDemande) return { texte: T(l, `le délai du ${date(F.dseFin, l)} est passé, mais le dossier social étudiant est encore reçu jusqu’au ${date(F.derniereDemande, l)} sur messervices.etudiant.gouv.fr, en expliquant le retard.${j > F.dossierComplet ? ' La bourse court alors à partir du mois qui suit le dossier complet.' : ''}`, `the ${date(F.dseFin, l)} deadline has passed, but the student social file is still accepted until ${date(F.derniereDemande, l)} on messervices.etudiant.gouv.fr, with the reason for the delay.${j > F.dossierComplet ? ' The grant then runs from the month after the file is complete.' : ''}`), lien };
  return { texte: T(l, `plus aucune demande n’est reçue pour ${P.annee} depuis le ${date(F.derniereDemande, l)}. Le dossier social étudiant se refait chaque année, du 1er mars au 31 mai avant la rentrée.`, `no more applications are accepted for ${P.annee} since ${date(F.derniereDemande, l)}. The student social file is renewed every year, from 1 March to 31 May before the academic year.`), lien };
}
/** France, revenus trop élevés : réexamen si baisse d'au moins 15 % (circulaire, V). */
export function ensuiteFrRefus(l: L): Ensuite {
  if (auj() > F.reexamenAvant) return ensuiteFr(l);
  return { texte: T(l, `si les revenus ${F.revenusAnnee + 1} du foyer ont baissé d’au moins 15 %, l’étudiant peut demander un réexamen avant le ${date(F.reexamenAvant, l)} (avis d’impôt ${F.avisAnnee + 1} à l’appui), avec un dossier social étudiant déposé.`, `if the household’s ${F.revenusAnnee + 1} income fell by 15% or more, the student can ask for a review by ${date(F.reexamenAvant, l)} (with the ${F.avisAnnee + 1} tax notice), once a student social file has been filed.`), lien: ['messervices.etudiant.gouv.fr', S.frDse.url] };
}
/** Belgique (FWB) : demande d'allocation d'études, normale ou tardive (pages « introduire ma demande » et « hors délai », 27.11.2026). */
export function ensuiteBe(l: L): Ensuite {
  const j = auj();
  if (j <= B.demandeFin) return { texte: T(l, `faire la demande d’allocation d’études en ligne avant le ${date(B.demandeFin, l)}.`, `apply for the study allowance online by ${date(B.demandeFin, l)}.`), lien: ['allocations-etudes.cfwb.be', S.beIntroduire.url] };
  if (j <= B.demandeTardive) return { texte: T(l, `le délai du ${date(B.demandeFin, l)} est passé. Demande tardive possible jusqu’au ${date(B.demandeTardive, l)}, seulement si, depuis le ${date(B.demandeDebut, l)}, une personne qui fait vivre l’étudiant est décédée, a été hospitalisée 15 jours de suite ou a perdu son emploi principal, ou si l’inscription date d’après le ${date(B.demandeFin, l)}. Formulaire tardif au ${B.telTardif}.`, `the ${date(B.demandeFin, l)} deadline has passed. A late application is possible until ${date(B.demandeTardive, l)}, only if, since ${date(B.demandeDebut, l)}, someone who supports the student has died, spent 15 days in a row in hospital or lost their main job, or if enrolment was after ${date(B.demandeFin, l)}. Late form: call ${B.telTardif}.`), lien: [T(l, 'Les conditions', 'The conditions'), S.beHorsDelai.url] };
  return { texte: T(l, `les demandes ${P.annee} sont closes depuis le ${date(B.demandeTardive, l)}. La demande se refait chaque année.`, `${P.annee} applications closed on ${date(B.demandeTardive, l)}. The application is made again every year.`), lien: ['allocations-etudes.cfwb.be', S.beIntroduire.url] };
}
/** Minerval FWB : réduit = demande d'allocation (décret-programme du 5.6.2026, art. 116 ; page minerval). */
export function ensuiteMinerval(l: L, palier: string): Ensuite {
  if (palier === 'plein') return { texte: T(l, 'pas de minerval réduit avec ces revenus : le minerval plein se paie à l’établissement, sans demande à faire.', 'no reduced fee at this income: the full fee is paid to the institution, with nothing to apply for.') };
  const e = ensuiteBe(l);
  return { ...e, texte: T(l, 'ce minerval réduit n’est pas automatique : il faut la demande d’allocation d’études. ', 'this reduced fee is not automatic: it takes a study-allowance application. ') + e.texte.charAt(0).toUpperCase() + e.texte.slice(1) };
}
/** Québec : demande en ligne, 30 jours après le dernier mois d'études (brochure 2026-2027, 6.1). */
export const ensuiteQc = (l: L): Ensuite => ({ texte: T(l, `faire la demande d’aide financière en ligne, dans le dossier Aide financière aux études de l’étudiant, au plus tard ${P.qc.delaiDemandeJours} jours après la fin de son dernier mois d’études de l’année.`, `apply online, in the student’s Aide financière aux études file, no later than ${P.qc.delaiDemandeJours} days after the end of their last month of study in the year.`), lien: ['Québec.ca', S.qcAfe.url] });
