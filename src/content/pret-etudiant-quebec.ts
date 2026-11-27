import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

// Dette d'exemple : quatre années de prêt universitaire de 1er cycle ; taux et durée = hypothèses de l'exemple.
const ex = (H: Helpers) => {
  const Q = H.P.qc, v = H.P.exemple.valeurs;
  const dette = Q.pretMois.univ * v.mois * 4;
  const base = { dette, tauxPrefere: v.tauxPrefere / 1e2, annees: v.annees, interetsPayes: false }; // taux saisi en %
  const sans = H.M.remboursementQc({ ...base, remise: false });
  const avec = H.M.remboursementQc({ ...base, remise: true });
  const court = H.M.remboursementQc({ ...base, remise: true, annees: v.annees / 2 });
  return { Q, v, dette, sans, avec, court };
};

export default defineGuide({
  id: 'pret-etudiant-quebec',
  group: 'qc',
  order: 100,
  mini: 'remboursement',
  tool: 'mini',
  miniHref: 'pret-et-bourse',
  related: ['pret-et-bourse', 'home'],
  sources: ['qcRembourser', 'qcRemise', 'qcDiffere', 'qcBrochure'],
  fr: {
    slug: 'pret-etudiant-quebec',
    nav: 'Remboursement du prêt',
    card: 'Mensualité, intérêts et remise de dette de 15 % : ce que coûtera votre prêt étudiant du Québec.',
    title: 'Prêt étudiant Québec : mensualité, intérêts, remise de 15 %',
    description: 'Prêt étudiant du Québec : mensualité selon la dette et la durée, taux préférentiel plus 0,5 %, intérêts des six mois après les études, remise de 15 % et report.',
    h1: 'Prêt étudiant du Québec : combien rembourser chaque mois',
    intro: 'Pour rembourser un prêt étudiant Québec, tapez la dette d’études, le taux préférentiel du jour et la durée convenue : l’outil calcule la mensualité, les intérêts et l’effet de la remise de dette de 15 %.',
    resume: (H) => {
      const { Q, dette, avec } = ex(H);
      return `Le prêt du Programme de prêts et bourses se rembourse à l’institution financière qui l’a versé, pas au gouvernement. Pendant les études, l’État paie les intérêts. Six mois après la fin des études, l’institution envoie un avis et les paiements commencent ; pendant ces six mois, les intérêts courent à votre charge : vous pouvez les payer au fur et à mesure, ou les laisser s’ajouter au capital. Le taux est le taux préférentiel plus ${H.pct(Q.marge, 1)}, ou un taux fixe négocié avec l’institution. La durée se convient avec elle. Si vous avez reçu une bourse chaque année et terminé votre programme dans le délai prévu, le Programme de remise de dette réduit de ${H.pct(Q.remise, 0)} le prêt de ce programme ; la demande se fait dans les ${H.num(Q.remiseDelaiAns)} ans. Pour une dette de ${H.cad(dette)}, un taux préférentiel supposé de ${H.num(H.P.exemple.valeurs.tauxPrefere, 2)} % et ${H.num(H.P.exemple.valeurs.annees)} ans, la mensualité est de ${H.cad(avec.mensualite, 2)} après la remise.`;
    },
    body: (H) => {
      const { Q, v, dette, sans, avec, court } = ex(H);
      return `<h2>Prêt étudiant Québec : l’exemple, avec et sans remise de dette</h2>
${H.table(['', 'Sans remise', `Avec remise de ${H.pct(Q.remise, 0)}`, `Avec remise, ${H.num(v.annees / 2)} ans`], [
  ['Capital à rembourser', H.cad(sans.capital), H.cad(avec.capital), H.cad(court.capital)],
  ['Mensualité', H.cad(sans.mensualite, 2), H.cad(avec.mensualite, 2), H.cad(court.mensualite, 2)],
  ['Intérêts des 6 mois après les études', H.cad(sans.interetsGrace, 2), H.cad(avec.interetsGrace, 2), H.cad(court.interetsGrace, 2)],
  ['Intérêts au total', H.cad(sans.interets, 2), H.cad(avec.interets, 2), H.cad(court.interets, 2)],
], `Dette de ${H.cad(dette)}, taux supposé de ${H.num(v.tauxPrefere, 2)} % + ${H.pct(Q.marge, 1)}, mensualités constantes`, ['l', 'r', 'r', 'r'])}
<p>Le taux préférentiel change : celui de l’exemple est une hypothèse, pas une donnée publiée par l’Aide financière aux études. Avec un taux variable, la mensualité suit le taux ; un taux fixe négocié la bloque (${H.src('qcRembourser', 'Québec.ca, rembourser votre prêt')}).</p>
<h2>Les six mois après les études</h2>
<p>Trois choix : commencer à rembourser tout de suite, capital et intérêts ; payer seulement les intérêts pendant six mois ; ou attendre l’avis de l’institution, et les intérêts de la période s’ajoutent à la dette. Chaque année, l’institution envoie un relevé pour le crédit d’impôt non remboursable sur les intérêts.</p>
<h2>La remise de dette de ${H.pct(Q.remise, 0)}</h2>
<p>Elle s’applique au prêt reçu pour un programme terminé dans le délai prévu, à temps plein, avec une bourse pour chaque année d’attribution. Aux 2e et 3e cycles, il faut aussi avoir eu la remise au 1er cycle. La demande se dépose dans les ${H.num(Q.remiseDelaiAns)} ans qui suivent la fin du programme ; le montant est versé à l’institution financière et n’est pas un revenu imposable (${H.src('qcRemise', 'programme de remise de dette')}).</p>
<!--mini:pretbourse-->
<h2>Si vous ne pouvez pas payer</h2>
<p>Le remboursement différé réduit ou suspend les paiements par périodes de ${H.num(Q.differeMois)} mois, si votre situation financière est précaire, que vous avez cessé vos études depuis plus de six mois et les avez terminées depuis moins de ${H.num(Q.differeAnsMax)} ans ; ${H.num(Q.differeMax)} mois au plus en tout. Pendant ce temps, le gouvernement paie les intérêts (${H.src('qcDiffere', 'remboursement différé')}). Un prêt qui n’est plus payé passe au Service du recouvrement, qui peut retenir vos remboursements d’impôt provincial.</p>
<h2>Les limites d’endettement</h2>
<p>Aucune aide n’est accordée si la limite d’endettement de votre ordre d’enseignement est atteinte au début de l’année : ${H.cad(Q.endettement.preu)} au collégial préuniversitaire, ${H.cad(Q.endettement.univ1Court)} ou ${H.cad(Q.endettement.univ1Long)} au 1er cycle selon la durée du programme, ${H.cad(Q.endettement.univ3)} au 3e cycle (${H.src('qcBrochure', 'brochure 2026-2027')}).</p>`;
    },
    faqs: (H) => {
      const { Q } = ex(H);
      return [
        { q: 'Quel est le taux d’intérêt du prêt étudiant au Québec ?', a: `Le taux préférentiel plus ${H.pct(Q.marge, 1)}. Le taux préférentiel bouge avec la politique monétaire : il faut prendre celui du jour auprès de votre institution financière. Vous pouvez aussi convenir d’un taux fixe, établi à l’avance et inchangé pendant l’entente. Les intérêts payés donnent droit à un crédit d’impôt non remboursable.` },
        { q: 'Quand faut-il commencer à rembourser son prêt étudiant ?', a: 'Six mois après la fin des études, à la réception de l’avis de votre institution financière. Pendant ces six mois, les intérêts sont à votre charge : vous pouvez les payer chaque mois ou les laisser s’ajouter au capital. Une interruption temporaire des études, avec reprise prévue, peut reporter le remboursement.' },
        { q: 'Qui a droit à la remise de dette de 15 % ?', a: `L’étudiant qui a étudié à temps plein, reçu une bourse du Programme de prêts et bourses pour chaque année d’attribution du programme et terminé ce programme dans le délai prévu. Aux 2e et 3e cycles, il faut avoir déjà bénéficié de la remise au 1er cycle. La demande se fait dans les ${H.num(Q.remiseDelaiAns)} ans suivant la fin du programme.` },
        { q: 'Combien de temps peut durer un remboursement différé ?', a: `Chaque demande couvre ${H.num(Q.differeMois)} mois et se renouvelle, jusqu’à ${H.num(Q.differeMax)} mois au total, dans les ${H.num(Q.differeAnsMax)} ans qui suivent la fin des études. Pendant ce temps, le gouvernement paie les intérêts. Il faut avoir fait tous les paiements prévus par une demande précédente pour en obtenir une nouvelle.` },
      ];
    },
  },
  en: {
    slug: 'quebec-student-loan-repayment',
    nav: 'Loan repayment',
    card: 'Monthly payment, interest and the 15% debt remission: what your Quebec student loan will cost.',
    title: 'Quebec student loan repayment: monthly cost and remission',
    description: 'Quebec student loan repayment: monthly payment by debt and term, prime rate plus 0.5%, interest for six months after studies, the 15% debt remission, deferral.',
    h1: 'Quebec student loan: how much to repay each month',
    intro: 'For Quebec student loan repayment, enter your study debt, today’s prime rate and the agreed term: the tool works out the monthly payment, the interest and the effect of the 15% debt remission.',
    resume: (H) => {
      const { Q, dette, avec } = ex(H);
      return `A loan under Quebec’s Loans and Bursaries Program is repaid to the financial institution that paid it, not to the government. During your studies the state pays the interest. Six months after you finish, the institution sends a notice and payments begin; during those six months interest is yours to bear: you can pay it as it falls due or let it be added to the principal. The rate is the prime rate plus ${H.pct(Q.marge, 1)}, or a fixed rate negotiated with the institution. The term is agreed with it too. If you received a bursary every year and finished your programme on time, the Debt Remission Program cuts the loan for that programme by ${H.pct(Q.remise, 0)}; you apply within ${H.num(Q.remiseDelaiAns)} years. For a ${H.cad(dette)} debt, an assumed prime rate of ${H.num(H.P.exemple.valeurs.tauxPrefere, 2)}% and ${H.num(H.P.exemple.valeurs.annees)} years, the monthly payment is ${H.cad(avec.mensualite, 2)} after remission.`;
    },
    body: (H) => {
      const { Q, v, dette, sans, avec, court } = ex(H);
      return `<h2>Quebec student loan repayment: with and without debt remission</h2>
${H.table(['', 'No remission', `With ${H.pct(Q.remise, 0)} remission`, `With remission, ${H.num(v.annees / 2)} years`], [
  ['Principal to repay', H.cad(sans.capital), H.cad(avec.capital), H.cad(court.capital)],
  ['Monthly payment', H.cad(sans.mensualite, 2), H.cad(avec.mensualite, 2), H.cad(court.mensualite, 2)],
  ['Interest for the 6 months after studies', H.cad(sans.interetsGrace, 2), H.cad(avec.interetsGrace, 2), H.cad(court.interetsGrace, 2)],
  ['Total interest', H.cad(sans.interets, 2), H.cad(avec.interets, 2), H.cad(court.interets, 2)],
], `${H.cad(dette)} debt, assumed rate ${H.num(v.tauxPrefere, 2)}% + ${H.pct(Q.marge, 1)}, level payments`, ['l', 'r', 'r', 'r'])}
<p>The prime rate changes: the one in the example is an assumption, not a figure published by Student Financial Assistance. With a variable rate the payment follows the rate; a negotiated fixed rate locks it (${H.src('qcRembourser', 'Québec.ca, repaying your loan')}).</p>
<h2>The six months after your studies</h2>
<p>Three choices: start repaying straight away, principal and interest; pay interest only for six months; or wait for the institution’s notice, and that period’s interest is added to the debt. Each year the institution sends a slip for the non-refundable tax credit on the interest.</p>
<h2>The ${H.pct(Q.remise, 0)} debt remission</h2>
<p>It applies to the loan received for a programme finished on time, full-time, with a bursary for every award year. For graduate studies you must also have had remission at undergraduate level. Apply within ${H.num(Q.remiseDelaiAns)} years of finishing; the amount goes to the financial institution and is not taxable income (${H.src('qcRemise', 'debt remission program')}).</p>
<!--mini:pretbourse-->
<h2>If you cannot pay</h2>
<p>Deferred repayment lowers or suspends payments for ${H.num(Q.differeMois)}-month periods, if your finances are precarious, you stopped studying more than six months ago and finished less than ${H.num(Q.differeAnsMax)} years ago; ${H.num(Q.differeMax)} months at most in total. Meanwhile the government pays the interest (${H.src('qcDiffere', 'deferred repayment')}). A loan that goes unpaid is passed to the collection service, which can withhold your provincial tax refunds.</p>
<h2>Debt limits</h2>
<p>No aid is granted if the debt limit for your level of study is reached at the start of the year: ${H.cad(Q.endettement.preu)} for pre-university college, ${H.cad(Q.endettement.univ1Court)} or ${H.cad(Q.endettement.univ1Long)} for undergraduates depending on programme length, ${H.cad(Q.endettement.univ3)} for doctoral studies (${H.src('qcBrochure', '2026-2027 brochure')}).</p>`;
    },
    faqs: (H) => {
      const { Q } = ex(H);
      return [
        { q: 'What interest rate does a Quebec student loan carry?', a: `The prime rate plus ${H.pct(Q.marge, 1)}. The prime rate moves with monetary policy: take today’s figure from your financial institution. You can also agree a fixed rate, set in advance and unchanged for the agreement. Interest paid qualifies for a non-refundable tax credit.` },
        { q: 'When do I start repaying my student loan?', a: 'Six months after your studies end, when your financial institution’s notice arrives. During those six months interest is yours to pay: monthly, or added to the principal. A temporary break in studies, with a planned return, can postpone repayment. Until then the government pays the interest.' },
        { q: 'Who gets the 15% debt remission?', a: `A student who studied full-time, received a Loans and Bursaries Program bursary for every award year of the programme and finished it on time. For graduate studies you must already have had remission at undergraduate level. Apply within ${H.num(Q.remiseDelaiAns)} years of finishing the programme.` },
        { q: 'How long can deferred repayment last?', a: `Each application covers ${H.num(Q.differeMois)} months and can be renewed, up to ${H.num(Q.differeMax)} months in total, within ${H.num(Q.differeAnsMax)} years of finishing your studies. Meanwhile the government pays the interest. You must have made all payments due under a previous application to get a new one.` },
      ];
    },
  },
});
