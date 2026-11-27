# Plan de test : calculbourse.com (site n° 25)

## Tour 03 (D5, D6 et reproches du tour 02, 2026-11-27) — ce qui suit prime sur le reste du plan

- Nouveau champ décisif en boutons (Belgique, accueil et minerval) : « Demande d’allocation d’études faite pour 2026-2027 » Non / Oui ; geste `cliquer=fieldset:has(legend:has-text("faite pour")) [data-choix="1"]` (Non : le cas de Théo).
- Commande : celle du tour 02 avec `tour03` pour dossier, et le clic « Non » après les revenus belges.
- Attendu :
  1. CROUS : gros chiffre **1 454 €** ; échelon « 0 bis » avec « (de 0 bis, le plus bas, à 7) » ; repli « Affiner le calcul : 3 autres données » ; étape suivante : délai du 31 mai passé ; si la demande n’est pas faite, reçue jusqu’au 31 décembre ; dossier complet en novembre : décembre à juin, 7 mensualités sur 10, **1 017,80 €** au lieu de 1 454 € ; chaque mois de retard coûte 145,40 €.
  2. Accueil, Belgique, demande Non : **« Sans demande : minerval plein, 1 194 € »** ; plafond de l’allocation d’études 52 564,10 € ; « Avec la demande : minerval 2026-2027 » 374 € ; étape : délai passé, tardive jusqu’au 31 janvier 2027 dans 4 cas, 0800 11 869. Minerval, demande Non : **« Sans demande : minerval plein, 1 194 € »**, « Avec la demande d’allocation (condition modeste) » 374 €.
  3. Québec : **6 866 $** ; prêt 3 144 $ ; aide totale 10 010 $ ; contribution attendue des parents 4 370 $ (ligne du résultat).

## Tour 02 (portage D, 2026-11-27) — ce qui suit prime sur la suite du plan

- Choix en boutons : `[data-boutons] [data-choix=<valeur>]`, visés par la légende du groupe : pays = `fieldset:has(legend:has-text("Pays des études")) [data-choix="2"]` (1 France, 2 Belgique francophone, 3 Québec, 4 Suisse romande).
- Un départ par persona, dans sa langue et son fuseau (`--neuf=fr-FR`, `fr-BE`, `fr-CA`) ; le parcours ne passe pas par « / » ; captures.mjs ajoute l'accueil et une page voisine à chaque cas.
- Commande :

```
bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh --sans-statique \
  ~/Documents/GitHub/a-publier/Mottalib-10M/calculbourse.com auto \
  ~/Documents/GitHub/a-publier/Mottalib-10M/calculbourse.com/reports/test-naif-2026-11-27-tour02/captures \
  --langue=fr-FR --site=calculbourse.com \
  --neuf=fr-FR '/fr/simulateur-bourse-crous/|taper=#outil-echelon-rbg=38500|taper=#outil-echelon-km=180|taper=#outil-echelon-autres=2' \
  --neuf=fr-BE '/fr/|cliquer=fieldset:has(legend:has-text("Pays des études")) [data-choix="2"]|taper=#outil-accueil-rev=58000|taper=#outil-accueil-enfants=3' '/fr/minerval/|taper=#outil-minerval-rev=58000|taper=#outil-minerval-pac=3' \
  --neuf=fr-CA '/fr/pret-et-bourse/|taper=#outil-pretbourse-droits=3800|taper=#outil-pretbourse-emploi=6000|taper=#outil-pretbourse-parents=98000|taper=#outil-pretbourse-autres=0'
```

- Attendu (moteur inchangé, écran porté au correctif D) :
  1. CROUS : gros chiffre « Bourse sur l’année » **1 454 €** ; par mois 145,40 € ; échelon 0 bis ; étape suivante : délai du 31 mai passé, dossier social étudiant reçu jusqu’au 31 décembre 2026 sur messervices.etudiant.gouv.fr, bourse à partir du mois qui suit le dossier complet.
  2. Accueil, Belgique : **« Pas d’allocation, mais un minerval réduit à 374 € »** ; plafond du ménage 52 564,10 € ; étape suivante : minerval réduit pas automatique (demande d’allocation d’études), délai du 31 octobre passé, demande tardive jusqu’au 31 janvier 2027 aux seules conditions de la page « hors délai », 0800 11 869. Minerval : **« Minerval réduit : 374 €, sur demande »**, même étape.
  3. Québec : gros chiffre « Bourse (non remboursable) » **6 866 $** ; prêt 3 144 $ ; aide totale 10 010 $ ; détails : dépenses − contributions = besoin ; étape suivante : demande en ligne, 30 jours après le dernier mois d’études.
- Exemple de la page : la phrase « Exemple : … Léa … » du paragraphe sous l’outil disparaît à la première saisie.

## Plan du tour 01 (historique)

Relu le 2026-11-26. Rien de ce plan n'a été lancé (Playwright et captures interdits pendant la relecture) : les sélecteurs sont lus dans le HTML construit, pas essayés.

## Réglages

- Dossier : `~/Documents/GitHub/a-publier/Mottalib-10M/calculbourse.com`
- Port : **6525** (`npm run build && npm run preview`, soit `http://127.0.0.1:6525`)
- `--site=calculbourse.com`
- Deux langues, donc deux passages : `--langue=fr-FR` (pages sous `/fr/`) puis `--langue=en-GB` (pages sous `/en/`).

## Gestes de capture

- Champ chiffré : `taper=#<id>=<valeur>`. Les id sont `outil-<outil>-<champ>`, y compris sur l'accueil (`outil-accueil-rev`, `outil-accueil-revCad`, `outil-accueil-enfants`).
- Choix (pays, canton, logement, oui / non) : des boutons dans un `fieldset[data-boutons]`. Geste : `cliquer=[data-boutons] button:has-text("<libellé>")`. Quand plusieurs groupes ont « Oui » et « Non », viser le groupe par sa légende : `cliquer=fieldset:has(legend:has-text("chez vos parents")) button:has-text("Oui")`.
- Accueil : aucun pays n'est réglé d'avance. Tant qu'aucun n'est cliqué, l'outil affiche « Faites votre choix pour voir le résultat. » et aucun champ. Les champs `rev`, `revCad`, `enfants` n'existent qu'après le clic sur le pays.
- Pages à verdict (`allocation-etudes`, `bourse-etudes-secondaire`, `bourse-criteres-sociaux`, accueil) : avec les valeurs d'exemple, le verdict est remplacé par « Indiquez vos propres données pour voir la réponse. » ; il apparaît dès qu'une valeur est tapée.
- Les données facultatives sont dans le repli « Modifier les autres données » : `ouvrir=<css>` avant d'y taper. Les trois cas ci-dessous n'en ont pas besoin.
- Les replis du texte : la capture « -replis » les ouvre.

Champs par page (français et anglais, mêmes id) :

| Page | Champs |
|---|---|
| `/fr/` | boutons pays ; `outil-accueil-rev` (France, Belgique), `outil-accueil-revCad` (Québec), `outil-accueil-enfants` ; boutons canton (Suisse) |
| `/fr/simulateur-bourse-crous/` | `outil-echelon-rbg`, `outil-echelon-km`, `outil-echelon-autres` ; repli : `outil-echelon-sup`, 2 groupes oui / non |
| `/fr/allocation-etudes/` | `outil-allocation-rev`, `outil-allocation-pac`, `outil-allocation-etu` ; boutons logement (4) |
| `/fr/minerval/` | `outil-minerval-rev`, `outil-minerval-pac`, `outil-minerval-etu` |
| `/fr/bourse-etudes-secondaire/` | `outil-secondaire-rev`, `outil-secondaire-pac` ; boutons externe / interne |
| `/fr/pret-et-bourse/` | boutons études (5), `outil-pretbourse-mois`, oui / non « chez vos parents », `outil-pretbourse-droits`, `outil-pretbourse-emploi`, `outil-pretbourse-parents`, `outil-pretbourse-autres` |
| `/fr/pret-etudiant-quebec/` | `outil-remboursement-dette`, `outil-remboursement-taux`, `outil-remboursement-ans` ; oui / non remise de dette |

## Commande (français)

```
bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh \
  ~/Documents/GitHub/a-publier/Mottalib-10M/calculbourse.com 6525 \
  ~/Documents/GitHub/a-publier/Mottalib-10M/calculbourse.com/reports/test-naif-AAAA-MM-JJ \
  --langue=fr-FR --site=calculbourse.com \
  / /fr/simulateur-bourse-crous/ /fr/bourse-crous/ /fr/allocation-etudes/ /fr/minerval/ /fr/pret-et-bourse/ /fr/pret-etudiant-quebec/ \
  --neuf '/fr/simulateur-bourse-crous/|taper=#outil-echelon-rbg=38500|taper=#outil-echelon-km=180|taper=#outil-echelon-autres=2' \
  --neuf '/fr/|cliquer=[data-boutons] button:has-text("Belgique francophone")|taper=#outil-accueil-rev=58000|taper=#outil-accueil-enfants=3' '/fr/minerval/|taper=#outil-minerval-rev=58000|taper=#outil-minerval-pac=3' \
  --neuf '/fr/pret-et-bourse/|taper=#outil-pretbourse-droits=3800|taper=#outil-pretbourse-emploi=6000|taper=#outil-pretbourse-parents=98000|taper=#outil-pretbourse-autres=0'
```

Passage anglais : mêmes gestes, `--langue=en-GB`, chemins `/en/crous-grant-calculator/`, `/en/` puis `/en/belgium-tuition-fee-minerval/`, `/en/quebec-loans-and-bursaries/` ; le bouton s'appelle « French-speaking Belgium ». Les personas anglophones lisent l'anglais (parent expatrié, étudiant international).

## Un cas par persona

Chaque résultat attendu est calculé par le moteur du site (`src/lib/engine`) sur `src/data/params-2026.json` : à comparer à la capture avant de lancer les testeurs.

### 1. Cœur de cible, 45 ans : la bourse du CROUS de sa fille

Salariée à Clermont-Ferrand, trois enfants. L'aînée entre en première année à Lyon, à 180 km ; les deux autres sont au collège et au lycée. Sa question : « avec nos 38 500 €, a-t-elle droit à une bourse, et de combien ? »

- Page : `/fr/simulateur-bourse-crous/`
- Tapé : revenu brut global = 38 500 ; distance = 180 ; autres enfants à charge = 2.
- Attendu : « Échelon » = **0 bis**.
  - Bourse sur l'année : 1 454 €
  - Par mois (10 mensualités) : 145,40 €
  - Points de charge : 5
  - Revenu en plus avant de changer d'échelon : 16 069 €
  - Détails : baisse de revenu qui ferait monter d'un échelon : 1 389 €
- Sous le résultat : le lien « Montant par échelon → ».

### 2. Pressé, 24 ans : son minerval à Liège

Étudiant en master à Liège, vit chez ses parents avec deux frères et sœurs. Sa question : « je paie combien de minerval cette année ? »

- Écran 1, `/fr/` : clic sur « Belgique francophone », revenus = 58 000, enfants à charge = 3.
  - Attendu : « Allocation d'études » = **Au-dessus du plafond** ; plafond pour votre ménage 52 564,10 € ; minerval 2026-2027 **374 €** ; demande avant le 31 octobre 2026 ; demande tardive, sous conditions : 31 janvier 2027.
- Écran 2, `/fr/minerval/` : revenus = 58 000, personnes à charge = 3.
  - Attendu : « Minerval 2026-2027 » = **374 €** ; palier « condition modeste » ; revenus maximum pour ce palier 60 564,10 € ; marge 2 564,10 €.
- Sous le résultat : le lien « Allocation d'études (supérieur) → ».
- À dire aux testeurs : les captures sont prises après le 31 octobre 2026, la période normale de demande est close ; le site le dit (demande tardive).

### 3. Senior méfiant, 61 ans : le prêt et la bourse de son fils au Québec

Technicien à Trois-Rivières, bientôt à la retraite, lit le français. Son fils unique étudie à l'université à Montréal, en appartement, huit mois par an, et a gagné 6 000 $ l'été. Le ménage déclare 98 000 $. Sa question : « combien le gouvernement lui prête-t-il, combien lui donne-t-il, et qu'attend-on de nous ? »

- Page : `/fr/pret-et-bourse/`
- Tapé : droits de scolarité = 3 800 ; revenus d'emploi = 6 000 ; revenu total des parents = 98 000 ; autres enfants à charge = 0. Le reste est l'exemple (université 1er cycle, 8 mois, hors du domicile).
- Attendu : « Bourse » = **6 866 $**.
  - Prêt : 3 144 $
  - Dépenses admises : 16 150 $
  - Votre contribution : 1 770 $
  - Contribution des parents : 4 370 $
  - Détails : subsistance 11 328 $, matériel scolaire 1 022 $, droits retenus 3 800 $, prêt maximal 3 144 $
- Note attendue sous le résultat : calcul sans enfant à charge, sans pension alimentaire, sans autres revenus, sans la réduction pour emploi d'été.
- Sous le résultat : le lien « Remboursement du prêt → ».

## Points à relire sur les captures avant de lancer les testeurs

- L'en-tête tient-il sur une ligne à 1 024 px (trois rubriques, bascule de langue) ?
- Accueil : avant le clic sur un pays, aucun champ ne doit être visible.
- `/fr/allocation-etudes/` : le bandeau « Estimation : … × 1,34 » et la note sur l'allocation spéciale des très bas revenus sont-ils lisibles sans faire défiler ?
- `/fr/echelon-bourse/` : le tableau à 9 colonnes devient-il des fiches sur téléphone ?
- `/fr/pret-etudiant-quebec/` : la mensualité de l'outil (136,72 $) est-elle la même que la colonne « Sans remise » du tableau ?
