# Rapport de construction : calculbourse.com (site n° 25, bourses d'études FR, BE, QC, CH) — 2026-11-26

**Recommandation : GO.** Le site est construit et commité en local. Avant la mise en ligne, il faut relire les paramètres marqués ci-dessous et refaire le SERP dans Chrome.

## Domaines
- Préféré : **calculbourse.com**, libre, passé vierge.
- Autres : montantbourse.com et bourseoupret.com, libres, passé vierge.
- Détail : `reports/DOMAINES.md`. Aucun achat.

## Pages
- 42 pages construites, dont 26 indexables (13 en français, 13 en anglais) :
  - 11 pages de contenu par langue (accueil pilier + 10 pages outil) ;
  - 2 pages embed, en noindex ;
  - les pages de service.
- Volume page par page : non mesuré (vague sans KP).
- Suisse : pas de page propre (aucune requête mesurée). Elle est traitée dans l'outil de l'accueil (GE, VS, FR) et dans le pilier.

## Contrôles
- `npm run build` : OK, 42 pages ; check-snippets conforme.
- `npx vitest run` : 126 tests verts sur 126.
- `npm run check:statique` : code de sortie 0. Toutes les sous-vérifications sont à 0 : check-code, snippets, typo, legal, seo (26 pages), unique (0 paire proche), trame (41 pages, 0 à corriger), liens (45 pages, 0 cible morte), sources, simulateurs (22), hreflang (26), anglais, portefeuille (0 copie, 0 lien, 59 sites comparés), cookies, droits, regles, motcle (0 sur 22). Remarque : Legifrance répond 403 aux robots, les liens JORF sont donc à vérifier à la main.

## Paramètres sourcés (`src/data/params-2026.json`, URL dans `sources`)
- **France** :
  - plafonds 18 × 8 et taux (arrêtés du 26.3.2026, JORF du 10.4.2026) ;
  - points, âges, droits, ECTS, dates DSE, mérite, mobilité (circulaire du 13.2.2026).
- **FWB** :
  - plafonds supérieur et secondaire 2026-2027, dates, acompte (site de la Direction des allocations d'études) ;
  - minerval à 0 / 374 / 835 / 1 194 € et paliers +8 000 / +17 000 € (décret-programme du 5.6.2026) ;
  - maxima, planchers et coefficient K (AGCF du 10.2.2022).
- **Québec** :
  - brochure « Une aide à votre portée 2026-2027 » : subsistance, matériel, prêt par mois, contributions, table parents, aide maximale, limites d'endettement, exemple de Gabriel (reproduit au dollar près) ;
  - pages Québec.ca : remboursement, remise de 15 %, remboursement différé.
- **Suisse** : maximums et minimums de GE, VS et FR (lois et règlements cantonaux lus en entier) ; délais de VD (page lue).

## À relire avant la mise en ligne
- **Coefficient FWB 1,34** : déduit des plafonds officiels. Montants d'allocation présentés comme une estimation, méthode dite. L'arrêté d'indexation 2026-2027 n'a pas été lu.
- **Tableau des plafonds CROUS** : à relire sur le PDF du JORF n° 85 (lu deux fois par WebFetch, Legifrance renvoie 403 à curl).
- **Montant minimum imposable FWB** (AGCF art. 6 §3) : non modélisé, signalé dans l'outil.
- **Québec** :
  - taux préférentiel = saisie de l'utilisateur (4,5 % dans l'exemple, hypothèse) ;
  - enfants de l'étudiant et autres revenus : non modélisés ;
  - droits de scolarité de l'exemple (3 000 $) : hypothèse.
- **Non lus** : barèmes de Vaud, Berne (ordonnance), Neuchâtel et Jura, et l'Accord intercantonal (edk.ch refuse curl). Non affichés en montants.

## Ce qui reste (hors de cette vague)
- Testeurs naïfs, captures, `check:navigateur` (Playwright), Chrome : SERP géolocalisé FR, BE, CH, QC et vérification des pages.
- KP page par page.
- Achat du domaine (lot de 15), déploiement, DNS, GA4, puis `gen-legal-pages.py` à relancer avec le GA4.

## Défauts de factory rencontrés
1. **Icônes non générées** :
   - où : `_trame/new-site.py:180` ;
   - cause : le script n'écrit que `favicon.svg` et `logo.svg`. Il ne génère pas `favicon.ico` ni `apple-touch-icon.png`, et ne dit pas de lancer `scripts/gen-icons.mjs` ;
   - effet : check-trame signale « favicon déclarée mais absente du build » sur 27 pages ;
   - correction ici : `node scripts/gen-icons.mjs`.
2. **Pages légales laissées en place** :
   - où : `scripts/gen-legal-pages.py` (`main`, vers la ligne 800) ;
   - cause : sans GA4_ID, le script sort sans rien écrire. Les pages légales copiées d'un site modèle (ici en espagnol ou en anglais) restent donc en place ;
   - correction ici : `--force`.
3. **Disclaimer non reconnu** :
   - où : `scripts/check-trame.py:113` (regex DISCLAIMER) ;
   - cause : « Results are estimates. » n'est pas reconnu, il faut « estimates only » ;
   - correction ici : la phrase du pied de page a été reformulée.
5. **Contrôle du mot-clé absent de la construction** :
   - où : `package.json` ;
   - cause : `check-motcle` n'est lancé que par `check:statique`, pas par le build. Il a fait échouer le premier passage (17 pages sur 22) ;
   - correction ici : le terme du titre a été ajouté au premier H2 et à l'introduction.
4. **Codes fiscaux pris pour des montants** :
   - où : `src/content/content.test.ts` (contrôle « aucun nombre ≥ 100 en dur ») ;
   - cause : les codes de l'avertissement-extrait de rôle (1030, 1032…) sont lus comme des montants ;
   - correction ici : les codes sont passés dans les paramètres (`be.codesPac`).
