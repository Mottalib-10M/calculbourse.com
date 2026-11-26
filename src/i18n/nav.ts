import { route, type Locale } from './routes';
import { PAGES, pageById } from '../lib/guides';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<Locale, Record<string, string>> = {
  fr: { home: 'Quelle bourse dans mon pays', method: 'Méthode et sources', about: 'À propos', widget: 'Intégrer le calculateur', contact: 'Contact', editorial: 'Politique éditoriale', privacy: 'Confidentialité', terms: 'Mentions légales', cookies: 'Cookies' },
  en: { home: 'Which grant in my country', method: 'Method and sources', about: 'About', widget: 'Embed the calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' },
};
export const label = (id: string, lang: Locale) => CORE[lang][id] ?? pageById(id)?.[lang].nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
// Trame 2026-11-25 (§17.9) : menu par situation du lecteur, ≤ 7 rubriques, libellés courts (en-tête à 1 024 px).
const SITUATIONS: Array<{ fr: [string, string]; en: [string, string]; ids: string[] }> = [
  { fr: ['France', 'Bourse du CROUS : échelon, montant, droits'], en: ['France', 'CROUS grant: level, amount, entitlement'], ids: ['simulateur-bourse-crous', 'bourse-crous', 'echelon-bourse', 'bourse-criteres-sociaux', 'bourse-etudiant'] },
  { fr: ['Belgique', 'Allocation d’études et minerval (FWB)'], en: ['Belgium', 'Study allowance and tuition fee (FWB)'], ids: ['allocation-etudes', 'minerval', 'bourse-etudes-secondaire'] },
  { fr: ['Québec', 'Prêts et bourses du gouvernement'], en: ['Quebec', 'Government loans and bursaries'], ids: ['pret-et-bourse', 'pret-etudiant-quebec'] },
];
export const navCategories = (lang: Locale): Array<NavCategory & { sub: string }> => SITUATIONS.map((s) => ({ label: s[lang][0], sub: s[lang][1], links: s.ids.filter((id) => pageById(id)).map((id) => link(id, lang)) })).filter((c) => c.links.length);
// Toutes les pages du contenu sont dans le menu (une page oubliée ferait échouer le test du site).
export const pagesHorsMenu = () => PAGES.filter((p) => !SITUATIONS.some((s) => s.ids.includes(p.id))).map((p) => p.id);
export const navDirect = (_lang: Locale): NavLink[] => [];
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang), { label: lang === 'fr' ? 'Le site' : 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
