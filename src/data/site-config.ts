/** Configuration centrale du site (générée par new-site.py). */
export const SITE_URL = "https://calculbourse.com";
export const SITE_NAMES: Record<string, string> = {"fr": "Calcul Bourse", "en": "Calcul Bourse"};
// Partie du nom affichée en couleur dans l'en-tête (RECETTE §10.3), « » pour aucune.
export const BRAND_ACCENT = "";
export const LANG_TAGS: Record<string, string> = {"fr": "fr-FR", "en": "en-FR"};
export const OG_LOCALES: Record<string, string> = {"fr": "fr_FR", "en": "en_GB"};
export const LOCALE_TAG = 'fr-FR';
export const CURRENCY = 'EUR';
export const YEAR = 2026;
/** Année de création du site — signal d'ancienneté (RECETTE §8.0). */
export const SITE_FOUNDED = '2026-11-26';
/** Date du dernier vrai changement du contenu, tirée de git par scripts/date-maj.mjs (MASTERFACTORY IV.8.2). */
export { date as LAST_UPDATED } from './date-maj.json';
export const AUTHOR_NAME = 'Radif Partners';
export const AUTHOR_ROLE: Record<string, string> = {"fr": "Éditeur de calculateurs indépendants des bourses d'études : bourse sur critères sociaux du CROUS, allocations d'études de la Fédération Wallonie-Bruxelles, minerval, prêts et bourses du Québec", "en": "Publisher of independent student-grant calculators: French CROUS need-based grants, Wallonia-Brussels Federation study allowances and tuition fees, Quebec loans and bursaries"};
export const AUTHOR_DESC: Record<string, string> = {"fr": "Radif Partners est un éditeur indépendant. Pour Calcul Bourse, il lit les arrêtés et la circulaire publiés au Journal officiel et au Bulletin officiel, l'arrêté du Gouvernement de la Communauté française sur les allocations d'études, le décret-programme de 2026 sur le minerval et la brochure de l'Aide financière aux études du Québec, puis en tire des calculateurs qui fonctionnent dans votre navigateur. Il n'est ni le CROUS, ni la Direction des allocations d'études, ni l'AFE, et ne dépose aucune demande.", "en": "Radif Partners is an independent publisher. For Calcul Bourse it reads the French ministerial orders and circular published in the Journal officiel and Bulletin officiel, the French Community government order on study allowances, the 2026 programme decree on tuition fees and the Quebec Student Financial Assistance brochure, and turns them into calculators that run in your browser. It is not the CROUS, the Belgian study-allowance office or Quebec's AFE, and files no applications."};
/** Sujets sur lesquels l'editeur est competent (schema.org knowsAbout). Ce sont les
 *  themes reellement traites par le site, pas une liste de mots-cles : un sujet
 *  declare ici sans page qui le couvre est une declaration fausse. */
export const KNOWS_ABOUT: Record<string, string[]> = {"fr": ["Bourse sur critères sociaux du CROUS", "Échelons et plafonds de ressources des bourses", "Allocations d'études de la Fédération Wallonie-Bruxelles", "Minerval dans l'enseignement supérieur en Belgique francophone", "Programme de prêts et bourses du Québec", "Remboursement du prêt étudiant au Québec"], "en": ["French CROUS need-based student grant", "French grant levels and income ceilings", "Wallonia-Brussels Federation study allowances", "Tuition fees (minerval) in French-speaking Belgium", "Quebec Loans and Bursaries Program", "Repaying a Quebec student loan"]};
export const CONTACT_EMAIL = "contact@calculbourse.com";
export const THEME_COLOR = '#1F3A93';
export const LOGO_SYMBOL = 'CB';
export const BING_VERIFY_CODE = '';
export const GOOGLE_VERIFY_CODE = '';
/** Régime : 'none' pour tous les sites (RECETTE §15.6, décision de l'éditeur du 2026-10-06) :
 *  aucun bandeau ; Clarity chargé en mode sans cookie (consentv2 denied) ; GA4 avec cookies si GA4_ID.
 *  'opt-in' / 'notice' ne servent plus qu'aux sites anciens qui les portent encore. */
export const CONSENT_MODE: 'opt-in' | 'notice' | 'none' = 'none';
/** Propriété Google Analytics 4 (décision de l'éditeur du 2026-10-17, RECETTE §15.6) : GA4 normal,
 *  avec cookies _ga / _ga_<ID> (390 jours), sans bandeau, publicité refusée. Créée par
 *  `seo-platform/scripts/create-ga4.ts accounts/372759688` (RECETTE §15.3, étape 15), puis
 *  pages légales régénérées : `python3 scripts/gen-legal-pages.py .`. Vide = pas de GA4. */
export const GA4_ID = 'G-Y1QHCX10C6';
/** Projet Microsoft Clarity (compte amradif), chargé sans cookie. Vide = aucune mesure. */
export const CLARITY_ID = 'zkwxdcpjax';
export const INDEXNOW_KEY = 'b70428d381c2cce7b7f5d9a4a9f9d1d9';

/* ------------------------------------------------------------------------- *
 * IDENTITÉ LÉGALE — À COMPLÉTER AVANT LA MISE EN LIGNE
 * Ces champs alimentent la mention légale du pays, la politique de confidentialité,
 * la page contact et le schema Organization. Un champ vide s'affiche en jaune
 * sur le site. Contrôle : `npm run check:legal`.
 * ------------------------------------------------------------------------- */
export interface LegalHosting { name: string; address: string; phone: string; url: string }
export interface LegalIdentity {
  entityName: string; legalForm: string; street: string; postalCode: string; city: string;
  country: string; phone: string; registerLabel: string; registerNumber: string;
  vatLabel: string; vatNumber: string; jurisdiction: string;
  supervisoryAuthority: string; supervisoryAuthorityUrl: string; hosting: LegalHosting;
}
export const LEGAL: LegalIdentity = {
  entityName: "Radif Partners",  // raison sociale (portefeuille : Radif Partners)
  legalForm: '',             // ex. entreprise individuelle, SASU, GmbH, eenmanszaak
  street: "49 rue du Ressort",
  postalCode: "63000",
  city: "Clermont-Ferrand",
  country: "France",
  phone: '',                 // ligne de contact publiée
  registerLabel: "SIREN",
  registerNumber: '',
  vatLabel: "TVA",
  vatNumber: '',             // laisser vide si non assujetti
  jurisdiction: "France",
  supervisoryAuthority: "Commission nationale de l'informatique et des libertés (CNIL)",
  supervisoryAuthorityUrl: "https://www.cnil.fr",
  hosting: { name: 'GitHub, Inc. (GitHub Pages)', address: '88 Colin P Kelly Jr Street, San Francisco, CA 94107, United States', phone: '', url: 'https://pages.github.com' },
};

/** Champs sans lesquels le site ne doit pas être mis en ligne. */
export const LEGAL_REQUIRED: Array<keyof LegalIdentity> = ['entityName', 'street', 'postalCode', 'city']; // legalForm vide à dessein, convention du portefeuille (2026-11-13)

/** Profils publics de l'auteur (schema.org sameAs). Laisser vide si aucun. */
export const AUTHOR_SAME_AS: string[] = [];

/** Rythme de revue éditoriale annoncé sur le site, en mois. */
export const REVIEW_CYCLE_MONTHS = 12;
