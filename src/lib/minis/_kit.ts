/** Petits outils communs aux mini-simulateurs (fichier ignoré par le registre : préfixe « _ »). */
import { formatMoney, formatNumber, formatPercent, displayDate } from '../format';
import { money } from '../monnaie';
import { P } from '../engine/params';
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
