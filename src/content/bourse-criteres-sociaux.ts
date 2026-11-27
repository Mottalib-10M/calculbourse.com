import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const ex = (H: Helpers) => {
  const F = H.P.fr, e = F.ectsParDroit as Record<string, number>;
  return { F, e };
};

export default defineGuide({
  id: 'bourse-criteres-sociaux',
  group: 'fr',
  order: 40,
  mini: 'droits',
  tool: 'mini',
  miniHref: 'simulateur-bourse-crous',
  related: ['simulateur-bourse-crous', 'bourse-crous', 'echelon-bourse', 'home'],
  sources: ['frCirculaire', 'frSp'],
  fr: {
    slug: 'bourse-criteres-sociaux',
    nav: 'Âge, droits et crédits',
    card: 'Les conditions hors revenus : âge, droits à bourse restants, crédits ECTS à valider.',
    title: 'Bourse critères sociaux 2026-2027 : âge, droits, crédits',
    description: 'Bourse sur critères sociaux 2026-2027 : limite d’âge, sept droits à bourse, crédits ECTS exigés pour le 3e, 4e et 6e droit, cas d’exclusion et droits en plus.',
    h1: 'Bourse sur critères sociaux : ai-je encore droit à une année ?',
    intro: 'La bourse critères sociaux dépend aussi de l’âge de l’étudiant, de ses années de bourse déjà perçues et de ses crédits validés. L’outil vérifie les conditions de la circulaire 2026-2027 qui jouent avant même le calcul des revenus.',
    resume: (H) => {
      const { F, e } = ex(H);
      return `Pour toucher la bourse sur critères sociaux, il ne suffit pas d’être sous le plafond de revenus. La circulaire du 13 février 2026 pose trois conditions de parcours. L’âge : moins de ${H.num(F.ageMax1re)} ans au 1er janvier de l’année d’inscription pour une première demande, et ${H.num(F.ageMax)} ans au plus dans tous les cas (${H.num(F.ageMaxHandicap)} ans pour un étudiant handicapé reconnu par la CDAPH), avec un an de plus par enfant élevé. Le nombre de droits : ${H.num(F.droitsMax)} années de bourse au plus sur toutes les études, dont ${H.num(F.droitsLicence)} au plus en licence ou dans un cursus plus court. La progression : le 3e droit exige ${H.num(e['3'])} crédits ECTS validés, les 4e et 5e ${H.num(e['4'])}, les 6e et 7e ${H.num(e['6'])}, sauf passage en année supérieure accordé par l’établissement. S’y ajoutent des exclusions : apprentis, demandeurs d’emploi inscrits à France Travail, étudiants en contrat de professionnalisation ou retraités. Chaque année de bourse consomme un droit, même à l’échelon 0 bis.`;
    },
    body: (H) => {
      const { F, e } = ex(H);
      return `<h2>Bourse sur critères sociaux : les crédits à valider, droit par droit</h2>
${H.table(['Droit demandé', 'Crédits ECTS validés au moins', 'Ou'], [
  ['1er et 2e', '—', '—'],
  ['3e', H.num(e['3']), '2 semestres ou 1 année'],
  ['4e et 5e', H.num(e['4']), '4 semestres ou 2 années'],
  ['6e et 7e', H.num(e['6']), '6 semestres ou 3 années'],
], 'Circulaire du 13 février 2026, II.2.1', ['l', 'r', 'l'])}
<p>Un étudiant admis par son établissement à passer dans l’année supérieure a droit à la bourse quel que soit le nombre de crédits déjà validés, dans la limite des droits de son cursus.</p>
<h2>Licence, puis master : deux enveloppes</h2>
<p>Le cursus licence, et tout cursus de même durée ou plus court (BTS, BUT, classes préparatoires), ouvre ${H.num(F.droitsLicence)} droits au plus, réorientations comprises. Au-delà de la licence, il reste quatre droits si vous en avez utilisé trois, trois si vous en avez utilisé quatre, deux si vous en avez utilisé cinq. Le total ne dépasse jamais ${H.num(F.droitsMax)} droits, hors droits supplémentaires.</p>
<h2>Les droits supplémentaires</h2>
<ul>
<li>Un droit par cursus en cas d’échec dû à la situation familiale ou personnelle (maladie grave, décès, maternité), attesté par les services médicaux et sociaux, ou après un service civique ou un volontariat.</li>
<li>Un droit pour un parcours linéaire en médecine, odontologie ou pharmacie, un pour un contrat de réussite pédagogique (première année de licence en deux ans), un pour un stage obligatoire.</li>
<li>Trois droits pour un étudiant handicapé reconnu par la CDAPH ou un sportif de haut niveau.</li>
</ul>
<h2>Qui est exclu</h2>
<p>La ${H.src('frCirculaire', 'circulaire')} écarte notamment les étudiants inscrits à France Travail comme demandeurs d’emploi, les apprentis et les contrats de professionnalisation, les personnes qui touchent une pension de retraite et les étudiants en simple mise à niveau linguistique à l’étranger. La formation doit être habilitée à recevoir des boursiers, en formation initiale.</p>
<!--mini:echelon-->
<h2>Et ensuite</h2>
<p>Si l’outil indique que les conditions sont remplies, reste la condition de revenus : le ${H.a('simulateur-bourse-crous', 'simulateur d’échelon')} la vérifie. Le dossier social étudiant se dépose du ${H.date(F.dseDebut)} au ${H.date(F.dseFin)}.</p>`;
    },
    faqs: (H) => {
      const { F, e } = ex(H);
      return [
        { q: 'Jusqu’à quel âge peut-on avoir une bourse sur critères sociaux ?', a: `Pour une première demande, il faut avoir moins de ${H.num(F.ageMax1re)} ans au 1er janvier de l’année d’inscription. Pour les années suivantes, ${H.num(F.ageMax)} ans au plus, à condition de ne pas interrompre ses études après ${H.num(F.ageMax1re)} ans. La limite recule d’un an par enfant élevé et de la durée d’un service civique ou d’un volontariat. Avec la CDAPH, la limite des ${H.num(F.ageMax1re)} ans ne joue pas et le plafond est de ${H.num(F.ageMaxHandicap)} ans.` },
        { q: 'Combien de crédits faut-il pour garder sa bourse en troisième année ?', a: `Le 3e droit à bourse demande ${H.num(e['3'])} crédits ECTS validés, soit l’équivalent d’une année. Sans eux, l’année n’est pas financée, sauf si l’établissement vous admet en année supérieure. Le 4e droit en demande ${H.num(e['4'])}, le 6e ${H.num(e['6'])}. Un redoublement en première année consomme donc un droit sans bloquer le suivant.` },
        { q: 'Un redoublement fait-il perdre la bourse ?', a: `Pas forcément. Le redoublement consomme un droit à bourse, mais le droit suivant reste ouvert tant que les crédits exigés sont atteints. Le vrai risque vient de la limite : ${H.num(F.droitsLicence)} droits pour le cursus licence. Un échec dû à une maladie grave ou à un décès dans la famille peut ouvrir un droit supplémentaire, sur avis des services médicaux et sociaux.` },
        { q: 'Un apprenti peut-il cumuler bourse et salaire ?', a: 'Non. Les étudiants rémunérés sous contrat d’apprentissage ou de professionnalisation sont exclus de la bourse sur critères sociaux, de même que les demandeurs d’emploi inscrits à France Travail. Un job étudiant classique, en revanche, n’empêche pas la bourse : seuls comptent les revenus des parents de deux ans plus tôt, et l’assiduité aux cours.' },
      ];
    },
  },
  en: {
    slug: 'need-based-grant-eligibility',
    nav: 'Age, entitlements, credits',
    card: 'The conditions besides income: age, grant years left, ECTS credits to pass.',
    title: 'Need-based grant eligibility 2026-2027: age, years, credits',
    description: 'French need-based grant eligibility 2026-2027: age limits, seven grant entitlements, ECTS credits needed for the 3rd, 4th and 6th year, exclusions, extra years.',
    h1: 'Need-based grant: am I still entitled to another year?',
    intro: 'Need-based grant eligibility starts with your age, the grant years you have already used and your credits passed: the tool checks the 2026-2027 circular’s conditions that apply before income is even looked at.',
    resume: (H) => {
      const { F, e } = ex(H);
      return `To receive France’s need-based higher-education grant (bourse sur critères sociaux), being under the income ceiling is not enough. The circular of 13 February 2026 sets three progress conditions. Age: under ${H.num(F.ageMax1re)} on 1 January of the enrolment year for a first application, and ${H.num(F.ageMax)} at most in every case (${H.num(F.ageMaxHandicap)} for a student with a disability recognised by the CDAPH), plus one year per child raised. Number of entitlements: ${H.num(F.droitsMax)} grant years at most over all your studies, of which ${H.num(F.droitsLicence)} at most on a bachelor’s or shorter course. Progress: the 3rd entitlement requires ${H.num(e['3'])} ECTS credits passed, the 4th and 5th ${H.num(e['4'])}, the 6th and 7th ${H.num(e['6'])}, unless your institution lets you into the next year. Some groups are excluded: apprentices, job seekers registered with France Travail, students on professional-training contracts and pensioners. Each grant year uses up one entitlement, even at level 0 bis.`;
    },
    body: (H) => {
      const { F, e } = ex(H);
      return `<h2>Need-based grant eligibility: credits to pass, entitlement by entitlement</h2>
${H.table(['Entitlement requested', 'ECTS credits passed, at least', 'Or'], [
  ['1st and 2nd', '—', '—'],
  ['3rd', H.num(e['3']), '2 semesters or 1 year'],
  ['4th and 5th', H.num(e['4']), '4 semesters or 2 years'],
  ['6th and 7th', H.num(e['6']), '6 semesters or 3 years'],
], 'Circular of 13 February 2026, II.2.1', ['l', 'r', 'l'])}
<p>A student whom the institution admits to the next year is entitled to the grant whatever the credits already passed, within the entitlements of the course.</p>
<h2>Bachelor’s, then master’s: two allowances</h2>
<p>The bachelor’s course, and any course of the same length or shorter (BTS, BUT, preparatory classes), opens ${H.num(F.droitsLicence)} entitlements at most, including changes of course. Beyond the bachelor’s, four remain if you used three, three if you used four, two if you used five. The total never exceeds ${H.num(F.droitsMax)}, apart from extra entitlements.</p>
<h2>Extra entitlements</h2>
<ul>
<li>One per course after a failure due to family or personal circumstances (serious illness, death, maternity), confirmed by the medical and social services, or after civic service or volunteering.</li>
<li>One for a straight path in medicine, dentistry or pharmacy, one for a success contract (first bachelor’s year spread over two), one for a compulsory internship.</li>
<li>Three for a student with a disability recognised by the CDAPH or an elite athlete.</li>
</ul>
<h2>Who is excluded</h2>
<p>The ${H.src('frCirculaire', 'circular')} excludes in particular students registered with France Travail as job seekers, apprentices and professional-training contracts, people drawing a retirement pension and students on language-only courses abroad. The course must be approved for grant holders, in initial education.</p>
<!--mini:echelon-->
<h2>Next step</h2>
<p>If the tool says the conditions are met, the income test remains: the ${H.a('simulateur-bourse-crous', 'level calculator')} checks it. The student social file is filed from ${H.date(F.dseDebut)} to ${H.date(F.dseFin)}.</p>`;
    },
    faqs: (H) => {
      const { F, e } = ex(H);
      return [
        { q: 'Up to what age can you get a French need-based grant?', a: `For a first application you must be under ${H.num(F.ageMax1re)} on 1 January of the enrolment year. For later years, ${H.num(F.ageMax)} at most, provided you do not break off your studies after ${H.num(F.ageMax1re)}. The limit moves back one year per child raised and by the length of civic service or volunteering. With a CDAPH decision the ${H.num(F.ageMax1re)} limit does not apply and the cap is ${H.num(F.ageMaxHandicap)}.` },
        { q: 'How many credits do I need to keep my grant in third year?', a: `The 3rd grant entitlement requires ${H.num(e['3'])} ECTS credits passed, a year’s worth. Without them the year is not funded, unless your institution admits you to the next year. The 4th requires ${H.num(e['4'])}, the 6th ${H.num(e['6'])}. Repeating the first year therefore uses an entitlement without blocking the next.` },
        { q: 'Do I lose the grant if I repeat a year?', a: `Not necessarily. Repeating uses up a grant entitlement, but the next one stays open as long as the required credits are reached. The real risk is the cap: ${H.num(F.droitsLicence)} entitlements for the bachelor’s course. A failure caused by serious illness or a death in the family can open an extra entitlement, on the advice of the medical and social services.` },
        { q: 'Can an apprentice combine the grant with a wage?', a: 'No. Students paid under an apprenticeship or professional-training contract are excluded from the need-based grant, as are job seekers registered with France Travail. An ordinary student job, on the other hand, does not stop the grant: only your parents’ income from two years earlier counts, along with attendance.' },
      ];
    },
  },
});
