# Rapport de construction : calculbourse.com (site n° 25, bourses d'études FR, BE, QC, CH) — ÉTAT 2026-11-27 : correctifs D, D3, D4 portés, tour 02 NON VALIDÉ (7,33 / 7,33 / 6,67)

## Portage D + D3 + D4 (2026-11-27) — ce qui suit prime sur tout le reste
- Fusion trois voies, base banc-D `6bc88c2`, trame `_trame` HEAD (D4 compris). Seuls `MiniSim.tsx` (site : `cta`, `data-resume-haut`, navy-700) et `mini-specs.ts` (registre glob + cache `DEJA`) avaient des retouches ; le reste copié. Scripts D2 (check-charte, check-reste-autre-site, onglet-neuf, relever-statique) ajoutés à `check:statique`. D6 (libellé du repli) **non porté** : captures déjà dans la file du verrou.
- Specs : étape suivante sur les 11 outils, tirée des sources lues et calculée depuis le jour du lecteur (`_kit.ts` : `ensuiteFr`, `ensuiteFrRefus`, `ensuiteBe`, `ensuiteMinerval`, `ensuiteQc`) : DSE (31 mai, puis 31 décembre, bourse à partir du mois suivant le dossier complet après le 31 octobre ; réexamen 15 % avant le 1er mars), FWB (31 octobre, puis demande tardive jusqu'au 31 janvier 2027 aux seules conditions de la page « hors délai », 0800 11 869), minerval réduit = demande d'allocation (décret-programme art. 116, page minerval), AFE (en ligne, 30 jours après le dernier mois d'études), remboursement (avis à 6 mois, remise dans les 3 ans). `reponse` en mots simples (accueil, allocation, secondaire, droits, minerval) ; CROUS : le montant en gros, échelon en ligne ; Québec : bourse, prêt, aide totale, et dépenses − contributions = besoin dans « Détails ». Libellés neutres (« l'étudiant », « des parents ») ; aide du revenu pour la Belgique et le Québec ; `decisif` sur le handicap (droits). Phrase d'exemple « Léa » du paragraphe sous l'outil en `<!--ex-->` (exempleEnLigne). Intros neutres (accueil, CROUS, prêt et bourse, minerval) ; 3 chapeaux « terme : » réécrits (check-motcle).
- Nouvelle source lue le 27/11 : allocations-etudes.cfwb.be/hors-delai (+ introduire-ma-demande, page minerval) ; extrait dans `reports/sources-relecture/fwb-pages-2026-11-27.txt`, `params-2026.json` (`beHorsDelai`, `beIntroduire`, `frDse`, `qcAfe`, `be.telTardif`).
- Contrôles : build OK, tsc 0, vitest 183/183, `check:statique` EXIT 0 (commit e87a2dc). `check-puis-captures.sh` EXIT 0 (check:navigateur vert, 0 erreur JS, 77 images). Vu : valeurs tapées en haut, bon résultat (1 454 € ; « Pas d'allocation, mais un minerval réduit à 374 € » ; « Minerval réduit : 374 €, sur demande » ; bourse 6 866 $ / prêt 3 144 $), étape suivante visible, boutons enfoncés.
- Tour 02 (`reports/test-naif-2026-11-27-tour02`) : 8/8/7, 7/7/6, 7/7/7 → 7,33 / 7,33 / 6,67 ; `check-test-naif.py` : 1 défaut (Utilité < 7). Aucune correction après le tour. Reproche principal : après le 31 octobre, le minerval réduit est affiché en gros alors que, sans demande faite, l'étudiant paiera le minerval plein. Détail : `synthese.md`.
- Défauts de factory : (1) `ensuiteFigee` (tests/trame-2026-11-27.test.ts) et `renverseurs` comptent un montant mis dans `reponse` comme une « réponse » : un montant qui varie avec un choix oblige à `memeEnsuite` ou `decisif` ; (2) `exempleEnLigne` échappe un texte sans marqueur, que `Clamp` échappe une 2e fois (double échappement de « & ») : contourné dans ContentPage ; (3) une étape suivante datée « depuis aujourd'hui » est calculée au build puis au client : écart d'hydratation possible le jour d'une échéance (shortcut noté dans `_kit.ts`) ; (4) la page voisine ajoutée aux cas `--neuf` est « À propos » (peu utile au testeur).

## Construction du 2026-11-26 (historique)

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

## Relecture du 2026-11-26 (avant les tests)

Chaque source a été rouverte le 2026-11-26 (WebFetch ; PDF lus en texte avec pypdf, extraits gardés dans `reports/sources-relecture/`). Plan de test : `reports/PLAN-TEST.md`.

### Confirmé sur le texte officiel
- **Plafonds CROUS, 144 valeurs (18 × 8)** : identiques à l'annexe de l'arrêté du 26.3.2026 (NOR ESRS2603209A, JORF n° 85 du 10.4.2026, texte n° 46), relue en entier sur https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000053788150 (WebFetch passe, curl reste à 403). Aucune seconde source ne reproduit le tableau : service-public.gouv.fr (F12214, « Vérifié le 10 avril 2026 ») renvoie à l'arrêté ; la page etudiant.gouv.fr essayée répond 404.
- **Taux** : 8 montants sur 10 mois, 8 sur 12 mois, outre-mer 300 € et 360 €, versement anticipé avant le 25 août, mérite 900 €, mobilité 400 € par mois : arrêté du 26.3.2026 (NOR ESRS2603204A), https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000053788130. Les 8 montants sur 10 mois et les 300 € sont aussi sur service-public.gouv.fr F12214.
- **Circulaire du 13.2.2026** (NOR ESRS2604201C, BO n° 9 du 26.2.2026, PDF lu en texte) : points d'éloignement (30, 250, 3 500, 13 000 km), 2 et 4 points par enfant, 4 points handicap ou aidant, 7 droits dont 5 en licence, 60 / 120 / 180 crédits, 1er mars au 31 mai, 31 octobre, 31 décembre, 12 mensualités (3 ou 4 points d'éloignement, réfugiés, sans condition de ressources), réexamen à 15 % avant le 1er mars, 3 aides au mérite, 10 mois de mobilité, exclusions, droits supplémentaires.
- **FWB** : 6 plafonds du supérieur + 7 044,17 €, 6 plafonds du secondaire + 6 907,27 €, 1 260,81 €, revenus 2024 / avertissement 2025, codes 1030, 1032, 1034/1036, 1043, acompte 50 €, 30 jours (pages « enseignement supérieur » et « enseignement secondaire ») ; 90 € à 6 000 €, 150 % (page « montant ») ; 1er juillet au 31 octobre 2026, tardive jusqu'au 31 janvier 2027 (accueil) ; minerval 0 / 374 / 835 / 1 194 € (page minerval).
- **AGCF du 10.2.2022** (PDF lu en entier) : maxima art. 5, planchers art. 6 §2, coefficient K, 120 € + 50 € au-delà de 20 km (art. 8), 940,90 € (art. 7), indexation art. 14, arrondi art. 15.
- **Décret-programme du 5.6.2026** (PDF) : art. 116 (1 194, 835, 374 €, indexation dès 2027-2028, hausse plafonnée à 3 %, arrondi à l'euro inférieur), art. 119 (boursiers), art. 120 (4 175 €), art. 123 (8 000 et 17 000 € pour 2026-2027).
- **Québec, brochure 2026-2027** (PDF lu en texte) : 663 et 1 416 $, matériel 236 / 236 / 268 / 511 $, droits limités à 6 000 $ par période, prêts 259 / 284 / 393 / 518 $, revenu protégé 1 800 $, exemptions 30 %, 5 %, 35 %, 70 %, taux 50 % et 40 %, réduction 380 $, 3 804 $ par enfant, deux tables parents, 18 415 et 23 033 $, limites d'endettement, exemple de Gabriel (11 850, 437, 3 144, 8 269 $).
- **Québec.ca** : taux préférentiel + 0,50 % et avis 6 mois après les études (page mise à jour le 17.11.2026) ; remise de 15 %, 3 ans (14.5.2026) ; différé 6 mois, 60 mois, moins de 10 ans (21.5.2025).
- **Suisse** : Genève LBPE art. 22 et 13 (12 000, 16 000, 4 000, 500 F, 6 mois) ; Valais OBPE 416.100, version du 1.7.2023, art. 7, 8, 32 ; Fribourg RBPE 44.11, version du 17.8.2026, art. 9 et 10 (lus par l'API des recueils, la page publique étant vide sans JavaScript) ; Vaud : 31 août et 30 septembre.

### Corrigé
- **Mensualité du prêt québécois** : l'outil affichait 136,72 $ et le tableau de la même page 133,39 $ pour le même exemple (intérêts des 6 mois payés dans l'un, capitalisés dans l'autre). Le tableau suit maintenant l'outil.
- **Dates dépassées** : le site disait « demande avant le 31 octobre 2026 » sans rien d'autre. Ajouté dans les outils et les textes : demande tardive FWB jusqu'au 31 janvier 2027 sous conditions ; en France, dernière date le 31 décembre 2026.
- **Allocation spéciale des très bas revenus (AGCF art. 6 §3)** : sous le minimum imposable, l'arrêté remplace le calcul par une allocation spéciale plus élevée. L'outil ne la calcule pas et ne le disait que dans une FAQ : note ajoutée sous le résultat (supérieur et secondaire). La phrase « sous un plancher, on touche ce maximum » est retirée.
- **Québec** : la note sous le résultat dit aussi que la réduction pour emploi d'été n'est pas comptée ; l'exemption de 35 % n'est plus donnée à un étudiant autonome qui vit chez ses parents.
- Numéro de loi « 44.11 » changé en « 44,11 » par `typo-nbsp` : libellé réécrit (RBPE).
- « à plus de 3 500 km » devient « à 3 500 km ou plus » ; « enfant à charge … ou reçoit une pension déduite » remplacé par le texte de la circulaire (rattaché fiscalement).
- Année du libellé d'âge lue dans les paramètres ; phrase sur les droits supplémentaires réécrite ; exemple de Léa (« resterait à l'échelon 1 » au lieu de « passerait à l'échelon 1 »).

### Retiré (absent des sources lues)
- « Le CROUS verse chaque mensualité au début du mois » et « avec un rappel » (deux endroits, français et anglais).
- « en ligne ou sur formulaire papier » (demande du secondaire FWB).

### Lecture du HTML : défauts corrigés
- Sigles du premier écran : « FWB » et « AFE » remplacés par des mots (bouton « Belgique francophone », liens directs, signature sous l'outil, menu Québec).
- Accueil : le champ « enfants à charge » s'affichait avant le choix du pays.
- Libellés : « Ordre d'enseignement », « année d'attribution », « Coefficient K (plancher ÷ revenus) », « reconnu par la CDAPH » réécrits en mots simples.
- Accueil : tableau des trois cantons, étapes du calcul québécois, quatre intertitres (aussi pour `check-regles` : l'accueil avait 67 % de blocs en commun avec nordicestatecalc.com, construit le même jour ; 54 % après).
- Les 13 pages anglaises portent « Results are estimates only. » en fin de pied de page : la phrase se lit bien.

### Reste à relire par un humain
- **Âge de 28 ans** : la circulaire dit « au 1er janvier de l'année d'inscription », service-public.gouv.fr dit « au 1er septembre de l'année des études ». Le site suit la circulaire.
- **Coefficient FWB 1,34** : toujours déduit (quatre rapports recalculés : 1,3400). Les montants restent affichés comme estimation avec la raison. L'allocation spéciale indexée dépasserait 6 000 € avec ce coefficient : indice que tous les montants ne suivent pas le même coefficient.
- **Minimum imposable FWB** : valeur non lue, donc allocation spéciale non calculée (dite à l'écran).
- **Québec** : taux préférentiel 4,5 % et droits de scolarité 3 000 $ restent des hypothèses, dites à l'écran ; enfants à charge de l'étudiant et autres revenus non comptés, dit sous le résultat.
- **Vaud, Berne, Neuchâtel, Jura** : barèmes non lus, aucun montant affiché.
- « Le dossier se dépose avant le bac et avant l'admission » : déduit des dates (31 mai), pas écrit tel quel dans les sources lues.
- Liens Legifrance : 403 pour `check-sources`, à ouvrir à la main.

### Contrôles après relecture
- `npm run build` : 42 pages. `npx vitest run` : 126 sur 126. `npm run check:statique` : sortie 0, toutes les sous-vérifications à 0 (sources : 24, dont 2 bloquées aux robots).

### Défauts de factory nouveaux
6. `scripts/typo-nbsp.mjs:147` (DOT_DECIMAL) : un numéro de recueil de lois (« 44.11 ») est pris pour une décimale et passe à la virgule dans les pages françaises.
7. `scripts/check-regles.py:110` : la règle « trame » compare aux voisins construits le même jour ; un site à 0 à la construction passe à « à revoir » dès qu'un voisin est construit, sans rien changer.
8. Pied de page : « Barèmes 2026 » alors que le site porte sur 2026-2027 (libellé de la trame, `P.year`).

## Reprise du test (2026-11-27) : état exact
- Code testé : commit 2657f9b (`src/` inchangé depuis). Passage `check-puis-captures.sh` du 26/11 à 23:57 (après le correctif a9fa674 de `captures.mjs`) : sortie 0, 120 images, 0 erreur JS, découpe faite. Le passage précédent (`passage-tour01.log`, contraste de la ligne « Calcul direct ») avait échoué ; corrigé au commit 2657f9b.
- Captures relues (écrans « -1 » des cas 10 à 13, suite du cas 10, menu) : haut de page, valeurs tapées visibles, résultats conformes au PLAN-TEST (0 bis / 1 454 € ; Au-dessus du plafond ; 374 € ; bourse 6 866 $).
- `version.txt` = 2657f9b écrit dans `test-naif-2026-11-26-tour01/`.
- Testeurs lancés un par un (opus) après libération de la limite de sous-agents.
- **Résultat : validé** (`check-test-naif.py` : 0 défaut). Notes Clarté / Facilité / Utilité : parent 45 ans 7/7/8, étudiant 24 ans 7/7/7, senior 61 ans 7/7/7 ; moyennes 7,0 / 7,0 / 7,3. Aucune note sous 6 ; marge nulle sur Clarté et Facilité.
- Reproches principaux (non retenus pour ce tour, consigne : un seul tour) : aucune date ni démarche sous les résultats France et Québec, et le 31 octobre 2026 dépassé sans le dire ; le gros libellé (« 0 bis », « Au-dessus du plafond ») passe avant le montant ; le site parle à l'étudiant et non au parent, avec un revenu à taper non défini pour la Belgique et le Québec. Détail : `reports/test-naif-2026-11-26-tour01/synthese.md`.

## Tour 03 (2026-11-27 soir) : reprise après la chute du tour 02
- Commit testé : 65e2387. D5 (argent d'abord, test 27d) et D6 (« Affiner le calcul : N autres données », test 27e) portés par fusion trois voies (base `_trame` d85355f) ; conflit de MiniSim résolu en gardant le contraste navy-700 du site.
- **Belgique** (cause de la chute) : champ décisif en boutons « Demande d'allocation d'études faite pour 2026-2027 » (Non par défaut) sur l'accueil et la page minerval. Sans demande, la réponse en gros est « Sans demande : minerval plein, 1 194 € », la ligne dessous « Avec la demande … 374 € ». Source : décret-programme du 5.6.2026, art. 116 (art. 12/2 §1 : 1 194 € ; §3 : la condition modeste ne se prend en compte que sur la demande commune à l'allocation) ; page minerval FWB (« il est nécessaire d'introduire une demande d'allocation d'études », décision par courrier, 30 jours pour payer). Demande faite : « Minerval réduit : 374 € », étape « décision par courrier, 30 jours pour payer ». Page allocation : « Pas d'allocation ; minerval réduit à 374 € avec la demande, sinon 1 194 € ». « Plafond du ménage » → « Plafond de l'allocation d'études » (allocation, secondaire, accueil) ; détail minerval « Plafond de revenus du minerval réduit ».
- **Étape FWB tardive** : phrases courtes, essentiel d'abord (délai passé ; tardive jusqu'au 31.1.2027 dans 4 cas ; formulaire 0800 11 869 ; lien « Les 4 cas »). Source : page « hors délai » (fwb-pages-2026-11-27.txt).
- **France** : après le 31 octobre, l'étape suivante dit en argent ce que coûte le retard : « Dossier complet ce mois-ci : bourse versée de décembre à juin, 7 mensualités sur 10, soit 1 017,80 € au lieu de 1 454 €. Chaque mois de retard en plus coûte 145,40 €. » Source : circulaire du 13.2.2026, II.2 (droit ouvert à compter du mois suivant le dossier complet, sans rétroactivité) ; 10 mensualités (arrêté), de septembre à juin (texte déjà publié du site, F12214). « Dont étudiants dans le supérieur » → « Parmi ces autres enfants, combien font des études supérieures ? » ; « Échelon (de 0 bis, le plus bas, à 7) » ; « Points de charge (comptés sur la distance et les enfants à charge) ».
- **Québec** : ligne « Contribution attendue des parents (déduite de l'aide) » dans le résultat (3e ligne, règle des 3 lignes respectée).
- Règle D5 : `droits` a `lignesLibres` (aucun montant) ; `remboursement` : taux du prêt dans Détails.
- Contrôles : build, vitest 194/194 (+2 tests : mensualités restantes, minerval avec/sans demande), tsc 0, check:statique sortie 0. Passage sous verrou (`passage-tour03.log`) : sortie 0, 77 images, 0 erreur JS. Écrans des 3 cas relus : conformes au PLAN-TEST (tour 03).
- Testeurs : 3 lancés un par un (opus), rapports dans `reports/test-naif-2026-11-27-tour03/`.
- **Résultat tour 03 : validé** (`check-test-naif.py` : 0 défaut). Notes C / F / U : Nathalie 8/8/8, Théo 7/8/7, Gilles 8/7/8 ; moyennes 7,67 / 7,67 / 7,67 (tour 02 : 7,33 / 7,33 / 6,67). Arrêt après le tour, aucune correction. Reproches restants : `reports/test-naif-2026-11-27-tour03/synthese.md`.
- Défaut de factory : le geste `cliquer` sur un bouton déjà choisi (valeur par défaut) est signalé « écran inchangé » ; sans effet sur le test, mais le champ reste annoncé comme valeur d'exemple tant qu'il n'est pas changé.
