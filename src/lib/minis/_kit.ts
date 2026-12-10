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

/** Jour du lecteur, AAAA-MM-JJ. Ne sert qu'à « Étape suivante » : ces textes portent `date: true`,
 *  que MiniSim n'affiche qu'après le montage ; le HTML du build ne porte donc aucun texte daté qui se périmerait. */
export const auj = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const S = P.sources, F = P.fr, B = P.be;

/** France : où et avant quand déposer le dossier social étudiant (circulaire du 13.2.2026, II.2, V). */
const MOIS_FR = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const MOIS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** Mensualités encore dues si le dossier est complet le mois du jour `j` : la bourse court à partir du mois suivant
 *  (circulaire du 13.2.2026, II.2, sans rétroactivité), versée de septembre à juin (10) ou à août (12). */
export function moisRestants(j: string, mois: number) {
  const suivant = Number(j.slice(5, 7)) % 12 + 1; // 1-12
  return Math.max(0, mois - (suivant + 3) % 12); // rang du mois dans l'année : septembre 0 … août 11
}
/** `b` : la bourse calculée, pour dire en argent ce que coûte le retard. */
export function ensuiteFr(l: L, b?: { annuel: number; mensualite: number; mois: number }): Ensuite {
  const j = auj(), lien: [string, string] = ['messervices.etudiant.gouv.fr', S.frDse.url];
  if (j <= F.dseFin) return { texte: T(l, `déposer le dossier social étudiant sur messervices.etudiant.gouv.fr avant le ${date(F.dseFin, l)}.`, `file the student social file (dossier social étudiant) on messervices.etudiant.gouv.fr by ${date(F.dseFin, l)}.`), lien, date: true };
  if (j <= F.derniereDemande) {
    const reste = b && j > F.dossierComplet ? moisRestants(j, b.mois) : 0;
    const perte = reste > 0 ? T(l, ` Dossier complet ce mois-ci : bourse versée de ${MOIS_FR[(Number(j.slice(5, 7))) % 12]} à ${b!.mois === 12 ? 'août' : 'juin'}, ${reste} mensualités sur ${b!.mois}, soit ${eur(reste * b!.mensualite, l, 2)} au lieu de ${eur(b!.annuel, l)}. Chaque mois de retard en plus coûte ${eur(b!.mensualite, l, 2)}.`, ` File complete this month: grant paid from ${MOIS_EN[(Number(j.slice(5, 7))) % 12]} to ${b!.mois === 12 ? 'August' : 'June'}, ${reste} of ${b!.mois} payments, i.e. ${eur(reste * b!.mensualite, l, 2)} instead of ${eur(b!.annuel, l)}. Each further month of delay costs ${eur(b!.mensualite, l, 2)}.`) : '';
    return { texte: T(l, `le délai du ${date(F.dseFin, l)} est passé. Si la demande de bourse (le dossier social étudiant) n’est pas encore faite, elle est reçue jusqu’au ${date(F.derniereDemande, l)} sur messervices.etudiant.gouv.fr, avec la raison du retard.`, `the ${date(F.dseFin, l)} deadline has passed. If the grant application (the student social file) is not made yet, it is accepted until ${date(F.derniereDemande, l)} on messervices.etudiant.gouv.fr, with the reason for the delay.`) + (perte || (j > F.dossierComplet ? T(l, ' La bourse court alors à partir du mois qui suit le dossier complet.', ' The grant then runs from the month after the file is complete.') : '')), lien, date: true };
  }
  return { texte: T(l, `plus aucune demande n’est reçue pour ${P.annee} depuis le ${date(F.derniereDemande, l)}. Le dossier social étudiant se refait chaque année, du 1er mars au 31 mai avant la rentrée.`, `no more applications are accepted for ${P.annee} since ${date(F.derniereDemande, l)}. The student social file is renewed every year, from 1 March to 31 May before the academic year.`), lien, date: true };
}
/** France, revenus trop élevés : réexamen si baisse d'au moins 15 % (circulaire, V). */
export function ensuiteFrRefus(l: L): Ensuite {
  if (auj() > F.reexamenAvant) return ensuiteFr(l);
  return { texte: T(l, `si les revenus ${F.revenusAnnee + 1} du foyer ont baissé d’au moins 15 %, l’étudiant peut demander un réexamen avant le ${date(F.reexamenAvant, l)} (avis d’impôt ${F.avisAnnee + 1} à l’appui), avec un dossier social étudiant déposé.`, `if the household’s ${F.revenusAnnee + 1} income fell by 15% or more, the student can ask for a review by ${date(F.reexamenAvant, l)} (with the ${F.avisAnnee + 1} tax notice), once a student social file has been filed.`), lien: ['messervices.etudiant.gouv.fr', S.frDse.url], date: true };
}
/** Belgique (FWB) : demande d'allocation d'études, normale ou tardive (pages « introduire ma demande » et « hors délai », 27.11.2026). */
export function ensuiteBe(l: L): Ensuite {
  const j = auj();
  if (j <= B.demandeFin) return { texte: T(l, `faire la demande d’allocation d’études en ligne avant le ${date(B.demandeFin, l)}.`, `apply for the study allowance online by ${date(B.demandeFin, l)}.`), lien: ['allocations-etudes.cfwb.be', S.beIntroduire.url], date: true };
  // Phrases courtes, l'essentiel d'abord (testeur 2 du tour 02 : « une phrase de huit lignes »). Page « hors délai ».
  if (j <= B.demandeTardive) return { texte: T(l, `le délai du ${date(B.demandeFin, l)} est passé. Demande tardive jusqu’au ${date(B.demandeTardive, l)}, dans 4 cas seulement : inscription après le ${date(B.demandeFin, l)} ; ou, depuis le ${date(B.demandeDebut, l)}, décès, hospitalisation de 15 jours de suite ou perte de l’emploi principal d’une personne qui fait vivre l’étudiant. Formulaire au ${B.telTardif}.`, `the ${date(B.demandeFin, l)} deadline has passed. Late application until ${date(B.demandeTardive, l)}, in 4 cases only: enrolment after ${date(B.demandeFin, l)}; or, since ${date(B.demandeDebut, l)}, the death, a 15-day hospital stay or the loss of the main job of someone who supports the student. Form: call ${B.telTardif}.`), lien: [T(l, 'Les 4 cas', 'The 4 cases'), S.beHorsDelai.url], date: true };
  return { texte: T(l, `les demandes ${P.annee} sont closes depuis le ${date(B.demandeTardive, l)}. La demande se refait chaque année.`, `${P.annee} applications closed on ${date(B.demandeTardive, l)}. The application is made again every year.`), lien: ['allocations-etudes.cfwb.be', S.beIntroduire.url], date: true };
}
/** Minerval FWB : réduit = demande d'allocation (décret-programme du 5.6.2026, art. 116 ; page minerval). `fait` : la demande
 *  est déjà faite → décision par courrier, 30 jours pour payer (page minerval) ; sinon, la demande et son délai. */
export function ensuiteMinerval(l: L, palier: string, fait = false): Ensuite {
  if (palier === 'plein') return { texte: T(l, 'pas de minerval réduit avec ces revenus : le minerval plein se paie à l’établissement, sans demande à faire.', 'no reduced fee at this income: the full fee is paid to the institution, with nothing to apply for.') };
  if (fait) return { texte: T(l, 'la décision arrive par courrier. L’étudiant a ensuite 30 jours pour payer le minerval à son établissement.', 'the decision comes by post. The student then has 30 days to pay the fee to their institution.'), lien: [T(l, 'Le minerval', 'The fee'), S.beMinerval.url] };
  return ensuiteBe(l);
}
/** Champ décisif « demande d'allocation faite ? » (minerval réduit seulement sur cette demande, art. 116 §3). */
export const champDemande = (l: L, showIf?: (v: Record<string, number>) => boolean) => ({ id: 'demande', label: T(l, `Demande d’allocation d’études faite pour ${P.annee}`, `Study-allowance application made for ${P.annee}`), help: T(l, 'Le minerval réduit n’est accordé que sur cette demande.', 'The reduced fee is granted only on this application.'), def: 1, options: ouiNon(l), choisir: T(l, 'Demande faite ?', 'Applied?'), decisif: true, showIf });
/** Québec : demande en ligne, 30 jours après le dernier mois d'études (brochure 2026-2027, 6.1). */
export const ensuiteQc = (l: L): Ensuite => ({ texte: T(l, `faire la demande d’aide financière en ligne, dans le dossier Aide financière aux études de l’étudiant, au plus tard ${P.qc.delaiDemandeJours} jours après la fin de son dernier mois d’études de l’année.`, `apply online, in the student’s Aide financière aux études file, no later than ${P.qc.delaiDemandeJours} days after the end of their last month of study in the year.`), lien: ['Québec.ca', S.qcAfe.url] });
