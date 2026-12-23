"use strict";
/* All prices and dates come from knowledge_base.md (official 2027 PDF). Change them there first. */
const WA = "60175033851";
const TODAY = (() => { const d = new Date(), p = new URLSearchParams(location.search).get("today"); return p ? new Date(p + "T12:00") : new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12); })();
// [start, end of a 3-month stay (null = runs into 2028, dates not published)]
const INTAKES = [["2027-01-04","2027-04-02"],["2027-02-02","2027-04-30"],["2027-03-08","2027-06-01"],["2027-04-05","2027-07-02"],["2027-05-03","2027-07-30"],["2027-06-09","2027-08-27"],["2027-07-05","2027-10-01"],["2027-08-02","2027-10-29"],["2027-09-06","2027-11-26"],["2027-10-04","2027-12-24"],["2027-11-01",null],["2027-11-29",null]];
const LIST = [3400,6300,9200,15650,18550,21450,24350,27750,30650,33550,36450,39350];
const OFFER = {2:5140,3:6300,6:17100,8:21950,10:24850,12:27750};
const KID = [3900,7300,10700,14100];
const BETTER = {4:6,5:6,7:8,9:10,11:12};
const VISA_LEAD = 60, SHORT_LEAD = 10; // days before an intake: when to stop suggesting student-visa / short courses

// code: [ar, fr, en, visa-free days (0 = ask), airport, month-name set]
const C = {
 dz:["الجزائر","Algérie","Algeria",90,"ALG","dz"], ma:["المغرب","Maroc","Morocco",90,"CMN","ma"], tn:["تونس","Tunisie","Tunisia",90,"TUN","dz"],
 ly:["ليبيا","Libye","Libya",30,"TIP","eg"], eg:["مصر","Égypte","Egypt",90,"CAI","eg"], sd:["السودان","Soudan","Sudan",90,"PZU","eg"], mr:["موريتانيا","Mauritanie","Mauritania",30,"NKC","eg"],
 sa:["السعودية","Arabie saoudite","Saudi Arabia",90,"RUH","eg"], ae:["الإمارات","Émirats","UAE",90,"DXB","eg"], om:["عُمان","Oman","Oman",90,"MCT","eg"], kw:["الكويت","Koweït","Kuwait",90,"KWI","eg"], qa:["قطر","Qatar","Qatar",90,"DOH","eg"], bh:["البحرين","Bahreïn","Bahrain",90,"BAH","eg"],
 ye:["اليمن","Yémen","Yemen",90,"ADE","eg"], jo:["الأردن","Jordanie","Jordan",90,"AMM","sh"], lb:["لبنان","Liban","Lebanon",90,"BEY","sh"], sy:["سوريا","Syrie","Syria",90,"DAM","sh"], ps:["فلسطين","Palestine","Palestine",30,"···","sh"], iq:["العراق","Irak","Iraq",30,"BGW","sh"], so:["الصومال","Somalie","Somalia",30,"MGQ","eg"],
 my:["أنا في ماليزيا","Déjà en Malaisie","Already in Malaysia",-1,"KUL","eg"], xx:["بلد آخر","Autre pays","Another country",0,"···","eg"]
};
const MONTHS = {
 dz:["جانفي","فيفري","مارس","أفريل","ماي","جوان","جويلية","أوت","سبتمبر","أكتوبر","نوفمبر","ديسمبر"],
 ma:["يناير","فبراير","مارس","أبريل","ماي","يونيو","يوليوز","غشت","شتنبر","أكتوبر","نونبر","دجنبر"],
 eg:["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"],
 sh:["كانون الثاني","شباط","آذار","نيسان","أيار","حزيران","تموز","آب","أيلول","تشرين الأول","تشرين الثاني","كانون الأول"],
 fr:["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"],
 en:["January","February","March","April","May","June","July","August","September","October","November","December"]
};
const T = {
fr:{brand:"Imad",role:"Représentant officiel, Sheffield Academy",h1:"Ton anglais commence à Kuala Lumpur",lead:"Choisis ton pays et vois les sessions 2027 et la durée qui va avec ton entrée en Malaisie.",cta:"Préparer mon inscription",cta2:"Calculer le prix",
bh:"Prochaines sessions",from:"Je viens de",b1:"Début",b2:"Fin des 3 mois",b3:"À réserver maintenant",
ph:"Combien de mois veux-tu étudier ?",pl:"Choisis une durée et vois le prix complet. Les barres jaunes sont en offre 2027.",adult:"Adulte",kid:"Enfant",months:"Nombre de mois",k1:"Prix de l'offre",k2:"Prix normal",want:"Je veux cette durée",
fine:"Il existe aussi des cours de 1 à 3 semaines. Les offres sont limitées et l'académie n'a pas donné de date de fin : je te confirme le prix final et les taxes par écrit avant tout paiement.",
ch:"C'est ici que tu passeras tes journées",cl:"10e étage de Menara Chan, à environ 5 minutes à pied des tours Petronas.",c1:"12 étudiants maximum par classe. Le programme intensif : 6 heures par jour entre cours et ateliers.",c2:"Sheffield Academy enseigne à Kuala Lumpur depuis 2010.",c3:"Après les cours : des jeux, une pause et des amis avec qui parler anglais.",
dh:"Un accord clair entre nous",d1:"Ce que je fais",d1a:"Je te réponds moi-même, en darija, arabe, français ou anglais.",d1b:"Je vérifie ton dossier avant l'envoi à l'académie.",d1c:"Je t'envoie le prix final par écrit avant que tu paies.",d1d:"Je reste à tes côtés avec l'équipe de l'académie jusqu'à la fin de tes études.",d2:"Ce que je ne promets pas",d2a:"Le visa : seule l'immigration malaisienne décide.",d2b:"Un score IELTS ou une admission : ça dépend de ton travail.",d2c:"Un job pendant les cours : prévois ton budget comme si tu ne pouvais pas travailler.",
sh:"Du premier message au premier cours",s1:"Tu m'envoies ton pays et ton objectif sur WhatsApp.",s2:"On choisit la session et on prépare tes documents.",s3:"S'il te faut un visa étudiant, tu paies seulement les frais de visa à l'avance et l'académie dépose la demande.",s4:"À l'académie, une fois le paiement complet, tu passes le test de niveau et tu rejoins ta classe.",s5:"On te suit pendant toute ta formation, jusqu'à la fin de tes études.",
oh:"Ton dossier visa est prêt ?",o1:"Passeport valable au moins 18 mois",o2:"Photo 45×35 mm sur fond blanc",o3:"Bac et relevé de notes, avec traduction anglaise",o4:"Formulaire de déclaration de santé",
fh:"Questions avant de réserver",q1:"Faut-il l'IELTS pour s'inscrire ?",a1:"Non. Tu passes le test de niveau à l'académie, à ton arrivée et une fois le paiement complet. Il te place dans la bonne classe, de débutant à avancé.",q6:"Quand est-ce que je paie ?",a6:"S'il te faut un visa étudiant, tu paies seulement les frais de visa à l'avance, et le reste à ton arrivée à l'académie. Je t'envoie les deux montants par écrit avant de commencer. Pour les cours plus courts, demande-moi quand payer.",q2:"Puis-je étudier 3 mois sans visa étudiant ?",a2:"Les prix de l'académie jusqu'à 3 mois n'incluent pas de visa étudiant : tu entres selon les règles de ton passeport. Certaines sessions durent 89 jours du premier au dernier cours. Demande-moi avant d'acheter ton billet et vérifie auprès de l'ambassade de Malaisie.",q3:"Quand demander le visa étudiant ?",a3:"Commence au moins deux mois avant la session. Le délai varie selon le dossier et le pays, et personne ne peut le garantir.",q4:"À qui je paie ?",a4:"Toujours sur le compte officiel de Sheffield Academy, avec un reçu officiel. Je ne reçois jamais l'argent des étudiants.",q5:"Et le logement ?",a5:"L'académie t'aide à trouver un logement en trois gammes : Elite, Premium et Normal. Il n'est pas inclus dans les prix ci-dessus ; je t'envoie les options actuelles après confirmation avec l'académie.",
ah:"Préparons ton inscription",al:"Remplis la carte, WhatsApp s'ouvre avec ton message prêt. Ce site n'enregistre pas tes informations.",fn:"Nom complet",fc:"Pays",fcity:"Ville",fl:"Ton niveau actuel",l1:"Débutant",l2:"Intermédiaire",l3:"Avancé",l4:"Je ne sais pas",fg:"Ton objectif",g1:"Apprendre l'anglais",g2:"IELTS ou université",g3:"Travail",g4:"Cours pour mon enfant",fs:"Session",fd:"Durée",fpa:"Passeport valable 18 mois ?",yes:"Oui",no:"Non ou pas sûr",fq:"Ta question (facultatif)",send:"Envoyer sur WhatsApp",passh:"Ton plan",pprice:"Prix",passn:"Un résumé de ton plan, pas un billet ni une inscription.",
disc:"Page d'Imad Arbaoui, représentant et agent agréé de Sheffield Academy. Ce n'est pas le site officiel de l'académie. Prix selon la grille officielle 2027, susceptibles de changer. Visa soumis à l'accord de l'immigration malaisienne."},
en:{brand:"Imad",role:"Official representative, Sheffield Academy",h1:"Your English starts in Kuala Lumpur",lead:"Pick your country to see the 2027 intakes and the course length that fits your entry to Malaysia.",cta:"Plan my course",cta2:"Work out the price",
bh:"Next intakes",from:"Coming from",b1:"Starts",b2:"3 months ends",b3:"What you can book now",
ph:"How many months do you want to study?",pl:"Pick a length to see the full price. Yellow bars have a 2027 offer.",adult:"Adult",kid:"Child",months:"Number of months",k1:"Offer price",k2:"Regular price",want:"I want this length",
fine:"Courses of 1 to 3 weeks are available too. Offers are limited and the academy hasn't given an end date, so I confirm your final price and any tax in writing before you pay.",
ch:"This is where you'll spend your day",cl:"Level 10, Menara Chan, about 5 minutes' walk from the Petronas Towers.",c1:"12 students at most in a class. The intensive programme is 6 hours a day of classes and workshops.",c2:"Sheffield Academy has taught in Kuala Lumpur since 2010.",c3:"After class: games, a break and friends to speak English with.",
dh:"A clear deal between us",d1:"What I do",d1a:"I answer you myself, in Darija, Arabic, French or English.",d1b:"I check your file before it goes to the academy.",d1c:"I send your final price in writing before you pay.",d1d:"I stay with you, alongside the academy's team, until you graduate.",d2:"What I don't promise",d2a:"A visa: only Malaysian immigration decides.",d2b:"An IELTS score or a university place: that depends on your work.",d2c:"A job while you study: plan your budget as if you can't work.",
sh:"From first message to first class",s1:"You send me your country and goal on WhatsApp.",s2:"We choose the intake and prepare your documents.",s3:"If you need a student visa, you pay only the visa fee in advance and the academy applies.",s4:"At the academy, once your payment is complete, you take the placement test and join your class.",s5:"We support you throughout your studies, until you graduate.",
oh:"Is your visa file ready?",o1:"Passport valid for at least 18 months",o2:"45×35 mm photo on a white background",o3:"High-school certificate and transcript, with English translation",o4:"Health declaration form",
fh:"Questions before you book",q1:"Do I need IELTS to enrol?",a1:"No. You take a placement test at the academy when you arrive, once your payment is complete. It puts you in the right class, from beginner to advanced.",q6:"When do I pay?",a6:"If you need a student visa, you pay only the visa fee in advance and the rest when you arrive at the academy. I send you both amounts in writing before we start. For shorter courses, ask me when payment is due.",q2:"Can I study 3 months without a student visa?",a2:"The academy's prices up to 3 months don't include a student visa, so you enter under your passport's own rules. Some intakes run 89 days from first class to last. Ask me before you buy a ticket, and check with the Malaysian embassy.",q3:"When should I apply for the student visa?",a3:"Start at least two months before the intake. Timing depends on your file and country, and nobody can guarantee it.",q4:"Who do I pay?",a4:"Always Sheffield Academy's official account, with an official receipt. I never hold students' money.",q5:"What about accommodation?",a5:"The academy helps you find a place in three tiers: Elite, Premium and Normal. It isn't included in the prices above. I send current options once the academy confirms them.",
ah:"Let's plan your course",al:"Fill in the card and WhatsApp opens with your message ready. This site doesn't save your details.",fn:"Full name",fc:"Country",fcity:"City",fl:"Your current level",l1:"Beginner",l2:"Intermediate",l3:"Advanced",l4:"I don't know",fg:"Your goal",g1:"Learn English",g2:"IELTS or university",g3:"Work",g4:"A course for my child",fs:"Intake",fd:"Length",fpa:"Passport valid 18 months?",yes:"Yes",no:"No or not sure",fq:"Your question (optional)",send:"Send on WhatsApp",passh:"Your plan",pprice:"Price",passn:"A summary of your plan, not a ticket or an enrolment.",
disc:"This is the page of Imad Arbaoui, authorised representative and agent of Sheffield Academy. It is not the academy's official website. Prices follow the official 2027 list and may change. Visas are subject to Malaysian immigration approval."}
};
const D = {
ar:{after:"لاحقاً أو في 2028",none:"انتهت دفعات 2027. راسلني لمعرفة تواريخ 2028.",all:"كل المدد",d90:"حتى 3 أشهر",d30:"شهر واحد",ask:"اسألني أولاً",tba:"2028",later:"الدفعات التالية",first:"العودة إلى الأقرب",
 r90:c=>`جواز ${c}: دخول بدون تأشيرة حتى 90 يوماً حسب المعلومات المنشورة، وهذا يناسب عرض شهرين + شهر مجاناً إذا وصلت قبل أول درس مباشرة. أكّد مع السفارة الماليزية قبل الحجز. من 4 أشهر، تحتاج تأشيرة طالب.`,
 r30:c=>`جواز ${c}: دخول بدون تأشيرة حتى 30 يوماً حسب المعلومات المنشورة، وهذا لا يكفي لدورة 3 أشهر. أكّد مع السفارة الماليزية. من 4 أشهر، تحتاج تأشيرة طالب.`,
 r0:()=>"قواعد الدخول تختلف حسب جوازك. اسألني وأكّد مع السفارة الماليزية قبل الحجز. من 4 أشهر، تحتاج تأشيرة طالب.",rm:()=>"أنت في ماليزيا؟ أرسل لي نوع إقامتك الحالية، وأتأكد مع الأكاديمية مما يمكنك دراسته.",
 mo:n=>n===1?"شهر واحد":n===2?"شهران":n<11?n+" أشهر":n+" شهراً",free3:"شهران + شهر مجاناً",free12:"ادفع 8 أشهر وادرس 12",reg:"السعر العادي",save:"توفّر",per:"للشهر",
 incS:"يشمل: الدراسة، التسجيل، اختبار المستوى، شهادة. بدون تأشيرة طالب.",incB:"يشمل: الدراسة، التسجيل، الفحص الطبي، التأمين الصحي، تأشيرة الطالب. تدفع رسوم التأشيرة فقط مسبقاً، والباقي عند الوصول.",incL:"يشمل: الدراسة، التسجيل، تأشيرة الطالب، التأمين، الفحص الطبي، الاستقبال في المطار، اختبار IELTS مجاني، شهادة. تدفع رسوم التأشيرة فقط مسبقاً، والباقي عند الوصول.",incN:"يشمل: الدراسة والتسجيل. بدون تأشيرة طالب.",incK:"يشمل: الدراسة والتسجيل. اسألني عن التأشيرة لطفلك.",
 less:(a,b)=>`${a} أقل سعراً: ${b}.`,more:(a,b)=>`مقابل ${b} إضافية فقط تحصل على ${a}.`,pick:"اختر هذه المدة",docs:n=>n===4?"ملفك مكتمل. راسلني.":`جاهز: ${n} من 4`,
 fx:(r,d)=>`الدولار تقريبي (1 USD ≈ ${r} MYR، ${d}). الدفع بالرينغيت.`,hi:"السلام عليكم عماد، حاب معلومات على أكاديمية شيفيلد.",msg:"السلام عليكم عماد، جيت من صفحتك تاع شيفيلد."},
fr:{after:"Plus tard ou en 2028",none:"Les sessions 2027 sont passées. Écris-moi pour les dates 2028.",all:"Toutes les durées",d90:"Jusqu'à 3 mois",d30:"1 mois",ask:"Demande-moi",tba:"2028",later:"Sessions suivantes",first:"Revenir aux prochaines",
 r90:c=>`Passeport (${c}) : entrée sans visa jusqu'à 90 jours selon les informations publiées, ce qui convient à l'offre 2 mois + 1 offert si tu arrives juste avant le premier cours. À confirmer auprès de l'ambassade de Malaisie avant de réserver. À partir de 4 mois, il faut un visa étudiant.`,
 r30:c=>`Passeport (${c}) : entrée sans visa jusqu'à 30 jours selon les informations publiées, trop court pour 3 mois de cours. À confirmer auprès de l'ambassade de Malaisie. À partir de 4 mois, il faut un visa étudiant.`,
 r0:()=>"Les règles d'entrée dépendent de ton passeport. Demande-moi et vérifie auprès de l'ambassade de Malaisie avant de réserver. À partir de 4 mois, il faut un visa étudiant.",rm:()=>"Déjà en Malaisie ? Envoie-moi ton type de séjour actuel et je vérifie avec l'académie ce que tu peux suivre.",
 mo:n=>n+" mois",free3:"2 mois + 1 mois offert",free12:"Paie 8 mois, étudie 12",reg:"Prix normal",save:"tu économises",per:"par mois",
 incS:"Inclus : cours, inscription, test de niveau, certificat. Sans visa étudiant.",incB:"Inclus : cours, inscription, visite médicale, assurance santé, visa étudiant. Seuls les frais de visa se paient à l'avance, le reste à ton arrivée.",incL:"Inclus : cours, inscription, visa étudiant, assurance, visite médicale, accueil à l'aéroport, test IELTS gratuit, certificat. Seuls les frais de visa se paient à l'avance, le reste à ton arrivée.",incN:"Inclus : cours et inscription. Sans visa étudiant.",incK:"Inclus : cours et inscription. Demande-moi pour le visa de ton enfant.",
 less:(a,b)=>`${a} coûtent moins cher : ${b}.`,more:(a,b)=>`Pour ${b} de plus, tu passes à ${a}.`,pick:"Choisir cette durée",docs:n=>n===4?"Dossier complet. Écris-moi.":`Prêt : ${n} sur 4`,
 fx:(r,d)=>`Dollars indicatifs (1 USD ≈ ${r} MYR, ${d}). Paiement en ringgit.`,hi:"Bonjour Imad, je veux des infos sur Sheffield Academy.",msg:"Bonjour Imad, je viens de ta page Sheffield."},
en:{after:"Later or in 2028",none:"The 2027 intakes have finished. Message me for the 2028 dates.",all:"All lengths",d90:"Up to 3 months",d30:"1 month",ask:"Ask me first",tba:"2028",later:"Later intakes",first:"Back to the nearest",
 r90:c=>`Passport from ${c}: visa-free entry for up to 90 days according to published information, which suits the 2 months + 1 free offer if you land just before the first class. Confirm with the Malaysian embassy before you book. From 4 months, you need a student visa.`,
 r30:c=>`Passport from ${c}: visa-free entry for up to 30 days according to published information, too short for a 3-month course. Confirm with the Malaysian embassy. From 4 months, you need a student visa.`,
 r0:()=>"Entry rules depend on your passport. Ask me, and check with the Malaysian embassy before you book. From 4 months, you need a student visa.",rm:()=>"Already in Malaysia? Send me your current pass type and I'll check with the academy what you can study.",
 mo:n=>n+(n===1?" month":" months"),free3:"2 months + 1 month free",free12:"Pay for 8 months, study 12",reg:"Regular price",save:"you save",per:"a month",
 incS:"Includes tuition, registration, placement test and certificate. No student visa.",incB:"Includes tuition, registration, medical check-up, health insurance and student visa. Only the visa fee is paid in advance, the rest when you arrive.",incL:"Includes tuition, registration, student visa, insurance, medical check-up, airport pick-up, free IELTS test and certificate. Only the visa fee is paid in advance, the rest when you arrive.",incN:"Includes tuition and registration. No student visa.",incK:"Includes tuition and registration. Ask me about a visa for your child.",
 less:(a,b)=>`${a} cost less: ${b}.`,more:(a,b)=>`For ${b} more, you get ${a}.`,pick:"Choose this length",docs:n=>n===4?"Your file is complete. Message me.":`Ready: ${n} of 4`,
 fx:(r,d)=>`USD is approximate (1 USD ≈ ${r} MYR, ${d}). You pay in ringgit.`,hi:"Hi Imad, I'd like info about Sheffield Academy.",msg:"Hi Imad, I'm coming from your Sheffield page."}
};

const $ = id => document.getElementById(id), q = new URLSearchParams(location.search);
const store = { get(k){ try { return localStorage.getItem(k) } catch { return null } }, set(k,v){ try { localStorage.setItem(k,v) } catch {} } };
if (q.get("motion") === "1") document.documentElement.classList.add("motion");
const still = () => matchMedia("(prefers-reduced-motion:reduce)").matches && !document.documentElement.classList.contains("motion");
const num = n => n.toLocaleString("en-US");
const ltr = s => "\u2066" + s + "\u2069";
const myr = n => ltr("MYR " + num(n));

/* ---------- split-flap cell: a whole word or one character per flap, so Arabic stays joined ---------- */
class Flap {
  constructor(el, pool) {
    this.el = el; this.pool = pool; this.v = ""; this.run = 0;
    el.classList.add("flap"); el.setAttribute("aria-hidden", "true");
    for (const k of ["t","b","ft","fb"]) { const i = document.createElement("i"); i.className = k; el.append(i); this[k] = i; }
  }
  put(v) { this.t.textContent = this.b.textContent = v; this.v = v; }
  async set(v, delay = 0, steps = 2, quick = false) {
    const run = ++this.run;
    for (const k of ["ft","fb"]) { this[k].getAnimations().forEach(a => a.cancel()); this[k].style.visibility = "hidden"; }
    this.b.textContent = this.t.textContent = this.v;
    if (v === this.v) return;
    if (still() || document.hidden) return this.put(v);
    await new Promise(r => setTimeout(r, delay));
    const seq = []; for (let i = 0; i < steps; i++) seq.push(this.pool[Math.floor(Math.random() * this.pool.length)]); seq.push(v);
    for (const n of seq) {
      if (run !== this.run) return;
      const last = n === v, ms = quick ? (last ? 90 : 40) : last ? 150 : 65;
      this.ft.textContent = this.v; this.fb.textContent = n; this.t.textContent = n; this.ft.style.visibility = "visible";
      try {
        await this.ft.animate([{ transform:"rotateX(0)" },{ transform:"rotateX(-90deg)" }], { duration:ms, easing:"ease-in" }).finished;
        this.ft.style.visibility = "hidden"; this.fb.style.visibility = "visible";
        await this.fb.animate([{ transform:"rotateX(90deg)" },{ transform:"rotateX(0)" }], { duration:ms, easing:"ease-out" }).finished;
      } catch { return; }
      if (run !== this.run) return;
      this.fb.style.visibility = "hidden"; this.b.textContent = n; this.v = n;
    }
  }
}

/* ---------- state ---------- */
let lang = "ar", from = C[q.get("from")] ? q.get("from") : (C[store.get("from")] ? store.get("from") : "dz"), page = 0, months = 3, kid = false, intakeSel = "", picked = false;
let FX = { rate: 0.239478, date: "2026-12-23" };
const D$ = () => D[lang], cname = c => C[c][{ ar:0, fr:1, en:2 }[lang]];
const mnames = () => MONTHS[lang === "ar" ? C[from][5] : lang];
const day = s => new Date(s + "T12:00"), daysTo = s => Math.round((day(s) - TODAY) / 864e5);
const longDate = s => { const d = day(s); return `${d.getDate()} ${mnames()[d.getMonth()]} ${d.getFullYear()}`; };
const usd = n => ltr("≈ USD " + num(Math.round(n * FX.rate / 10) * 10));
const open = () => INTAKES.filter(i => daysTo(i[0]) >= 0);
const PER = 4;

/* ---------- board ---------- */
const rows = [];
function buildBoard() {
  for (let r = 0; r < PER; r++) {
    const tr = document.createElement("tr"), row = { tr, dates: [] };
    for (const cls of ["", "ends"]) {
      const td = document.createElement("td"); td.className = cls;
      const wrap = document.createElement("span"); wrap.className = "date"; const dg = document.createElement("span"); dg.className = "digits";
      const mk = c => { const s = document.createElement("span"); s.className = c; return s; };
      const a = mk("d"), b = mk("d"), m = mk("m"), sr = mk("sr"); dg.append(a, b); wrap.append(dg, m); td.append(wrap, sr); tr.append(td);
      const pool = [..."0123456789"]; row.dates.push({ a: new Flap(a, pool), b: new Flap(b, pool), m: new Flap(m, [""]), sr, wrap });
    }
    const td = document.createElement("td"), w = document.createElement("span"), sr = document.createElement("span"); w.className = "w"; sr.className = "sr"; td.append(w, sr); tr.append(td);
    row.w = new Flap(w, [""]); row.wsr = sr; $("rows").append(tr); rows.push(row);
  }
}
function status(start) {
  const n = daysTo(start), v = C[from][3], t = D$();
  if (n >= VISA_LEAD && v !== -1) return [t.all, "go"];
  if (n >= SHORT_LEAD && v === 90) return [t.d90, ""];
  if (n >= SHORT_LEAD && v === 30) return [t.d30, ""];
  return [t.ask, ""];
}
function drawBoard() {
  const list = open(), names = mnames(), t = D$(); if (page * PER >= list.length) page = 0;
  rows.forEach((row, r) => {
    const it = list[page * PER + r]; row.tr.hidden = !it; if (!it) return;
    row.dates.forEach((c, k) => {
      const s = it[k], base = r * 90 + k * 60; c.m.pool = names;
      if (!s) { c.a.set("–", base); c.b.set("–", base); c.m.set(t.tba, base); c.sr.textContent = t.tba; return; }
      const d = String(day(s).getDate()).padStart(2, "0");
      c.a.set(d[0], base); c.b.set(d[1], base + 40, 3); c.m.set(names[day(s).getMonth()], base + 70); c.sr.textContent = longDate(s);
    });
    const [txt, tone] = status(it[0]); row.w.pool = [t.all, t.d90, t.ask]; row.w.el.dataset.tone = tone; row.w.set(txt, r * 90 + 150, 1); row.wsr.textContent = txt;
  });
  const v = C[from][3]; $("route").textContent = !list.length ? t.none : (v === 90 ? t.r90 : v === 30 ? t.r30 : v === -1 ? t.rm : t.r0)(cname(from));
  $("later").textContent = (page + 1) * PER < list.length ? t.later : t.first; $("later").hidden = list.length <= PER;
}

/* ---------- price ---------- */
const priceOf = n => kid ? KID[n - 1] : (OFFER[n] || LIST[n - 1]);
const title = n => !kid && n === 3 ? D$().free3 : !kid && n === 12 ? D$().free12 : D$().mo(n);
const digits = [];
function buildDigits() { for (let i = 0; i < 6; i++) { const s = document.createElement("span"); s.className = "d"; $("digits").append(s); digits.push(new Flap(s, [..."0123456789"])); } }
function buildBars() {
  const n = kid ? 4 : 12, max = kid ? KID[3] : LIST[11]; if (months > n) months = n;
  $("bars").style.setProperty("--n", n);
  $("bars").replaceChildren(...Array.from({ length: n }, (_, i) => {
    const m = i + 1, list = kid ? KID[i] : LIST[i], l = document.createElement("label"); l.className = !kid && OFFER[m] ? "offer" : "";
    const inp = Object.assign(document.createElement("input"), { type: "radio", name: "months", value: m, checked: m === months }); inp.setAttribute("aria-label", D$().mo(m));
    const col = document.createElement("span"); col.className = "col"; col.style.setProperty("--h", (list / max).toFixed(3)); col.style.setProperty("--f", (priceOf(m) / list).toFixed(3)); col.append(document.createElement("b"));
    const em = document.createElement("em"); em.textContent = m; l.append(inp, col, em); return l;
  }));
}
function drawPrice() {
  const t = D$(), n = months, p = priceOf(n), list = kid ? KID[n - 1] : LIST[n - 1], off = list - p;
  $("qt").textContent = title(n);
  const s = num(p).padStart(6, " "); digits.forEach((f, i) => { const c = s[i]; f.el.style.display = c === " " ? "none" : ""; f.pool = c === "," ? [","] : [..."0123456789"]; f.set(c, i * 25, c === "," ? 0 : 1, true); });
  $("bigsr").textContent = title(n) + ": MYR " + num(p);
  const sum = $("sum"); sum.replaceChildren(document.createTextNode(usd(p) + (n > 1 ? `، ${ltr("MYR " + num(Math.round(p / n)))} ${t.per}` : "")));
  if (lang !== "ar") sum.firstChild.data = sum.firstChild.data.replace("،", ",");
  if (off > 0) { const a = document.createElement("s"), b = document.createElement("strong"); a.textContent = `${t.reg} ${myr(list)}`; b.textContent = ` ${t.save} ${myr(off)}`; sum.append(document.createElement("br"), a, b); }
  $("inc").textContent = kid ? (n < 4 ? t.incN : t.incK) : OFFER[n] ? (n <= 3 ? t.incS : t.incL) : n <= 3 ? t.incN : t.incB;
  const b = !kid && BETTER[n], h = $("hint"); h.hidden = !b;
  if (b) { const d = priceOf(b) - p, btn = document.createElement("button"); btn.type = "button"; btn.textContent = t.pick; btn.onclick = () => { pickMonths(b); document.querySelector("#bars input:checked").focus({ preventScroll:true }); };
    h.replaceChildren(document.createTextNode((d < 0 ? t.less(t.mo(b), myr(priceOf(b))) : t.more(t.mo(b), myr(d))) + " "), btn); }
  $("flen").value = String(n); suggest(); drawPass();
}
function pickMonths(n) { months = n; const i = document.querySelector(`#bars input[value="${n}"]`); if (i) i.checked = true; drawPrice(); }

/* ---------- form + pass ---------- */
const opt = (v, txt) => Object.assign(document.createElement("option"), { value: v, textContent: txt });
function fillSelects() {
  for (const id of ["from", "fcountry"]) { $(id).replaceChildren(...Object.keys(C).map(c => opt(c, cname(c)))); $(id).value = from; }
  const list = open(); $("fstart").replaceChildren(...list.map(i => opt(i[0], longDate(i[0]))));
  $("fstart").append(opt("later", D$().after)); suggest();
  $("flen").replaceChildren(...Array.from({ length: kid ? 4 : 12 }, (_, i) => opt(i + 1, title(i + 1)))); $("flen").value = String(months);
}
// Until the visitor chooses, suggest the first intake that leaves enough time (student visa from 4 months).
function suggest() {
  const list = open(), lead = !kid && months >= 4 ? VISA_LEAD : SHORT_LEAD;
  if (!picked || !(intakeSel === "later" || list.some(i => i[0] === intakeSel))) intakeSel = (list.find(i => daysTo(i[0]) >= lead) || ["later"])[0];
  $("fstart").value = intakeSel;
}
function drawPass() {
  $("pfrom").textContent = C[from][4]; $("pname").textContent = $("f").elements.name.value.trim() || "…";
  $("pstart").textContent = intakeSel === "later" ? D$().after : longDate(intakeSel); $("plen").textContent = title(months); $("pprice").textContent = "MYR " + num(priceOf(months));
}
function drawDocs() { $("docn").textContent = D$().docs(document.querySelectorAll(".docs input:checked").length); }
function drawFx() { $("fx").textContent = D$().fx((1 / FX.rate).toFixed(2), ltr(FX.date.split("-").reverse().join("/"))); }

/* ---------- language ---------- */
const TITLE = { ar:"الدراسة في كوالالمبور 2027 | عماد، ممثل أكاديمية شيفيلد", fr:"Étudier l'anglais à Kuala Lumpur 2027 | Imad, représentant Sheffield Academy", en:"Study English in Kuala Lumpur 2027 | Imad, Sheffield Academy representative" };
const ALT = { ar:[...document.querySelectorAll("[data-alt]")].map(e => e.alt),
  fr:["Deux étudiantes en classe à Sheffield Academy, les tours de Kuala Lumpur derrière elles","Une classe d'adultes avec un professeur devant l'écran","Deux étudiantes dans le salon","Une étudiante joue au baby-foot"],
  en:["Two students in class at Sheffield Academy with Kuala Lumpur towers behind them","An adult class with a teacher at the screen","Two students in the lounge","A student playing table football"] };
const AR = {}; document.querySelectorAll("[data-i]").forEach(e => AR[e.dataset.i] ??= e.textContent);
function setLang(l) {
  lang = l; const d = l === "ar" ? AR : T[l], h = document.documentElement; h.lang = l; h.dir = l === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i]").forEach(e => { if (d[e.dataset.i]) e.textContent = d[e.dataset.i]; });
  document.querySelectorAll("[data-alt]").forEach(e => { e.alt = ALT[l][e.dataset.alt]; }); document.title = TITLE[l];
  document.querySelectorAll(".langs button").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === l));
  $("wa").href = `https://wa.me/${WA}?text=${encodeURIComponent(D$().hi)}`; store.set("lang", l);
  fillSelects(); buildBars(); drawBoard(); drawPrice(); drawDocs(); drawFx();
}
function setFrom(c) { from = c; store.set("from", c); fillSelects(); drawBoard(); drawPass(); }

/* ---------- wiring ---------- */
buildBoard(); buildDigits();
document.querySelectorAll(".langs button").forEach(b => b.onclick = () => setLang(b.dataset.l));
$("from").onchange = e => setFrom(e.target.value); $("fcountry").onchange = e => setFrom(e.target.value);
$("later").onclick = () => { page = (page + 1) * PER < open().length ? page + 1 : 0; drawBoard(); };
$("bars").onchange = e => { months = +e.target.value; drawPrice(); };
$("flen").onchange = e => pickMonths(+e.target.value);
$("fstart").onchange = e => { intakeSel = e.target.value; picked = true; drawPass(); };
document.querySelectorAll("[name=who]").forEach(r => r.onchange = () => { kid = r.value === "kid" && r.checked; if (!kid && months > 12) months = 12; fillSelects(); buildBars(); fillSelects(); drawPrice(); });
$("f").elements.name.oninput = drawPass;
document.querySelectorAll(".docs input").forEach(i => i.onchange = drawDocs);
const src = (q.get("src") || q.get("utm_source") || "site").replace(/[^\w-]/g, "").slice(0, 30);
$("f").addEventListener("submit", e => {
  e.preventDefault(); const f = new FormData(e.target), en = n => n + (n === 1 ? " month" : " months");
  const lines = [D$().msg, "", "Name: " + f.get("name"), "Country/City: " + C[from][2] + (f.get("city") ? " / " + f.get("city") : ""), "Student: " + (kid ? "Child" : "Adult"), "Level: " + f.get("level"), "Goal: " + f.get("goal"),
    `Length: ${en(months)} (MYR ${num(priceOf(months))})`, "Intake: " + intakeSel, "Passport 18 months: " + f.get("passport"), f.get("q") ? "Question: " + f.get("q") : "", `Source: ${src} / ${lang}`];
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(lines.filter((x, i) => x || i === 1).join("\n"))}`, "_blank", "noopener");
});
new IntersectionObserver(([e]) => $("wa").classList.toggle("on", !e.isIntersecting && e.boundingClientRect.top < 0)).observe(document.querySelector(".hero"));
const nav = (navigator.language || "").slice(0, 2), pref = q.get("lang") || store.get("lang") || (["fr", "en"].includes(nav) ? nav : "ar");
setLang(["ar", "fr", "en"].includes(pref) ? pref : "ar");
fetch("https://open.er-api.com/v6/latest/MYR").then(r => r.json()).then(j => {
  if (j.result === "success" && j.rates.USD > .1 && j.rates.USD < .5) { FX = { rate: j.rates.USD, date: new Date(j.time_last_update_unix * 1000).toISOString().slice(0, 10) }; drawFx(); drawPrice(); }
}).catch(() => {});
