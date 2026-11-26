import { localeDe } from './format';
/** Montant en dollars canadiens ou en francs suisses, au format de la langue de la page (« 3 144 $ », « $3,144 »). */
export const money = (n: number, cur: 'CAD' | 'CHF' | 'EUR', d: number, lang: string) => { const fr = !lang.startsWith('en'); return new Intl.NumberFormat(fr && cur === 'CAD' ? 'fr-CA' : localeDe(lang), { style: 'currency', currency: cur, currencyDisplay: fr ? 'narrowSymbol' : 'symbol', minimumFractionDigits: d, maximumFractionDigits: d }).format(n); };
