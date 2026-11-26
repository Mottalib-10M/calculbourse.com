import type { Locale } from './routes';
const fr = {
  updatedOn: 'Mis à jour le', editorialPolicy: 'Politique éditoriale', contactLabel: 'Contact', reviewedBy: 'Relu par',
  skipToContent: 'Aller au contenu', mainNav: 'Navigation principale', breadcrumbLabel: 'Fil d’Ariane', breadcrumbHome: 'Accueil', menuOpen: 'Ouvrir le menu',
  faqTitle: 'Questions fréquentes', relatedCalculators: 'Pages et calculateurs liés', sourcesTitle: 'Sources', writtenBy: 'Rédigé par',
  asOf: 'Barèmes', lastUpdated: 'chiffres vérifiés le', footerValidated: 'Sources : arrêtés du 26 mars 2026 et circulaire du 13 février 2026 (France), arrêté du 10 février 2022 et décret-programme du 5 juin 2026 (Fédération Wallonie-Bruxelles), brochure 2026-2027 de l’Aide financière aux études (Québec), cités sur chaque page', footerBrowser: 'Sans inscription · sans e-mail ni téléphone · résultat immédiat · gratuit',
  footerDisclaimer: 'Site indépendant publié par Radif Partners. Nous ne sommes ni le CROUS, ni la Direction des allocations d’études, ni l’Aide financière aux études du Québec : nous ne déposons aucune demande, ne conseillons pas de cas individuels, ne vendons rien et ne touchons aucune commission. Les calculateurs appliquent les barèmes publiés pour 2026-2027 ; seule la décision de l’organisme compte. Les résultats sont des estimations.', footerPopular: '', notFound: 'Cette page n’existe pas.',
  readMore: 'Lire la suite',
};
const en: typeof fr = {
  updatedOn: 'Updated on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Checked by',
  skipToContent: 'Skip to content', mainNav: 'Main navigation', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'Frequently asked questions', relatedCalculators: 'Related pages and calculators', sourcesTitle: 'Sources', writtenBy: 'Written by',
  asOf: 'Scales for', lastUpdated: 'figures checked on', footerValidated: 'Sources: French orders of 26 March 2026 and circular of 13 February 2026, Wallonia-Brussels Federation order of 10 February 2022 and programme decree of 5 June 2026, Quebec Student Financial Assistance 2026-2027 brochure, cited on every page', footerBrowser: 'No account · no email or phone number · instant result · free',
  footerDisclaimer: 'Independent site published by Radif Partners. We are not the CROUS, the Belgian study-allowance office or Quebec Student Financial Assistance: we file no applications, give no individual advice, sell nothing and take no commission. The calculators apply the scales published for 2026-2027; only the body’s decision counts. Results are estimates only.', footerPopular: '', notFound: 'This page does not exist.',
  readMore: 'Read more',
};
export function t(lang: Locale) { return lang === 'en' ? en : fr; }
