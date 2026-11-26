/**
 * Moteur du site : France (bourse sur critères sociaux), Belgique (FWB : allocation d'études, minerval),
 * Québec (prêts et bourses, remboursement), Suisse romande (maximums cantonaux). Une seule source de calcul :
 * les pages et les mini-simulateurs appellent ces fonctions, jamais un second calcul.
 */
import { P } from './params';
export { P };
const F = P.fr, B = P.be, Q = P.qc;
const r0 = (x: number) => Math.round(x);
export const r2 = (x: number) => Math.round((x + Number.EPSILON) * 100) / 100;

/* ---------------- France ---------------- */
/** Points d'éloignement (circulaire du 13.2.2026, III.3.1) : 0 sous 30 km. */
export function ptsDistance(km: number): number {
  let p = 0;
  for (const [seuil, pts] of F.distance) if (km >= seuil) p = pts;
  return p;
}
export interface Charges { km: number; autres: number; autresSup?: number; handicap?: boolean; aidant?: boolean }
/** Points de charge : éloignement + 2 par autre enfant à charge (4 s'il est dans le supérieur) + handicap/aidant. */
export function points(c: Charges): number {
  const sup = Math.min(c.autresSup ?? 0, c.autres);
  const p = ptsDistance(c.km) + (c.autres - sup) * F.ptsEnfant + sup * F.ptsEnfantSup + (c.handicap ? F.ptsHandicap : 0) + (c.aidant ? F.ptsAidant : 0);
  return Math.max(0, Math.min(F.ptsMax, p));
}
/** Ligne de plafonds (8 échelons, 0 bis à 7) pour un nombre de points. */
export const plafondsDe = (pts: number) => F.plafonds[Math.max(0, Math.min(F.ptsMax, Math.round(pts)))];
/** Échelon : indice 0 (0 bis) à 7, ou -1 si le revenu brut global dépasse le plafond de l'échelon 0 bis. */
export function echelon(rbg: number, pts: number): number {
  const l = plafondsDe(pts);
  let e = -1;
  l.forEach((p, i) => { if (rbg <= p) e = i; });
  return e;
}
/** Montant annuel d'un échelon (arrêté taux du 26.3.2026) ; `ete` = 12 mensualités (deux mensualités de plus). */
export function montantFr(e: number, ete = false, outreMer = false) {
  if (e < 0) return { annuel: 0, mensualite: 0, mois: 0 };
  const annuel = (ete ? F.tauxEte[e] : F.taux[e]) + (outreMer ? (ete ? F.outreMerEte : F.outreMer) : 0);
  const mois = ete ? F.mensualitesEte : F.mensualites;
  return { annuel, mensualite: r2(annuel / mois), mois };
}
/** Bourse complète d'un cas : points, échelon, montant, marges avant l'échelon voisin. */
export function bourseFr(rbg: number, c: Charges, outreMer = false) {
  const pts = points(c), e = echelon(rbg, pts), l = plafondsDe(pts);
  const ete = e >= 0 && ptsDistance(c.km) >= 3;
  const m = montantFr(e, ete, outreMer);
  // Marge : revenu en plus avant de descendre d'un échelon ; manque : baisse nécessaire pour monter d'un échelon.
  const marge = e >= 0 ? l[e] - rbg : 0;
  const pourMonter = e < 7 ? rbg - l[e + 1] : 0;
  return { pts, echelon: e, nom: e >= 0 ? F.echelons[e] : '', ete, ...m, marge, pourMonter: Math.max(0, pourMonter), plafond: e >= 0 ? l[e] : l[0] };
}
/** Droits à bourse : éligibilité d'âge et de crédits pour le droit demandé (circulaire I.2, II). */
export function droitsFr(o: { age: number; premiere: boolean; droitsUtilises: number; ects: number; licence: boolean; handicap?: boolean; supplementaires?: number }) {
  const n = o.droitsUtilises + 1; // droit demandé
  // Moins de 28 ans au 1er janvier pour une première demande (sauf CDAPH) ; 35 ans au plus dans tous les cas (40 avec CDAPH).
  const ageMax = o.premiere && !o.handicap ? F.ageMax1re - 1 : o.handicap ? F.ageMaxHandicap : F.ageMax;
  const ageOk = o.age <= ageMax && o.age <= (o.handicap ? F.ageMaxHandicap : F.ageMax);
  const plafondDroits = (o.licence ? F.droitsLicence : F.droitsMax) + (o.supplementaires ?? 0);
  const restants = Math.max(0, plafondDroits - o.droitsUtilises);
  const ectsRequis = (F.ectsParDroit as Record<string, number>)[String(n)] ?? 0;
  const ectsOk = o.ects >= ectsRequis;
  return { droit: n, ageOk, ageMax, plafondDroits, restants, ectsRequis, ectsOk, manque: Math.max(0, ectsRequis - o.ects), eligible: ageOk && restants > 0 && ectsOk };
}
/** Aides de l'année : bourse + aide au mérite + aide à la mobilité internationale. */
export function aidesFr(e: number, merite: boolean, moisMobilite: number) {
  const bourse = montantFr(e).annuel;
  const m = e >= 0 && merite ? F.merite : 0;
  const mob = e >= 0 ? Math.min(F.mobiliteMoisMax, Math.max(0, Math.round(moisMobilite))) * F.mobiliteMois : 0;
  return { bourse, merite: m, mobilite: mob, total: bourse + m + mob };
}

/* ---------------- Belgique (Fédération Wallonie-Bruxelles) ---------------- */
const ligne = (l: number[], par: number, n: number) => (n < l.length ? l[n] : l[l.length - 1] + (n - l.length + 1) * par);
/** Personnes à charge retenues : celles de l'avertissement-extrait de rôle + autres étudiants du supérieur (AGCF art. 9). */
export const pacRetenues = (pac: number, autresEtudiantsSup = 0) => Math.max(0, Math.round(pac)) + Math.max(0, Math.round(autresEtudiantsSup));
export const plafondBe = (pac: number, niveau: 'sup' | 'sec' = 'sup') => (niveau === 'sup' ? ligne(B.supPlafonds, B.supPar, pac) : ligne(B.secPlafonds, B.secPar, pac));
export const plancherBe = (pac: number) => r2(ligne(B.basePlanchers, B.basePlancherPar, pac) * B.coef);
export type Logement = 'externeAF' | 'externe' | 'kotAF' | 'kot';
/** Palier de minerval 2026-2027 (décret-programme du 5.6.2026, art. 12/2 et 13/1). */
export function minervalBe(revenus: number, pac: number) {
  const p = plafondBe(pac);
  if (revenus <= p) return { palier: 'boursier' as const, montant: B.minerval.boursier, plafond: p, suivant: p };
  if (revenus <= p + B.modeste) return { palier: 'modeste' as const, montant: B.minerval.modeste, plafond: p + B.modeste, suivant: p + B.modeste };
  if (revenus <= p + B.intermediaire) return { palier: 'intermediaire' as const, montant: B.minerval.intermediaire, plafond: p + B.intermediaire, suivant: p + B.intermediaire };
  return { palier: 'plein' as const, montant: B.minerval.plein, plafond: Infinity, suivant: Infinity };
}
/** Allocation d'études estimée (AGCF 10.2.2022 art. 5, 6, 8, 15 ; montants × coefficient d'indexation). */
export function allocationBe(o: { revenus: number; pac: number; niveau: 'sup' | 'sec'; logement: Logement | 'interne'; km?: number; abonnement?: boolean }) {
  const plafond = plafondBe(o.pac, o.niveau);
  if (o.revenus > plafond) return { eligible: false, plafond, depasse: r2(o.revenus - plafond), maximum: 0, k: 0, complement: 0, montant: 0 };
  const base = o.niveau === 'sup'
    ? B.baseMaxSup[(o.logement === 'interne' ? 'kot' : o.logement) as Logement]
    : (o.logement === 'interne' || o.logement === 'kot' || o.logement === 'kotAF' ? B.baseMaxSec.interne : B.baseMaxSec.externe);
  const maximum = r2(base * B.coef);
  const plancher = plancherBe(o.pac);
  const k = o.revenus <= plancher ? 1 : Math.round((plancher / o.revenus) * 100) / 100;
  const externe = o.niveau === 'sup' && (o.logement === 'externe' || o.logement === 'externeAF');
  const complement = externe && (o.km ?? 0) > B.distanceKm ? r0((B.baseComplDistance + (o.abonnement ? B.baseComplAbonnement : 0)) * B.coef) : 0;
  return { eligible: true, plafond, marge: r2(plafond - o.revenus), maximum, plancher, k, complement, montant: r0(maximum * k) + complement };
}

/* ---------------- Québec (Programme de prêts et bourses) ---------------- */
export type Ordre = 'fp' | 'preu' | 'tech' | 'univ' | 'cycles23';
/** Contribution de l'étudiant (brochure 2026-2027 §4.1) : revenus d'emploi, mois sans dépenses admises. */
export function contributionEtudiant(o: { revenus: number; moisSansDepenses: number; avecParents: boolean; aideAnPasse: boolean; resident?: boolean; nonResidentEte?: boolean }) {
  const rp = Q.revenuProtegeMois * o.moisSansDepenses;
  const base = r0(Math.min(o.revenus, Q.exBase * rp));
  const supp = o.avecParents ? r0(Math.min(Q.exSupp * o.revenus, Q.exSupp * rp)) : r0(Math.min(Q.exSuppSans * rp + Q.exSuppSans * o.revenus, Q.exSuppSansMax * rp));
  const excedent = Math.max(0, o.revenus - base - supp);
  const brute = r0(excedent * (o.aideAnPasse ? Q.taux : Q.tauxPremiere));
  const reduction = o.nonResidentEte ? r0(Math.min(o.moisSansDepenses, o.revenus / Q.revenuProtegeMois) * Q.reductionMois) : 0;
  return { revenuProtege: rp, exBase: base, exSupp: supp, excedent, brute, reduction, contribution: Math.max(0, brute - reduction) };
}
/** Contribution des parents (§4.2) : revenu total − 3 804 $ par autre enfant à charge, table progressive, ÷ enfants aux études. */
export function contributionParents(o: { revenu: number; monoparental: boolean; autresEnfants: number; enfantsEtudes?: number }) {
  const s = o.monoparental ? Q.tableMono : Q.tableCouple;
  const net = Math.max(0, o.revenu - Q.exEnfant * Math.max(0, o.autresEnfants));
  let c = 0;
  if (net > s[0]) {
    const tr = [s[0], s[1], s[2], s[3], Infinity];
    for (let i = 0; i < 4; i++) c += Math.max(0, Math.min(net, tr[i + 1]) - tr[i]) * Q.tableTaux[i];
  }
  const n = Math.max(1, Math.round(o.enfantsEtudes ?? 1));
  return { net, totale: r0(c), contribution: r0(c / n), seuil: s[0] + Q.exEnfant * Math.max(0, o.autresEnfants) };
}
/** Dépenses admises de base : subsistance × mois + matériel par période (4 mois) + droits de scolarité reconnus. */
export function depensesQc(o: { ordre: Ordre; mois: number; chezParents: boolean; droits: number }) {
  const periodes = Math.max(1, Math.round(o.mois / 4));
  const mat = (o.ordre === 'cycles23' ? Q.materiel.univ : Q.materiel[o.ordre]) * periodes;
  const sub = (o.chezParents ? Q.subsistance.parents : Q.subsistance.hors) * o.mois;
  const droits = Math.min(o.droits, Q.droitsMaxPeriode * periodes);
  return { subsistance: sub, materiel: mat, droits, total: sub + mat + droits };
}
/** Partage prêt / bourse (§5.1) : besoins = dépenses − contributions ; prêt d'abord, bourse pour le reste, plafonnée. */
export function pretBourse(o: { depenses: number; contributions: number; ordre: Ordre; mois: number }) {
  const besoins = Math.max(0, o.depenses - o.contributions);
  const pretMax = Q.pretMois[o.ordre] * o.mois;
  const pret = Math.min(besoins, pretMax);
  const bourse = Math.min(besoins - pret, Q.aideMax[o.ordre]);
  return { besoins, pretMax, pret, bourse, total: pret + bourse };
}
/** Remboursement (québec.ca) : intérêts des 6 mois, remise de 15 %, mensualité constante sur la durée choisie. */
export function remboursementQc(o: { dette: number; tauxPrefere: number; annees: number; remise: boolean; interetsPayes: boolean }) {
  const taux = o.tauxPrefere + Q.marge;
  const capital0 = o.remise ? o.dette * (1 - Q.remise) : o.dette;
  const interetsGrace = r2(capital0 * taux * Q.graceMois / 12);
  const capital = o.interetsPayes ? capital0 : capital0 + interetsGrace;
  const n = Math.max(1, Math.round(o.annees * 12)), i = taux / 12;
  const mensualite = i === 0 ? capital / n : (capital * i) / (1 - Math.pow(1 + i, -n));
  const total = mensualite * n + (o.interetsPayes ? interetsGrace : 0); // tout ce qui est payé après les études
  return { taux, remiseMontant: r2(o.dette - capital0), interetsGrace, capital: r2(capital), mensualite: r2(mensualite), mois: n, interets: r2(total - capital0), total: r2(total) };
}

/* ---------------- Suisse romande ---------------- */
export type Canton = 'GE' | 'VS' | 'FR';
export function maxCanton(c: Canton, tertiaire: boolean, enfants: number) {
  const x = P.ch[c];
  return { max: (tertiaire ? x.max3 : x.max2) + x.enfant * Math.max(0, enfants), min: x.min };
}
