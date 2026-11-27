# Synthèse — test naïf tour 03 — calculbourse.com (commit 65e2387, D5 et D6 portés, reproches du tour 02 traités, 2026-11-27)

Un seul tour, aucune correction après le tour (consigne de la mission). Chaque ligne est donc « non retenu pour ce tour » ;
la raison dit « à corriger » quand le défaut est réel. Chaque persona est arrivée sur SA page (`--neuf=fr-FR / fr-BE / fr-CA`),
puis l'accueil et une page voisine. Testeurs neufs (opus), lancés un par un.

| Testeur | Persona | Clarté | Facilité | Utilité |
|---|---|---|---|---|
| 1 | Nathalie, 45 ans, Clermont-Ferrand (CROUS, 38 500 €, 180 km, 2 autres enfants) | 8 | 8 | 8 |
| 2 | Théo, 24 ans, Liège (accueil Belgique puis minerval, 58 000 €, 3 à charge, demande non faite) | 7 | 8 | 7 |
| 3 | Gilles, 61 ans, Trois-Rivières (prêts et bourses, 98 000 $) | 8 | 7 | 8 |
| **Moyenne** | | **7,67** | **7,67** | **7,67** |

Tour 02 : 7,33 / 7,33 / 6,67 (non validé). Tour 01 : 7,0 / 7,0 / 7,33. Seuil (aucune note < 6, chaque moyenne ≥ 7) : **atteint**.

## Difficultés

| Difficulté | Testeurs | Décision | Raison |
|---|---|---|---|
| France : l'étape suivante suppose le dossier non fait ; pas de « rien à faire si le dossier est déjà déposé » | 1 | non retenu pour ce tour (un seul tour) | à corriger : deux phrases courtes, dossier fait / pas fait (ou champ décisif comme en Belgique) |
| France : pas de « oui, droit à une bourse » explicite au-dessus du montant | 1 | non retenu pour ce tour | à voir : `reponse` « Oui : 1 454 € sur l'année » ; le montant en gros suffit à 2 testeurs sur 3 |
| « Points de charge 5 » non détaillés ; doute sur 1 point pour 180 km | 1 | non retenu pour ce tour | à corriger : détail des points (distance, enfants) dans Détails, d'après la circulaire (30-249 km = 1 point) |
| « 0 bis » encore flou malgré « (de 0 bis, le plus bas, à 7) » | 1 | non retenu pour ce tour | à corriger : « 0 bis : le premier niveau de bourse » |
| Belgique : aucun verdict « vous n'avez droit à rien cette année » ; « Avec la demande : 374 € » donne un faux espoir après le délai | 2 | non retenu pour ce tour | à corriger : après le 31 octobre, ligne « Si la demande avait été faite avant le 31 octobre : 374 € » ; ne pas promettre la tardive hors des 4 cas |
| Deux plafonds belges (52 564,10 € allocation, 60 564,10 € minerval réduit) toujours non reliés ; « Marge » incomprise | 2 | non retenu pour ce tour | à corriger : « Vous êtes 2 564,10 € sous le plafond du minerval réduit » |
| Libellés différents entre accueil et minerval (parents / ménage, enfants / personnes à charge) ; « Autres étudiants du supérieur » sans aide | 2 | non retenu pour ce tour | à corriger : mêmes mots, aide du champ d'après l'art. 116 §2 |
| Aide du champ revenu mélangeant France et Belgique sur l'accueil | 2 | non retenu pour ce tour | à corriger : aide propre au pays choisi |
| Québec : « Contribution attendue des parents » : à qui, quand ? | 3 | non retenu pour ce tour | à corriger seulement d'après la brochure (montant pris en compte dans le calcul, pas versé au gouvernement) |
| Québec : « aide l'an passé : Oui » posé sans le dire, dans le repli | 3 | non retenu pour ce tour | à corriger : champ décisif hors du repli, sans valeur d'avance |
| Québec : rappel en haut sans le prêt ni la part des parents ; « pour l'année » absent | 3 | non retenu pour ce tour | à corriger : « Bourse … · Prêt … » dans la ligne de rappel ; « sur l'année » dans les libellés |
| Québec : échéance « 30 jours après le dernier mois d'études » difficile à situer ; « autonome (…) » liste de codes ; « l'exemple est une hypothèse » après saisie | 3 | non retenu pour ce tour | à corriger : mots simples ; aide sans le mot « exemple » |
| Logo tricolore et « établi en France » sur des pages Belgique et Québec | 2, 3 | non retenu pour ce tour | décision de marque laissée à l'éditeur |
| « Pour Léa, notre exemple » non présentée ; paragraphe CROUS sous un résultat belge | 1, 2 | non retenu pour ce tour | structure de l'accueil : maquette d'abord |
| Suisse sur l'accueil mais absente du menu ; menu « Simulateur d'échelon » vs titre « Simulateur de bourse CROUS » | 1 | non retenu pour ce tour | à corriger : libellés du menu |
| Pages France qui citent « ni l'administration belge, ni celle du Québec » | 1 | non retenu pour ce tour | à voir : phrase de la trame (signature), commune aux pages |
