import { describe, it, expect } from 'vitest';
import * as M from './index';
describe('France — bourse sur critères sociaux 2026-2027', () => {
  it('points de charge', () => {
    expect(M.ptsDistance(29)).toBe(0); expect(M.ptsDistance(30)).toBe(1); expect(M.ptsDistance(249)).toBe(1); expect(M.ptsDistance(250)).toBe(2); expect(M.ptsDistance(13000)).toBe(4);
    expect(M.points({ km: 120, autres: 1 })).toBe(3);
    expect(M.points({ km: 0, autres: 2, autresSup: 1 })).toBe(6);
  });
  it('échelon aux bornes des plafonds (0 point)', () => {
    expect(M.echelon(35086, 0)).toBe(0); expect(M.echelon(35087, 0)).toBe(-1);
    expect(M.echelon(23850, 0)).toBe(1); expect(M.echelon(265, 0)).toBe(7); expect(M.echelon(266, 0)).toBe(6);
    expect(M.echelon(101347, 17)).toBe(0);
  });
  it('exemple de Léa : 30 000 €, 3 points → échelon 1, 2 163 €', () => {
    const b = M.bourseFr(30000, { km: 120, autres: 1 });
    expect(b.pts).toBe(3); expect(b.nom).toBe('1'); expect(b.annuel).toBe(2163); expect(b.mensualite).toBe(216.3); expect(b.marge).toBe(1800);
  });
  it('3 points d’éloignement : 12 mensualités', () => {
    const b = M.bourseFr(10000, { km: 4000, autres: 0 });
    expect(b.ete).toBe(true); expect(b.mois).toBe(12);
  });
  it('droits et crédits', () => {
    expect(M.droitsFr({ age: 19, premiere: false, droitsUtilises: 2, ects: 50, licence: true }).ectsOk).toBe(false);
    expect(M.droitsFr({ age: 28, premiere: true, droitsUtilises: 0, ects: 0, licence: true }).ageOk).toBe(false);
    expect(M.droitsFr({ age: 19, premiere: false, droitsUtilises: 5, ects: 300, licence: true }).restants).toBe(0);
  });
});
describe('Belgique — FWB 2026-2027', () => {
  it('plafonds et minerval', () => {
    expect(M.plafondBe(0)).toBe(28181.07); expect(M.plafondBe(6)).toBeCloseTo(73696.61, 2);
    expect(M.minervalBe(28181.07, 0).montant).toBe(0); expect(M.minervalBe(28181.08, 0).montant).toBe(374);
    expect(M.minervalBe(36181.08, 0).montant).toBe(835); expect(M.minervalBe(45181.08, 0).montant).toBe(1194);
  });
  it('coefficient : plafonds de l’arrêté × 1,34 = plafonds publiés', () => {
    expect(Math.round(21030.65 * M.P.be.coef * 100) / 100).toBe(28181.07);
  });
  it('allocation estimée de Léa (kot, AF, 2 PAC, 30 000 €)', () => {
    const a = M.allocationBe({ revenus: 30000, pac: 2, niveau: 'sup', logement: 'kotAF' });
    expect(a.eligible).toBe(true); expect(a.k).toBe(0.28); expect(a.montant).toBe(Math.round(3852.60 * 1.34 * 0.28));
  });
  it('sous le plancher : maximum', () => {
    expect(M.allocationBe({ revenus: 3000, pac: 0, niveau: 'sec', logement: 'externe' }).k).toBe(1);
  });
});
describe('Québec — exemples de la brochure 2026-2027', () => {
  it('contribution de Gabriel 437 $ et d’Éric 1 651 $', () => {
    expect(M.contributionEtudiant({ revenus: 5750, moisSansDepenses: 4, avecParents: true, aideAnPasse: true, nonResidentEte: true }).contribution).toBe(437);
    expect(M.contributionEtudiant({ revenus: 5750, moisSansDepenses: 4, avecParents: true, aideAnPasse: true }).contribution).toBe(1651);
  });
  it('contribution de Francis 240 $ (sans contribution des parents, 1re demande)', () => {
    expect(M.contributionEtudiant({ revenus: 15000, moisSansDepenses: 8, avecParents: false, aideAnPasse: false }).contribution).toBe(240);
  });
  it('parents d’Éric : 75 000 $, un autre enfant → 0 $', () => {
    expect(M.contributionParents({ revenu: 75000, monoparental: false, autresEnfants: 1 }).contribution).toBe(0);
    expect(M.contributionParents({ revenu: 120000, monoparental: false, autresEnfants: 0 }).contribution).toBe(11150);
  });
  it('Gabriel : prêt 3 144 $, bourse 8 269 $ ; Éric : 3 144 $ et 5 355 $', () => {
    expect(M.pretBourse({ depenses: 11850, contributions: 437, ordre: 'univ', mois: 8 })).toMatchObject({ pret: 3144, bourse: 8269 });
    expect(M.pretBourse({ depenses: 10150, contributions: 1651, ordre: 'univ', mois: 8 })).toMatchObject({ pret: 3144, bourse: 5355 });
  });
  it('remboursement : remise de 15 % et mensualité', () => {
    const r = M.remboursementQc({ dette: 10000, tauxPrefere: 0.055, annees: 10, remise: true, interetsPayes: true });
    expect(r.remiseMontant).toBe(1500); expect(r.taux).toBeCloseTo(0.06); expect(r.mensualite).toBeCloseTo(94.37, 1);
  });
});
describe('tour 03 : retard France, minerval sans demande', async () => {
  const { moisRestants } = await import('../minis/_kit');
  const minerval = (await import('../minis/minerval')).default('fr');
  it('mensualités restantes : complet en novembre → décembre à juin (7), en décembre → 6, été (12) → 9', () => {
    expect(moisRestants('2026-11-27', 10)).toBe(7); expect(moisRestants('2026-12-10', 10)).toBe(6); expect(moisRestants('2026-11-27', 12)).toBe(9);
  });
  it('minerval : réduit seulement avec la demande, sinon plein tarif en gros', () => {
    const v = { rev: 58000, pac: 3, etu: 0 };
    const r = (d: number) => minerval.run({ ...v, demande: d }).reponse?.replace(/\s/g, ' ');
    expect(r(1)).toBe('Sans demande : minerval plein, 1 194 €');
    expect(r(2)).toBe('Minerval réduit : 374 €');
  });
});
