import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

// Léa au Québec : université (1er cycle), mois d'études et revenus de l'exemple, hors du domicile parental.
const ex = (H: Helpers) => {
  const Q = H.P.qc, v = H.P.exemple.valeurs;
  const dep = H.M.depensesQc({ ordre: 'univ', mois: v.mois, chezParents: false, droits: v.droitsScolarite });
  const ce = H.M.contributionEtudiant({ revenus: v.revenuEmploi, moisSansDepenses: 12 - v.mois, avecParents: true, aideAnPasse: true });
  const cp = H.M.contributionParents({ revenu: v.revenuCad, monoparental: false, autresEnfants: v.autresEnfants });
  const r = H.M.pretBourse({ depenses: dep.total, contributions: ce.contribution + cp.contribution, ordre: 'univ', mois: v.mois });
  const g = Q.exempleBrochure, gab = H.M.pretBourse({ depenses: g.depenses, contributions: g.contribution, ordre: 'univ', mois: g.mois }); // Gabriel, brochure 2026-2027
  return { Q, v, dep, ce, cp, r, gab, g };
};

export default defineGuide({
  id: 'pret-et-bourse',
  group: 'qc',
  order: 90,
  mini: 'pretbourse',
  tool: 'mini',
  miniHref: 'pret-etudiant-quebec',
  related: ['pret-etudiant-quebec', 'home'],
  sources: ['qcBrochure', 'qcCalcul', 'qcContribution', 'qcConditions'],
  fr: {
    slug: 'pret-et-bourse',
    nav: 'Prêts et bourses : simulation',
    card: 'Dépenses admises moins contributions : la part en prêt et la part en bourse, année 2026-2027.',
    title: 'Prêt et bourse 2026-2027 : simulation du calcul de l’AFE',
    description: 'Prêt et bourse 2026-2027 au Québec : simulation des dépenses admises, de votre contribution et de celle de vos parents, puis du prêt et de la bourse de l’AFE.',
    h1: 'Prêts et bourses 2026-2027 : combien en prêt, combien en bourse',
    intro: 'Études, mois de cours, revenus de l’étudiant et des parents : l’outil refait le calcul de l’Aide financière aux études et sépare le prêt de la bourse.',
    resume: (H) => {
      const { Q, v, r } = ex(H);
      return `Le Programme de prêts et bourses de l’Aide financière aux études (AFE) du Québec part d’une soustraction. On additionne les dépenses admises pour l’année d’attribution : frais de subsistance par mois d’études (${H.cad(Q.subsistance.parents)} chez les parents, ${H.cad(Q.subsistance.hors)} ailleurs), matériel scolaire par période et droits de scolarité, plafonnés à ${H.cad(Q.droitsMaxPeriode)} par période. On retire la contribution de l’étudiant, calculée sur ses revenus d’emploi au-delà d’un revenu protégé, et celle des parents, nulle tant que leur revenu reste sous un seuil. Le reste, les besoins financiers, est d’abord versé en prêt, jusqu’à un montant fixé par mois d’études (${H.cad(Q.pretMois.univ)} à l’université au 1er cycle), puis en bourse. La bourse ne se rembourse pas ; le prêt, si. <!--ex-->Pour Léa, à l’université pendant ${H.num(v.mois)} mois hors du domicile, avec ${H.cad(v.revenuEmploi)} gagnés et des parents à ${H.cad(v.revenuCad)}, le calcul donne ${H.cad(r.pret)} de prêt et ${H.cad(r.bourse)} de bourse.<!--/ex-->`;
    },
    body: (H) => {
      const { Q, v, dep, ce, cp, r, gab, g } = ex(H);
      return `<h2>Prêt et bourse : le calcul de Léa, ligne par ligne</h2>
${H.table(['Ligne', 'Montant'], [
  [`Subsistance : ${H.num(v.mois)} mois × ${H.cad(Q.subsistance.hors)}`, H.cad(dep.subsistance)],
  ['Matériel scolaire (université, 2 périodes)', H.cad(dep.materiel)],
  ['Droits de scolarité (hypothèse de l’exemple)', H.cad(dep.droits)],
  ['<strong>Dépenses admises</strong>', `<strong>${H.cad(dep.total)}</strong>`],
  ['Contribution de Léa', `− ${H.cad(ce.contribution)}`],
  ['Contribution des parents', `− ${H.cad(cp.contribution)}`],
  ['<strong>Besoins financiers</strong>', `<strong>${H.cad(r.besoins)}</strong>`],
  [`Prêt : ${H.num(v.mois)} mois × ${H.cad(Q.pretMois.univ)}`, H.cad(r.pret)],
  ['<strong>Bourse</strong>', `<strong>${H.cad(r.bourse)}</strong>`],
], 'Barèmes de la brochure « Une aide à votre portée 2026-2027 »', ['l', 'r'])}
<p>Le même calcul retrouve l’exemple de la ${H.src('qcBrochure', 'brochure officielle')} : Gabriel, ${H.cad(g.depenses)} de dépenses admises et ${H.cad(g.contribution)} de contribution, reçoit ${H.cad(gab.pret)} de prêt et ${H.cad(gab.bourse)} de bourse.</p>
<h2>Votre contribution</h2>
<p>On compte un revenu protégé de ${H.cad(Q.revenuProtegeMois)} par mois sans dépenses admises (l’été, en général). Sur vos revenus d’emploi, une exemption de base de ${H.pct(Q.exBase, 0)} du revenu protégé et une exemption supplémentaire de ${H.pct(Q.exSupp, 0)} de vos revenus ; le reste est compté à ${H.pct(Q.taux, 0)}, ou ${H.pct(Q.tauxPremiere, 0)} si vous n’aviez pas d’aide l’année précédente. Les autres revenus comptent en entier. Sans contribution des parents, l’exemption supplémentaire monte à ${H.pct(Q.exSuppSans, 0)} du revenu protégé et de vos revenus (${H.src('qcContribution', 'Québec.ca')}).</p>
<h2>La contribution des parents</h2>
<p>Elle part de leur revenu total de l’année civile précédente, moins ${H.cad(Q.exEnfant)} par autre enfant à charge. Pour des parents qui vivent ensemble, elle est nulle jusqu’à ${H.cad(Q.tableCouple[0])}, puis prend ${H.pct(Q.tableTaux[0], 0)} de la tranche suivante, jusqu’à ${H.pct(Q.tableTaux[3], 0)} au-delà de ${H.cad(Q.tableCouple[3])}. Pour un seul parent, les seuils commencent à ${H.cad(Q.tableMono[0])}. La somme est partagée entre les enfants aux études. Les parents de Léa, ${H.cad(v.revenuCad)} et un autre enfant, ne contribuent pas.</p>
<!--mini:remboursement-->
<h2>Qui y a droit</h2>
<p>Citoyenneté canadienne, résidence permanente ou statut de réfugié, résidence au Québec, études à temps plein dans un programme reconnu, sans avoir épuisé les mois d’admissibilité ni la limite d’endettement (${H.src('qcConditions', 'conditions d’admissibilité')}). Vous êtes « sans contribution des parents » si vous avez un enfant, avez travaillé 24 mois, avez accumulé 90 crédits universitaires, êtes titulaire d’un baccalauréat, entre autres cas.</p>`;
    },
    faqs: (H) => {
      const { Q } = ex(H);
      return [
        { q: 'Comment l’AFE partage-t-elle l’aide entre prêt et bourse ?', a: `Les besoins financiers, dépenses admises moins contributions, sont d’abord couverts par un prêt, jusqu’à un montant par mois d’études : ${H.cad(Q.pretMois.fp)} en formation professionnelle, ${H.cad(Q.pretMois.preu)} au collégial, ${H.cad(Q.pretMois.univ)} au 1er cycle et ${H.cad(Q.pretMois.cycles23)} aux cycles supérieurs. Ce qui dépasse est versé en bourse, qui ne se rembourse pas.` },
        { q: 'À partir de quel revenu les parents doivent-ils contribuer ?', a: `Pour des parents qui vivent ensemble, au-delà de ${H.cad(Q.tableCouple[0])} de revenu total, après une exemption de ${H.cad(Q.exEnfant)} par autre enfant à charge. Pour un parent seul, au-delà de ${H.cad(Q.tableMono[0])}. Sous ces seuils, la contribution est nulle. Si plusieurs enfants étudient, la contribution est divisée entre eux.` },
        { q: 'Mon emploi d’été réduit-il ma bourse ?', a: `En partie. Un revenu protégé de ${H.cad(Q.revenuProtegeMois)} par mois sans études et des exemptions protègent une partie de vos gains ; au-delà, la moitié de l’excédent est comptée comme votre contribution. Un étudiant qui travaille l’été hors du domicile parental bénéficie en plus d’une réduction de cette contribution.` },
        { q: 'Peut-on recevoir une bourse sans prêt ?', a: 'Non. Le prêt est toujours accordé d’abord, jusqu’au montant fixé par mois d’études ; la bourse ne couvre que les besoins qui le dépassent. Si vos besoins sont faibles, vous n’aurez qu’un prêt, à rembourser après les études, avec des intérêts qui courent dès la fin des études.' },
        { q: 'Les droits de scolarité sont-ils tous pris en compte ?', a: `Oui, jusqu’à ${H.cad(Q.droitsMaxPeriode)} par période d’études. Ils s’ajoutent aux frais de subsistance et au montant de matériel scolaire par période, qui varie de ${H.cad(Q.materiel.fp)} en formation professionnelle à ${H.cad(Q.materiel.univ)} à l’université. Des droits élevés augmentent donc vos besoins, et souvent la part versée en bourse.` },
      ];
    },
  },
  en: {
    slug: 'quebec-loans-and-bursaries',
    nav: 'Loans and bursaries calculator',
    card: 'Allowable expenses minus contributions: the loan part and the bursary part for 2026-2027.',
    title: 'Quebec loans and bursaries 2026-2027: AFE calculation',
    description: 'Quebec loans and bursaries 2026-2027: estimate allowable expenses, your contribution and your parents’, then the loan and the bursary paid by the AFE program.',
    h1: 'Loans and bursaries 2026-2027: how much loan, how much bursary',
    intro: 'Studies, months of classes, the student’s and the parents’ income: the tool repeats Quebec Student Financial Assistance’s calculation and splits the loan from the bursary.',
    resume: (H) => {
      const { Q, v, r } = ex(H);
      return `Quebec’s Loans and Bursaries Program, run by Student Financial Assistance (Aide financière aux études, AFE), starts from a subtraction. It adds up allowable expenses for the award year: living costs per month of study (${H.cad(Q.subsistance.parents)} at your parents’, ${H.cad(Q.subsistance.hors)} elsewhere), school supplies per term and tuition, capped at ${H.cad(Q.droitsMaxPeriode)} per term. It then takes off the student’s contribution, worked out on employment income above a protected amount, and the parents’, nil while their income stays under a threshold. The rest, the financial need, is paid first as a loan, up to a set amount per month of study (${H.cad(Q.pretMois.univ)} at undergraduate level), then as a bursary. A bursary is not repaid; a loan is. <!--ex-->For Léa, at university for ${H.num(v.mois)} months away from home, with ${H.cad(v.revenuEmploi)} earned and parents on ${H.cad(v.revenuCad)}, the calculation gives a ${H.cad(r.pret)} loan and a ${H.cad(r.bourse)} bursary.<!--/ex-->`;
    },
    body: (H) => {
      const { Q, v, dep, ce, cp, r, gab, g } = ex(H);
      return `<h2>Quebec loans and bursaries: Léa’s calculation, line by line</h2>
${H.table(['Line', 'Amount'], [
  [`Living costs: ${H.num(v.mois)} months × ${H.cad(Q.subsistance.hors)}`, H.cad(dep.subsistance)],
  ['School supplies (university, 2 terms)', H.cad(dep.materiel)],
  ['Tuition (example assumption)', H.cad(dep.droits)],
  ['<strong>Allowable expenses</strong>', `<strong>${H.cad(dep.total)}</strong>`],
  ['Léa’s contribution', `− ${H.cad(ce.contribution)}`],
  ['Parental contribution', `− ${H.cad(cp.contribution)}`],
  ['<strong>Financial need</strong>', `<strong>${H.cad(r.besoins)}</strong>`],
  [`Loan: ${H.num(v.mois)} months × ${H.cad(Q.pretMois.univ)}`, H.cad(r.pret)],
  ['<strong>Bursary</strong>', `<strong>${H.cad(r.bourse)}</strong>`],
], 'Scales from the brochure “Une aide à votre portée 2026-2027”', ['l', 'r'])}
<p>The same calculation reproduces the example in the ${H.src('qcBrochure', 'official brochure')}: Gabriel, with ${H.cad(g.depenses)} of allowable expenses and a ${H.cad(g.contribution)} contribution, gets a ${H.cad(gab.pret)} loan and a ${H.cad(gab.bourse)} bursary.</p>
<h2>Your contribution</h2>
<p>A protected income of ${H.cad(Q.revenuProtegeMois)} is counted per month without allowable expenses (usually the summer). On your employment income there is a basic exemption of ${H.pct(Q.exBase, 0)} of the protected income and an extra exemption of ${H.pct(Q.exSupp, 0)} of your earnings; the rest counts at ${H.pct(Q.taux, 0)}, or ${H.pct(Q.tauxPremiere, 0)} if you had no aid the year before. Other income counts in full. Without a parental contribution, the extra exemption rises to ${H.pct(Q.exSuppSans, 0)} of the protected income and of your earnings (${H.src('qcContribution', 'Québec.ca')}).</p>
<h2>The parental contribution</h2>
<p>It starts from their total income for the previous calendar year, less ${H.cad(Q.exEnfant)} per other dependent child. For parents living together it is nil up to ${H.cad(Q.tableCouple[0])}, then takes ${H.pct(Q.tableTaux[0], 0)} of the next band, rising to ${H.pct(Q.tableTaux[3], 0)} above ${H.cad(Q.tableCouple[3])}. For a single parent the thresholds start at ${H.cad(Q.tableMono[0])}. The sum is shared among the children in post-secondary studies. Léa’s parents, ${H.cad(v.revenuCad)} with one other child, contribute nothing.</p>
<!--mini:remboursement-->
<h2>Who qualifies</h2>
<p>Canadian citizenship, permanent residence or refugee status, residence in Quebec, full-time study in a recognised programme, without having used up your months of eligibility or your debt limit (${H.src('qcConditions', 'eligibility conditions')}). You are “without parental contribution” if you have a child, have worked 24 months, have 90 university credits or hold a bachelor’s degree, among other cases.</p>`;
    },
    faqs: (H) => {
      const { Q } = ex(H);
      return [
        { q: 'How does the AFE split aid between loan and bursary?', a: `Financial need, allowable expenses minus contributions, is covered first by a loan, up to an amount per month of study: ${H.cad(Q.pretMois.fp)} in vocational training, ${H.cad(Q.pretMois.preu)} at college, ${H.cad(Q.pretMois.univ)} for undergraduates and ${H.cad(Q.pretMois.cycles23)} for graduate studies. Anything above is paid as a bursary, which is not repaid.` },
        { q: 'From what income must parents contribute?', a: `For parents living together, above ${H.cad(Q.tableCouple[0])} of total income, after an exemption of ${H.cad(Q.exEnfant)} per other dependent child. For a single parent, above ${H.cad(Q.tableMono[0])}. Below these thresholds the contribution is nil. If several children are studying, the contribution is divided between them.` },
        { q: 'Does my summer job reduce my bursary?', a: `Partly. A protected income of ${H.cad(Q.revenuProtegeMois)} per month without studies, plus exemptions, shields part of your earnings; above that, half the excess counts as your contribution. A student who works over the summer away from the parental home also gets a reduction of that contribution.` },
        { q: 'Can you get a bursary without a loan?', a: 'No. The loan always comes first, up to the amount set per month of study; the bursary only covers need beyond it. If your need is small you get only a loan, repaid after your studies, with interest running from the end of your studies.' },
        { q: 'Is all tuition counted?', a: `Yes, up to ${H.cad(Q.droitsMaxPeriode)} per term. It is added to living costs and the school-supplies amount per term, which ranges from ${H.cad(Q.materiel.fp)} in vocational training to ${H.cad(Q.materiel.univ)} at university. Higher tuition therefore raises your need, and often the share paid as a bursary.` },
      ];
    },
  },
});
