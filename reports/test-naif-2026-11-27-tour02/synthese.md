# Synthèse — test naïf tour 02 — calculbourse.com (commit e87a2dc, correctifs D, D3, D4 portés, 2026-11-27)

Un seul tour, aucune correction après le tour (brief de portage D). Chaque ligne est donc « non retenu pour ce tour » ;
la raison dit « à corriger » quand le défaut est réel. Chaque persona est arrivée sur SA page (`--neuf=fr-FR / fr-BE / fr-CA`),
puis l'accueil et une page voisine. Testeurs neufs (opus), lancés un par un.

| Testeur | Persona | Clarté | Facilité | Utilité |
|---|---|---|---|---|
| 1 | Nathalie, 45 ans, Clermont-Ferrand (CROUS, 38 500 €, 180 km, 2 autres enfants) | 8 | 8 | 7 |
| 2 | Théo, 24 ans, Liège (accueil Belgique puis minerval, 58 000 €, 3 à charge) | 7 | 7 | 6 |
| 3 | Gilles, 61 ans, Trois-Rivières (prêts et bourses, 98 000 $) | 7 | 7 | 7 |
| **Moyenne** | | **7,33** | **7,33** | **6,67** |

Tour 01 : 7,0 / 7,0 / 7,33. Seuil (aucune note < 6, chaque moyenne ≥ 7) : **non atteint** (Utilité 6,67).

## Difficultés

| Difficulté | Testeurs | Décision | Raison |
|---|---|---|---|
| Belgique : le gros titre « minerval réduit à 374 € » alors que le délai normal est passé ; rien ne dit qu'à défaut de demande on paie le minerval plein (1 194 €) | 2 | non retenu pour ce tour (un seul tour) | à corriger : après le 31 octobre, réponse « 374 € seulement avec une demande d'allocation ; sinon 1 194 € » (décret-programme art. 116 et page minerval, déjà lus) |
| France : l'étape suivante dit le retard mais pas son effet sur le montant (bourse à partir du mois suivant le dossier complet) | 1 | non retenu pour ce tour | à corriger : montant restant estimé (mensualités restantes) quand la demande est faite après le 31 octobre |
| Étape suivante FWB : une phrase de huit lignes (conditions de la demande tardive) | 2 | non retenu pour ce tour | à corriger : conditions en liste courte, détail derrière le lien « Les conditions » |
| Québec : la contribution des parents (4 370 $) n'est que dans « Détails » ; échéance « 30 jours après le dernier mois » difficile à situer | 3 | non retenu pour ce tour | à corriger : ligne « Contribution attendue des parents » dans le résultat ; ne pas inventer de date |
| Deux plafonds belges (52 564,10 € allocation, 60 564,10 € minerval) non reliés | 2 | non retenu pour ce tour | à corriger : libellés « plafond de l'allocation » / « plafond du minerval réduit » |
| Jargon : « échelon 0 bis », « points de charge » (non détaillés), « dossier social étudiant », « Dont étudiants dans le supérieur », « autonome », « période », « AFE » | 1, 3 | non retenu pour ce tour | à corriger : mots simples dans le repli et les détails |
| Libellé du repli « (valeurs d'exemple) » qui fait croire que le résultat est un exemple | 1 | non retenu pour ce tour | correctif D6 de la factory (« Affiner le calcul : N autres données ») non porté : captures déjà dans la file du verrou |
| Hypothèse « aide l'an passé : Oui » posée sans le dire ; revenus d'emploi « sur l'année » ambigus | 3 | non retenu pour ce tour | à corriger : aide sous le champ, d'après la brochure |
| Accueil : texte et bloc France en premier même après « Belgique » ou sur un téléphone québécois ; exemple « Léa » non présenté | 2, 3 | non retenu pour ce tour | à corriger : présenter Léa en une ligne ; ordre des blocs selon le pays choisi |
| Aide du revenu belge différente entre l'accueil et la page minerval | 2 | non retenu pour ce tour | à corriger : même aide (sans les revenus de l'étudiant et de ses frères et sœurs) |
| Suisse sur l'accueil mais absente du menu | 1, 2 | non retenu pour ce tour | à corriger : mention Suisse au menu |
| Identité visuelle française (logo tricolore, « établi en France ») qui fait douter en Belgique et au Québec | 2, 3 | non retenu pour ce tour | décision de marque laissée à l'éditeur |
| Rappel en haut de l'outil Québec sans le prêt | 3 | non retenu pour ce tour | à corriger : « Bourse … · Prêt … » dans la ligne de rappel |
