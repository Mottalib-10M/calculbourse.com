/**
 * Accueil (page pilier « bourse d'études ») : texte autour de l'outil « quelle bourse dans mon pays ».
 * Tous les montants, plafonds et dates viennent de params (H.P) ou du moteur (H.M).
 */
import type { PageText, Helpers } from '../lib/guide-types';
import type { SourceKey } from '../lib/engine/params';

const ex = (H: Helpers) => {
  const P = H.P, v = P.exemple.valeurs, M = H.M;
  const fr = M.bourseFr(v.revenuEur, { km: v.distance, autres: v.autresEnfants });
  const be = M.allocationBe({ revenus: v.revenuEur, pac: v.enfants, niveau: 'sup', logement: 'kotAF' });
  const mv = M.minervalBe(v.revenuEur, v.enfants);
  const dep = M.depensesQc({ ordre: 'univ', mois: v.mois, chezParents: false, droits: v.droitsScolarite });
  const ce = M.contributionEtudiant({ revenus: v.revenuEmploi, moisSansDepenses: 12 - v.mois, avecParents: true, aideAnPasse: true });
  const cp = M.contributionParents({ revenu: v.revenuCad, monoparental: false, autresEnfants: v.autresEnfants });
  const qc = M.pretBourse({ depenses: dep.total, contributions: ce.contribution + cp.contribution, ordre: 'univ', mois: v.mois });
  const ge = M.maxCanton('GE', true, 0), vs = M.maxCanton('VS', true, 0), fg = M.maxCanton('FR', true, 0);
  return { P, v, fr, be, mv, qc, ge, vs, fg };
};

const fr: PageText = {
  slug: '',
  nav: 'Quelle bourse dans mon pays',
  card: 'Bourse d’études en France, en Belgique, au Québec et en Suisse romande : plafonds, montants et dates 2026-2027.',
  title: 'Bourse d’études 2026-2027 : France, Belgique, Québec, Suisse',
  description: 'Bourse d’études 2026-2027 : bourse du CROUS, allocation d’études et minerval en Belgique, prêts et bourses au Québec, bourses cantonales suisses, en ligne.',
  h1: 'Bourse d’études 2026-2027 : à quoi avez-vous droit ?',
  intro: 'Parent ou étudiant, choisissez le pays des études et tapez le revenu des parents : l’outil dit si une bourse d’études est possible, combien elle peut rapporter et quoi faire ensuite.',
  resume: (H) => {
    const { P, fr: f, be, qc } = ex(H);
    return `Une bourse d’études se demande là où vous étudiez, et chaque pays francophone a sa règle. En France, la bourse sur critères sociaux du CROUS compare le revenu brut global ${P.fr.revenusAnnee} de vos parents à un barème qui dépend de vos points de charge, puis paie de ${H.eur(P.fr.taux[0])} à ${H.eur(P.fr.taux[7])} par an selon l’échelon. En Fédération Wallonie-Bruxelles, l’allocation d’études va de ${H.eur(P.be.montantMin)} à ${H.eur(P.be.montantMax)} sous un plafond qui dépend des personnes à charge, et elle fixe aussi le minerval, de zéro à ${H.eur(P.be.minerval.plein)}. Au Québec, l’Aide financière aux études calcule vos besoins, dépenses admises moins contributions, et les couvre d’abord par un prêt, puis par une bourse. En Suisse, chaque canton a sa loi, avec des maximums de l’ordre de ${H.chf(P.ch.GE.max3)} par an au tertiaire. Pour Léa, notre exemple, cela donne ${H.eur(f.annuel)} en France, environ ${H.eur(be.montant)} en Belgique et ${H.cad(qc.bourse)} de bourse au Québec.`;
  },
  body: (H) => {
    const { P, v, fr: f, be, mv, qc, ge, vs, fg } = ex(H);
    return `<h2>Les quatre systèmes côte à côte</h2>
${H.table(['', 'France', 'Belgique (FWB)', 'Québec', 'Suisse romande'], [
  ['Organisme', 'CROUS', 'Direction des allocations d’études', 'Aide financière aux études', 'Office cantonal des bourses'],
  ['Revenus regardés', `Revenu brut global ${P.fr.revenusAnnee} des parents`, `Revenus ${P.be.revenusAnnee} du ménage`, 'Revenu total de l’année précédente, parents et étudiant', 'Budget familial calculé par le canton'],
  ['Montant', `${H.eur(P.fr.taux[0])} à ${H.eur(P.fr.taux[7])} par an`, `${H.eur(P.be.montantMin)} à ${H.eur(P.be.montantMax)}, en une fois`, 'Prêt puis bourse selon les besoins', `Jusqu’à ${H.chf(ge.max)} par an (tertiaire, GE, VS, FR)`],
  ['Demande', `${H.date(P.fr.dseDebut)} – ${H.date(P.fr.dseFin)}`, `${H.date(P.be.demandeDebut)} – ${H.date(P.be.demandeFin)}`, 'En ligne, avant ou pendant l’année d’attribution', 'Selon le canton'],
  ['Exemple de Léa', `Échelon ${f.nom} : ${H.eur(f.annuel)}`, `Environ ${H.eur(be.montant)}, minerval ${H.eur(mv.montant)}`, `Prêt ${H.cad(qc.pret)}, bourse ${H.cad(qc.bourse)}`, 'Selon le budget du canton'],
], 'Année 2026-2027, barèmes officiels cités sur chaque page', ['l', 'l', 'l', 'l', 'l'])}
<p>Léa a 19 ans, entre en deuxième année d’études supérieures à ${H.num(v.distance)} km de chez ses parents, qui vivent en couple avec un autre enfant, lycéen. Revenu du foyer : ${H.eur(v.revenuEur)} en France et en Belgique, ${H.cad(v.revenuCad)} au Québec. C’est le même exemple sur tout le site, pour que les chiffres se comparent.</p>
<h2>France : la bourse sur critères sociaux</h2>
<p>La bourse du CROUS repose sur deux arrêtés publiés chaque printemps. Le premier fixe les plafonds de revenus : un tableau de ${H.num(P.fr.ptsMax + 1)} lignes de points de charge et de huit échelons. Le second fixe le montant de chaque échelon. Les points viennent de la distance entre le domicile familial et l’établissement, des autres enfants à charge et d’un handicap reconnu. Vous êtes à l’échelon le plus élevé dont le plafond n’est pas dépassé ; au-dessus du plafond de l’échelon 0 bis, rien. Le ${H.a('simulateur-bourse-crous', 'simulateur d’échelon')} fait ce calcul, le ${H.a('echelon-bourse', 'barème inverse')} montre jusqu’à quel revenu chaque échelon reste acquis.</p>
<h3>Ce que la bourse rapporte</h3>
<p>La bourse est versée en ${H.num(P.fr.mensualites)} mensualités ; douze pour les étudiants qui ont trois ou quatre points d’éloignement, les réfugiés et ceux qui sont dispensés de condition de ressources. ${H.a('bourse-crous', 'Le montant par échelon')} va de ${H.eur(P.fr.taux[0])} à ${H.eur(P.fr.taux[7])} par an. Deux aides s’ajoutent pour les boursiers : ${H.a('bourse-etudiant', 'l’aide au mérite')} de ${H.eur(P.fr.merite)} pour une mention très bien au bac, et l’aide à la mobilité internationale de ${H.eur(P.fr.mobiliteMois)} par mois à l’étranger.</p>
<h3>Âge, années de bourse et crédits</h3>
<p>Au-delà des revenus, la ${H.src('frCirculaire', 'circulaire du 13 février 2026')} pose des ${H.a('bourse-criteres-sociaux', 'conditions de parcours')} : moins de ${H.num(P.fr.ageMax1re)} ans pour une première demande, ${H.num(P.fr.droitsMax)} années de bourse au plus, et des crédits ECTS à valider pour garder la bourse à partir de la troisième année. Le dossier social étudiant se dépose du ${H.date(P.fr.dseDebut)} au ${H.date(P.fr.dseFin)}, avant même d’avoir les résultats du bac ou l’admission.</p>
<h2>Belgique : allocation d’études et minerval en Fédération Wallonie-Bruxelles</h2>
<p>Pour l’enseignement en français en Belgique, la Direction des allocations d’études de la Fédération Wallonie-Bruxelles examine les revenus ${P.be.revenusAnnee} de toutes les personnes de la composition de ménage, sauf ceux de l’étudiant et de ses frères et sœurs. Le plafond dépend des personnes à charge : ${H.eur(P.be.supPlafonds[0], 2)} sans personne à charge dans le supérieur, ${H.eur(P.be.supPlafonds[2], 2)} avec deux. Chaque autre étudiant du supérieur dans le ménage compte une personne à charge de plus.</p>
<h3>Le montant de l’allocation</h3>
<p>Le montant suit l’arrêté du 10 février 2022 : un maximum selon que l’étudiant vit chez ses parents ou en kot et touche ou non des allocations familiales, multiplié par un coefficient qui baisse quand les revenus montent. L’${H.a('allocation-etudes', 'outil de l’allocation d’études')} donne une estimation ; la ${H.a('bourse-etudes-secondaire', 'bourse du secondaire')} suit la même logique avec des plafonds plus bas.</p>
<h3>Le minerval, fixé par la même demande</h3>
<p>Depuis la rentrée 2026, la demande d’allocation fixe aussi le ${H.a('minerval', 'minerval')} : zéro pour un boursier, ${H.eur(P.be.minerval.modeste)} en condition modeste, ${H.eur(P.be.minerval.intermediaire)} en condition intermédiaire, ${H.eur(P.be.minerval.plein)} sinon. Il faut donc introduire une demande, du ${H.date(P.be.demandeDebut)} au ${H.date(P.be.demandeFin)}, même pour un simple minerval réduit.</p>
<h2>Québec : le Programme de prêts et bourses</h2>
<ol><li>On additionne les dépenses admises : frais de subsistance, matériel scolaire, droits de scolarité.</li><li>On retire votre contribution et celle de vos parents.</li><li>Le reste est versé d’abord en prêt, jusqu’à un montant fixé par mois d’études.</li><li>Ce qui dépasse le prêt est versé en bourse, qui ne se rembourse pas.</li></ol>
<p>L’Aide financière aux études additionne les dépenses admises pour l’année d’attribution : ${H.cad(P.qc.subsistance.hors)} par mois d’études hors du domicile parental, ${H.cad(P.qc.subsistance.parents)} chez les parents, du matériel scolaire par période et les droits de scolarité. Elle retire votre contribution, sur vos revenus d’emploi au-delà d’un revenu protégé, et celle de vos parents, nulle jusqu’à ${H.cad(P.qc.tableCouple[0])} de revenu pour un couple. Le reste est couvert d’abord par un prêt, ${H.cad(P.qc.pretMois.univ)} par mois au 1er cycle universitaire, puis par une bourse. Le ${H.a('pret-et-bourse', 'calcul prêt et bourse')} le refait pour votre cas.</p>
<p>Le prêt se rembourse à l’institution financière six mois après la fin des études, au taux préférentiel plus ${H.pct(P.qc.marge, 1)}. Une ${H.a('pret-etudiant-quebec', 'remise de dette')} de ${H.pct(P.qc.remise, 0)} récompense ceux qui ont eu une bourse chaque année et ont fini leur programme dans le délai prévu.</p>
<h2>Suisse romande : une loi par canton</h2>
<p>En Suisse, les bourses relèvent des cantons. Les textes de Genève, du Valais et de Fribourg prévoient des maximums annuels comparables : ${H.chf(ge.max)} au tertiaire à Genève, ${H.chf(vs.max)} en Valais, ${H.chf(fg.max)} à Fribourg, moins au secondaire II, avec ${H.chf(P.ch.GE.enfant)} de plus par enfant à charge de l’étudiant. Le montant réel dépend d’un budget familial que le canton calcule selon ses propres normes ; sous ${H.chf(P.ch.GE.min)} (Genève, Valais) ou ${H.chf(P.ch.FR.min)} (Fribourg), aucune bourse n’est versée. Les délais diffèrent : six mois après la rentrée à ${H.src('chGE', 'Genève')}, du 1er juillet au 31 décembre en ${H.src('chVS', 'Valais')} pour l’année ou le semestre d’automne, jusqu’à deux mois avant la fin des cours à ${H.src('chFR', 'Fribourg')}. Dans le ${H.src('chVD', 'canton de Vaud')}, la demande vise le 31 août pour le gymnase et l’apprentissage, le 30 septembre pour les hautes écoles. Neuchâtel, le Jura et le Jura bernois ont leurs propres règles, non reprises ici.</p>
${H.table(['Canton', 'Maximum au tertiaire', 'Maximum au secondaire II', 'Pas de bourse sous', 'Délai'], (['GE', 'VS', 'FR'] as const).map((c) => [{ GE: 'Genève', VS: 'Valais', FR: 'Fribourg' }[c], H.chf(P.ch[c].max3), H.chf(P.ch[c].max2), H.chf(P.ch[c].min), P.ch[c].delai.fr]), 'Maximums par an, hors supplément par enfant à charge de l’étudiant')}
<h2>Ce qu’il faut préparer, partout</h2>
<ul>
<li>L’avis d’impôt ou l’avertissement-extrait de rôle des parents de l’année de référence : revenus ${P.fr.revenusAnnee} en France et en Belgique pour 2026-2027.</li>
<li>La composition du foyer : enfants à charge, autres étudiants, séparation des parents.</li>
<li>L’inscription ou la préinscription dans l’établissement.</li>
<li>Des coordonnées bancaires (IBAN) pour le versement.</li>
</ul>
<p>Déposez la demande sans attendre d’avoir tous les justificatifs : en France comme en Belgique, une demande tardive fait perdre des mois de bourse, et le minerval réduit ou nul ne s’obtient qu’avec une demande en cours.</p>
<h2>Le calendrier 2026-2027, pays par pays</h2>
${H.table(['Date', 'Pays', 'Ce qui se passe'], [
  [H.date(P.fr.dseDebut), 'France', 'Ouverture du dossier social étudiant'],
  [H.date(P.fr.dseFin), 'France', 'Fin de la période normale de dépôt'],
  [H.date(P.be.demandeDebut), 'Belgique (FWB)', 'Ouverture des demandes d’allocation d’études, qui fixent aussi le minerval'],
  [H.date(P.fr.versementAnticipe), 'France', 'Dossier et inscription complets : la mensualité de septembre arrive fin août'],
  [H.date(P.fr.dossierComplet), 'France', 'Dossier complet : les mensualités de septembre et d’octobre restent dues'],
  [H.date(P.be.demandeFin), 'Belgique (FWB)', 'Fin de la période normale de demande'],
  [H.date(P.fr.derniereDemande), 'France', 'Plus aucune demande de bourse pour l’année'],
  [H.date(P.be.demandeTardive), 'Belgique (FWB)', 'Fin des demandes tardives, admises dans certains cas'],
], 'Circulaire du 13 février 2026 et site de la Direction des allocations d’études', ['l', 'l', 'l'])}
<p>Au Québec, la demande se fait en ligne pour l’année d’attribution qui commence en septembre ; en Suisse, chaque canton fixe son délai (voir plus haut) ; le Valais, par exemple, accepte aussi jusqu’au 30 avril les demandes pour le seul semestre de printemps.</p>
<h2>Les erreurs qui coûtent une bourse</h2>
<ul>
<li><strong>Attendre les résultats ou l’admission.</strong> En France, le dossier social étudiant se dépose avant le bac et avant l’admission ; un dossier complet après le ${H.date(P.fr.dossierComplet)} fait perdre les premières mensualités.</li>
<li><strong>Se croire trop riche sans calculer.</strong> Le plafond français dépend des points de charge : avec ${H.num(v.distance)} km et un autre enfant, Léa a ${H.num(f.pts)} points et reste boursière à ${H.eur(v.revenuEur)}. En Belgique, un ménage au-dessus du plafond peut encore payer un minerval réduit.</li>
<li><strong>Oublier un enfant à charge.</strong> Un frère ou une sœur dans le supérieur compte double en France (${H.num(P.fr.ptsEnfantSup)} points au lieu de ${H.num(P.fr.ptsEnfant)}) et ajoute une personne à charge en Belgique.</li>
<li><strong>Ne pas signaler une baisse de revenus.</strong> En France, une baisse d’au moins ${H.pct(P.fr.reexamenBaisse, 0)} des revenus permet de demander un réexamen sur l’avis d’impôt plus récent.</li>
<li><strong>Abandonner les cours sans le dire.</strong> L’établissement signale au CROUS les défauts d’assiduité : la bourse est suspendue.</li>
<li><strong>Refuser le prêt au Québec par principe.</strong> La bourse n’est versée qu’au-delà du prêt ; et une bourse reçue chaque année ouvre la remise de dette de ${H.pct(P.qc.remise, 0)}.</li>
</ul>
<h2>Comment lire le résultat de l’outil</h2>
<p>L’outil ci-dessus demande d’abord le pays, puis le revenu de référence. En France, il affiche l’échelon et le montant annuel, sans les points d’éloignement, et le plafond de l’échelon 0 bis pour votre foyer. En Belgique, il dit si le ménage est sous le plafond de l’allocation et donne le minerval qui en découle. Au Québec, il calcule la contribution attendue de vos parents. En Suisse, il rappelle le maximum légal du canton choisi et son délai, sans prétendre calculer le budget familial. Chaque résultat renvoie vers la page qui fait le calcul complet : distance et échelon voisin en France, montant estimé en Belgique, prêt et bourse au Québec.</p>
<h2>À qui s’adresse le site</h2>
<p>Aux lycéens de terminale et à leurs parents, qui doivent faire la demande avant de connaître les résultats ; aux étudiants déjà dans le supérieur, qui veulent savoir si la bourse de l’an prochain est assurée ; aux familles dont les enfants étudient dans deux pays et doivent comparer les règles ; aux personnels des lycées et aux associations étudiantes qui répondent à ces questions chaque printemps. Les pages existent en français et en anglais, avec le même exemple et les mêmes chiffres. Étudiants venus de l’étranger : vérifiez d’abord les conditions de nationalité ou de résidence de chaque système. En France, en Belgique comme au Québec, la bourse suppose un lien avec le pays, par exemple la citoyenneté, la résidence permanente ou une résidence durable.</p>
<h2>Ce que ce site fait, et ne fait pas</h2>
<p>Chaque calculateur applique un texte officiel daté, cité sur la page : arrêtés et circulaire publiés au Journal officiel et au Bulletin officiel en France, arrêté de 2022 et décret-programme de 2026 en Fédération Wallonie-Bruxelles, brochure 2026-2027 de l’Aide financière aux études au Québec, lois cantonales en Suisse. Les résultats sont des estimations : seule la décision de l’organisme compte. La ${H.a('method', 'méthode et les sources')} détaillent chaque formule.</p>`;
  },
  faqs: (H) => {
    const { P } = ex(H);
    return [
      { q: 'Peut-on avoir une bourse française pour étudier en Belgique ?', a: 'La bourse sur critères sociaux peut être versée pour des études dans un autre État membre du Conseil de l’Europe, sous les conditions de la circulaire du CROUS. Un étudiant français inscrit en Fédération Wallonie-Bruxelles doit, lui, remplir les conditions de nationalité et de domicile de la Direction des allocations d’études pour l’allocation belge.' },
      { q: 'Quel revenu compte pour une bourse d’études ?', a: `Presque toujours celui des parents, d’une année passée. En France, le revenu brut global ${P.fr.revenusAnnee} ; en Belgique, les revenus ${P.be.revenusAnnee} du ménage ; au Québec, le revenu total de l’année civile précédente. Les revenus de l’étudiant ne comptent pas en France ni en Belgique, sauf exceptions ; au Québec, ils entrent dans votre contribution.` },
      { q: 'Quand faut-il demander une bourse d’études pour 2026-2027 ?', a: `En France, le dossier social étudiant se dépose du ${H.date(P.fr.dseDebut)} au ${H.date(P.fr.dseFin)} ; passé ce délai, une demande reste possible jusqu’au ${H.date(P.fr.derniereDemande)}, mais les mois écoulés peuvent être perdus. En Fédération Wallonie-Bruxelles, du ${H.date(P.be.demandeDebut)} au ${H.date(P.be.demandeFin)}, puis en demande tardive jusqu’au ${H.date(P.be.demandeTardive)}, sous conditions. Au Québec, la demande se fait en ligne pour l’année d’attribution qui commence en septembre. En Suisse, chaque canton a son délai.` },
      { q: 'La bourse d’études se rembourse-t-elle ?', a: 'Non, une bourse ne se rembourse pas. En France, elle peut être suspendue en cours d’année en cas d’abandon ou de défaut d’assiduité. Le prêt du Québec, lui, se rembourse après les études, de même que les prêts cantonaux suisses. En France et en Belgique, l’aide publique principale est une bourse, sans prêt.' },
      { q: 'Combien rapporte une bourse d’études au maximum ?', a: `En France, ${H.eur(P.fr.taux[7])} par an à l’échelon 7, ${H.eur(P.fr.tauxEte[7])} avec les mensualités d’été. En Belgique, jusqu’à ${H.eur(P.be.montantMax)}. Au Québec, l’aide totale est plafonnée à ${H.cad(P.qc.aideMax.univ)} à l’université, plus le prêt. En Suisse romande, jusqu’à ${H.chf(P.ch.GE.max3)} au tertiaire, plus pour un étudiant parent.` },
      { q: 'Le simulateur remplace-t-il la demande officielle ?', a: 'Non. Il vous dit si une demande a des chances et ce qu’elle peut rapporter, avec les barèmes officiels 2026-2027. La bourse n’existe qu’une fois la demande déposée auprès du CROUS, de la Direction des allocations d’études, de l’Aide financière aux études ou de l’office cantonal, et la décision notifiée.' },
    ];
  },
};

const en: PageText = {
  slug: '',
  nav: 'Which grant in my country',
  card: 'Student grants in France, Belgium, Quebec and French-speaking Switzerland: 2026-2027 ceilings, amounts and dates.',
  title: 'Student grants 2026-27: France, Belgium, Quebec, Switzerland',
  description: 'Student grants for 2026-2027: France’s CROUS grant, Belgian study allowance and tuition fee, Quebec loans and bursaries, Swiss cantonal grants, all online.',
  h1: 'Student grants 2026-2027: what are you entitled to?',
  intro: 'Parent or student, choose the country of study and enter the parents’ income: the tool says whether student grants apply, what they can pay and what to do next.',
  resume: (H) => {
    const { P, fr: f, be, qc } = ex(H);
    return `A student grant is claimed where you study, and every French-speaking country has its own rule. In France, the CROUS need-based grant compares your parents’ ${P.fr.revenusAnnee} gross household income with a scale that depends on your dependency points, then pays ${H.eur(P.fr.taux[0])} to ${H.eur(P.fr.taux[7])} a year by level. In Belgium’s Wallonia-Brussels Federation, the study allowance ranges from ${H.eur(P.be.montantMin)} to ${H.eur(P.be.montantMax)} below a ceiling set by the number of dependants, and it also sets the tuition fee (minerval), from nothing to ${H.eur(P.be.minerval.plein)}. In Quebec, Student Financial Assistance works out your need, allowable expenses minus contributions, and covers it first with a loan, then with a bursary. In Switzerland each canton has its own law, with maximums of around ${H.chf(P.ch.GE.max3)} a year for tertiary studies. For Léa, our example, that gives ${H.eur(f.annuel)} in France, about ${H.eur(be.montant)} in Belgium and a ${H.cad(qc.bourse)} bursary in Quebec.`;
  },
  body: (H) => {
    const { P, v, fr: f, be, mv, qc, ge, vs, fg } = ex(H);
    return `<h2>The four systems side by side</h2>
${H.table(['', 'France', 'Belgium (FWB)', 'Quebec', 'French-speaking Switzerland'], [
  ['Body', 'CROUS', 'Study-allowance office', 'Student Financial Assistance (AFE)', 'Cantonal grants office'],
  ['Income looked at', `Parents’ ${P.fr.revenusAnnee} gross household income`, `Household’s ${P.be.revenusAnnee} income`, 'Previous year’s total income, parents and student', 'Family budget worked out by the canton'],
  ['Amount', `${H.eur(P.fr.taux[0])} to ${H.eur(P.fr.taux[7])} a year`, `${H.eur(P.be.montantMin)} to ${H.eur(P.be.montantMax)}, in one go`, 'Loan then bursary, by need', `Up to ${H.chf(ge.max)} a year (tertiary, GE, VS, FR)`],
  ['Apply', `${H.date(P.fr.dseDebut)} – ${H.date(P.fr.dseFin)}`, `${H.date(P.be.demandeDebut)} – ${H.date(P.be.demandeFin)}`, 'Online, before or during the award year', 'Depends on the canton'],
  ['Léa’s example', `Level ${f.nom}: ${H.eur(f.annuel)}`, `About ${H.eur(be.montant)}, fee ${H.eur(mv.montant)}`, `Loan ${H.cad(qc.pret)}, bursary ${H.cad(qc.bourse)}`, 'Depends on the cantonal budget'],
], '2026-2027 year, official scales cited on each page', ['l', 'l', 'l', 'l', 'l'])}
<p>Léa is 19 and starting her second year of higher education ${H.num(v.distance)} km from her parents, a couple with one other child still at school. Household income: ${H.eur(v.revenuEur)} in France and Belgium, ${H.cad(v.revenuCad)} in Quebec. The same example runs across the site so the figures compare.</p>
<h2>France: the need-based grant</h2>
<p>The CROUS grant rests on two orders published each spring. The first sets the income ceilings: a table of ${H.num(P.fr.ptsMax + 1)} rows of dependency points and eight levels. The second sets the amount for each level. Points come from the distance between the family home and the institution, other dependent children and a recognised disability. You are on the highest level whose ceiling you do not exceed; above the level 0 bis ceiling, nothing. The ${H.a('simulateur-bourse-crous', 'level calculator')} does this, and the ${H.a('echelon-bourse', 'reverse scale')} shows up to what income each level holds.</p>
<h3>What the grant pays</h3>
<p>The grant is paid in ${H.num(P.fr.mensualites)} instalments; twelve for students with three or four distance points, refugees and those exempt from the means test. ${H.a('bourse-crous', 'The amount per level')} runs from ${H.eur(P.fr.taux[0])} to ${H.eur(P.fr.taux[7])} a year. Grant holders can add ${H.a('bourse-etudiant', 'merit aid')} of ${H.eur(P.fr.merite)} for top baccalauréat honours and international mobility aid of ${H.eur(P.fr.mobiliteMois)} per month abroad.</p>
<h3>Age, grant years and credits</h3>
<p>Beyond income, the ${H.src('frCirculaire', 'circular of 13 February 2026')} sets ${H.a('bourse-criteres-sociaux', 'progress conditions')}: under ${H.num(P.fr.ageMax1re)} for a first application, ${H.num(P.fr.droitsMax)} grant years at most, and ECTS credits to pass to keep the grant from third year on. The student social file is filed from ${H.date(P.fr.dseDebut)} to ${H.date(P.fr.dseFin)}, before you even have your baccalauréat results or admission.</p>
<h2>Belgium: study allowance and tuition fee in the Wallonia-Brussels Federation</h2>
<p>For French-language education in Belgium, the Wallonia-Brussels Federation’s study-allowance office looks at the ${P.be.revenusAnnee} income of everyone in the household composition, except the student and siblings. The ceiling depends on dependants: ${H.eur(P.be.supPlafonds[0], 2)} with none in higher education, ${H.eur(P.be.supPlafonds[2], 2)} with two. Each other higher-education student in the household counts as one more dependant.</p>
<h3>The allowance amount</h3>
<p>The amount follows the order of 10 February 2022: a maximum depending on whether the student lives at home or in a rented room and whether family allowance is paid, multiplied by a factor that falls as income rises. The ${H.a('allocation-etudes', 'study allowance tool')} gives an estimate; the ${H.a('bourse-etudes-secondaire', 'secondary school grant')} works the same way with lower ceilings.</p>
<h3>The tuition fee, set by the same application</h3>
<p>Since autumn 2026 the allowance application also sets the ${H.a('minerval', 'tuition fee')}: nothing for a grant holder, ${H.eur(P.be.minerval.modeste)} for modest means, ${H.eur(P.be.minerval.intermediaire)} for intermediate means, ${H.eur(P.be.minerval.plein)} otherwise. So you must apply, from ${H.date(P.be.demandeDebut)} to ${H.date(P.be.demandeFin)}, even just for a reduced fee.</p>
<h2>Quebec: the Loans and Bursaries Program</h2>
<ol><li>Allowable expenses are added up: living costs, school supplies, tuition.</li><li>Your contribution and your parents’ are taken off.</li><li>The rest is paid first as a loan, up to a set amount per month of study.</li><li>Anything beyond the loan is paid as a bursary, which is not repaid.</li></ol>
<p>Student Financial Assistance adds up allowable expenses for the award year: ${H.cad(P.qc.subsistance.hors)} per month of study away from your parents, ${H.cad(P.qc.subsistance.parents)} at home, school supplies per term and tuition. It takes off your contribution, on employment income above a protected amount, and your parents’, nil up to ${H.cad(P.qc.tableCouple[0])} of income for a couple. The rest is covered first by a loan, ${H.cad(P.qc.pretMois.univ)} a month for undergraduates, then by a bursary. The ${H.a('pret-et-bourse', 'loan and bursary calculator')} repeats it for your case.</p>
<p>The loan is repaid to the financial institution six months after your studies end, at the prime rate plus ${H.pct(P.qc.marge, 1)}. A ${H.pct(P.qc.remise, 0)} ${H.a('pret-etudiant-quebec', 'debt remission')} rewards those who had a bursary every year and finished their programme on time.</p>
<h2>French-speaking Switzerland: one law per canton</h2>
<p>In Switzerland, grants are a cantonal matter. The rules of Geneva, Valais and Fribourg set similar yearly maximums: ${H.chf(ge.max)} for tertiary studies in Geneva, ${H.chf(vs.max)} in Valais, ${H.chf(fg.max)} in Fribourg, less at upper-secondary level, with ${H.chf(P.ch.GE.enfant)} more per child the student supports. The real amount depends on a family budget each canton works out under its own standards; below ${H.chf(P.ch.GE.min)} (Geneva, Valais) or ${H.chf(P.ch.FR.min)} (Fribourg) no grant is paid. Deadlines differ: six months after the start of the year in ${H.src('chGE', 'Geneva')}, 1 July to 31 December in ${H.src('chVS', 'Valais')} for the year or autumn term, up to two months before classes end in ${H.src('chFR', 'Fribourg')}. In the ${H.src('chVD', 'canton of Vaud')}, applications target 31 August for upper-secondary school and apprenticeships, 30 September for universities. Neuchâtel, Jura and the French-speaking Bernese Jura have their own rules, not covered here.</p>
${H.table(['Canton', 'Tertiary maximum', 'Upper-secondary maximum', 'No grant below', 'Deadline'], (['GE', 'VS', 'FR'] as const).map((c) => [{ GE: 'Geneva', VS: 'Valais', FR: 'Fribourg' }[c], H.chf(P.ch[c].max3), H.chf(P.ch[c].max2), H.chf(P.ch[c].min), P.ch[c].delai.en]), 'Yearly maximums, before the supplement per child the student supports')}
<h2>What to prepare, everywhere</h2>
<ul>
<li>Your parents’ tax notice or assessment for the reference year: ${P.fr.revenusAnnee} income in France and Belgium for 2026-2027.</li>
<li>The household make-up: dependent children, other students, separated parents.</li>
<li>Enrolment or pre-registration at the institution.</li>
<li>Bank details (IBAN) for the payment.</li>
</ul>
<p>Apply without waiting for every document: in France as in Belgium, a late application loses months of grant, and a reduced or free tuition fee is only granted with an application in progress.</p>
<h2>The 2026-2027 calendar, country by country</h2>
${H.table(['Date', 'Country', 'What happens'], [
  [H.date(P.fr.dseDebut), 'France', 'Student social file opens'],
  [H.date(P.fr.dseFin), 'France', 'End of the normal filing period'],
  [H.date(P.be.demandeDebut), 'Belgium (FWB)', 'Study-allowance applications open; they also set the tuition fee'],
  [H.date(P.fr.versementAnticipe), 'France', 'File and enrolment complete: the September instalment arrives at the end of August'],
  [H.date(P.fr.dossierComplet), 'France', 'File complete: September and October instalments are still paid'],
  [H.date(P.be.demandeFin), 'Belgium (FWB)', 'End of the normal application period'],
  [H.date(P.fr.derniereDemande), 'France', 'No more grant applications for the year'],
  [H.date(P.be.demandeTardive), 'Belgium (FWB)', 'End of late applications, accepted in some cases'],
], 'Circular of 13 February 2026 and the study-allowance office website', ['l', 'l', 'l'])}
<p>In Quebec you apply online for the award year that starts in September; in Switzerland each canton sets its own deadline (see above); Valais, for instance, also takes applications for the spring term alone until 30 April.</p>
<h2>Mistakes that cost a grant</h2>
<ul>
<li><strong>Waiting for results or admission.</strong> In France the student social file is filed before the baccalauréat and before admission; a file completed after ${H.date(P.fr.dossierComplet)} loses the first instalments.</li>
<li><strong>Assuming you earn too much without checking.</strong> The French ceiling depends on dependency points: at ${H.num(v.distance)} km with one other child, Léa has ${H.num(f.pts)} points and still qualifies on ${H.eur(v.revenuEur)}. In Belgium a household above the ceiling may still pay a reduced tuition fee.</li>
<li><strong>Forgetting a dependent child.</strong> A brother or sister in higher education counts double in France (${H.num(P.fr.ptsEnfantSup)} points instead of ${H.num(P.fr.ptsEnfant)}) and adds a dependant in Belgium.</li>
<li><strong>Not reporting an income drop.</strong> In France a fall of at least ${H.pct(P.fr.reexamenBaisse, 0)} lets you ask for a review based on the more recent tax notice.</li>
<li><strong>Dropping out without saying so.</strong> Institutions report non-attendance to the CROUS: the grant is suspended.</li>
<li><strong>Refusing the Quebec loan on principle.</strong> The bursary is only paid beyond the loan; and a bursary every year opens the ${H.pct(P.qc.remise, 0)} debt remission.</li>
</ul>
<h2>How to read the tool’s result</h2>
<p>The tool above first asks for the country, then the reference income. In France it shows the level and the yearly amount, before distance points, and the level 0 bis ceiling for your household. In Belgium it says whether the household is below the allowance ceiling and gives the resulting tuition fee. In Quebec it works out your parents’ expected contribution. In Switzerland it recalls the legal maximum of the chosen canton and its deadline, without claiming to work out the family budget. Each result links to the page with the full calculation: distance and neighbouring level in France, estimated amount in Belgium, loan and bursary in Quebec.</p>
<h2>Who the site is for</h2>
<p>Students finishing secondary school and their parents, who must apply before results are known; students already in higher education, who need to know whether next year’s grant is safe; families with children studying in two countries, who have to compare rules; and school staff and student unions who answer these questions every spring. The pages are written in French and English, with the same example and the same figures in both languages. Students from abroad should first check each system’s nationality or residence conditions. In France, Belgium and Quebec alike, a grant requires a link with the country, such as citizenship, permanent residence or settled residence.</p>
<h2>What this site does, and does not do</h2>
<p>Each calculator applies a dated official text, cited on the page: orders and the circular published in France’s Journal officiel and Bulletin officiel, the 2022 order and 2026 programme decree in the Wallonia-Brussels Federation, the 2026-2027 Student Financial Assistance brochure in Quebec, cantonal laws in Switzerland. Results are estimates: only the body’s decision counts. The ${H.a('method', 'method and sources')} page details every formula.</p>`;
  },
  faqs: (H) => {
    const { P } = ex(H);
    return [
      { q: 'Can I get a French grant to study in Belgium?', a: 'France’s need-based grant can be paid for study in another member state of the Council of Europe, under the conditions of the CROUS circular. A French student enrolled in the Wallonia-Brussels Federation must, for the Belgian allowance, meet the study-allowance office’s nationality and residence conditions.' },
      { q: 'Which income counts for a student grant?', a: `Nearly always your parents’, from a past year. In France, ${P.fr.revenusAnnee} gross household income; in Belgium, the household’s ${P.be.revenusAnnee} income; in Quebec, total income for the previous calendar year. The student’s own income does not count in France or Belgium, with exceptions; in Quebec it feeds your contribution.` },
      { q: 'When should I apply for a 2026-2027 student grant?', a: `In France, the student social file runs from ${H.date(P.fr.dseDebut)} to ${H.date(P.fr.dseFin)}; after that you can still apply until ${H.date(P.fr.derniereDemande)}, but months already gone may be lost. In the Wallonia-Brussels Federation, from ${H.date(P.be.demandeDebut)} to ${H.date(P.be.demandeFin)}, then as a late application until ${H.date(P.be.demandeTardive)}, under conditions. In Quebec you apply online for the award year that starts in September. In Switzerland each canton sets its own deadline.` },
      { q: 'Do you have to repay a student grant?', a: 'No, a grant is not repaid. In France it can be suspended mid-year after a drop-out or non-attendance. Quebec’s loan, however, is repaid after your studies, as are Swiss cantonal loans. In France and Belgium the main public aid is a grant, with no loan.' },
      { q: 'What is the most a student grant can pay?', a: `In France, ${H.eur(P.fr.taux[7])} a year at level 7, ${H.eur(P.fr.tauxEte[7])} with summer instalments. In Belgium, up to ${H.eur(P.be.montantMax)}. In Quebec, total aid is capped at ${H.cad(P.qc.aideMax.univ)} at university, plus the loan. In French-speaking Switzerland, up to ${H.chf(P.ch.GE.max3)} for tertiary studies, more for a student parent.` },
      { q: 'Does the calculator replace the official application?', a: 'No. It tells you whether an application stands a chance and what it may pay, using the official 2026-2027 scales. The grant only exists once the application is filed with the CROUS, the study-allowance office, Student Financial Assistance or the cantonal office, and the decision is notified.' },
    ];
  },
};

export const HOME: { fr: PageText; en: PageText; sources: SourceKey[] } = {
  fr,
  en,
  sources: ['frPlafonds', 'frTaux', 'frCirculaire', 'beSup', 'beAgcf', 'beDecret', 'qcBrochure', 'qcCalcul', 'chGE', 'chVS', 'chFR', 'chVD'],
};
