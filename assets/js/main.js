/* Devshuora Digital Khata landing page */

// Put the address of the app's sign-in page here (for example 'https://khata.devshuora.org/login').
// While it is empty, the "Sign in" links stay hidden.
const SIGN_IN_URL = '';

(function () {
  // Sign in links
  if (SIGN_IN_URL) {
    document.querySelectorAll('[data-signin]').forEach(function (a) { a.href = SIGN_IN_URL; a.hidden = false; });
    document.querySelectorAll('[data-signin-item]').forEach(function (li) { li.hidden = false; });
  }

  // Year in the footer
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Header shadow once the page scrolls
  var header = document.querySelector('.site-header');
  var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 8); };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  
const burger = document.querySelector('.burger');
const menu = document.getElementById('menu');

if (burger && menu) {
  const setMenu = (open) => {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };

  burger.addEventListener('click', () => {
    setMenu(!menu.classList.contains('open'));
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 760) setMenu(false);
  });
}})();




/* =========================================
   DIGITAL KHATA LOADER
========================================= */

(function () {
  const loader = document.getElementById("khataLoader");

  if (!loader) return;

  const startTime = Date.now();
  const minimumDisplayTime = 1600;

  function hideLoader() {
    const elapsed = Date.now() - startTime;
    const remaining = Math.max(0, minimumDisplayTime - elapsed);

    setTimeout(function () {
      loader.classList.add("loader-hidden");

      setTimeout(function () {
        loader.remove();
      }, 550);

    }, remaining);
  }

  if (document.readyState === "complete") {
    hideLoader();
  } else {
    window.addEventListener("load", hideLoader, { once: true });
  }
})();



/* =========================================
   DEVSHUORA DIGITAL KHATA
   MULTI-LANGUAGE TRANSLATION SYSTEM
========================================= */

const translations = {

  /* =====================================
     SINDHI - DEFAULT LANGUAGE
  ===================================== */
  sd: {
    // Navbar
    brand: "ڊجيٽل کاتو",
    features: "خاصيتون",
    how: "ڪيئن ڪم ڪري ٿو",
    faq: "اڪثر پڇيا ويندڙ سوال",
    contact: "رابطو",
    signin: "لاگ ان",
    demo: "مفت ڊيمو حاصل ڪريو",

    // Hero
    hero_brand: "DEVSHUORA ڊجيٽل کاتو",
    hero_tag: "ڪاروبارن لاءِ تيار ڪيل",

    hero_heading_1: "توهان جو ڪاروبار.",
    hero_heading_2: "توهان جا حساب.",
    hero_heading_3: "سڀ ڪجهه هڪ ئي جاءِ تي.",

    hero_description:
      "اوڌر، وڪرو، اسٽاڪ ۽ خرچن جو مڪمل حساب، هڪ آسان ڊجيٽل کاتي ۾.",

    hero_demo: "مفت ڊيمو حاصل ڪريو",
    hero_discover: "خاصيتون ڏسو",

    hero_trial: "14 ڏينهن جو مفت ٽرائل",
    hero_device: "ڪنهن به ڊوائيس تي",
    hero_offline: "آف لائن استعمال",

    hero_browser_title: "ڊجيٽل کاتو",
    hero_ledger: "ڊجيٽل کاتو",
    hero_customer_accounts: "گراهڪن جا حساب",

    hero_stock: "اسٽاڪ جو انتظام",
    hero_products: "شيون ۽ انوينٽري",

    trust_everyone: "سڀني لاءِ آسان",
  trust_languages: "گهڻيون ٻوليون",
  trust_reminders: "آسان ياد ڏيارڻ",
  trust_channels: "WhatsApp ۽ SMS",
  trust_offline: "آف لائن ڪم ڪري ٿو",
  trust_sync: "پاڻمرادو هم وقت سازي",
  trust_control: "مالڪ جو اختيار",
  trust_private: "خانگي رڪارڊ",

  why_eyebrow: "ڊجيٽل کاتو ڇو؟",
  why_heading_1: "توهان جي دڪان لاءِ",
  why_heading_2: "وڌيڪ بهتر طريقو",
  why_heading_3: "ڪاروبار سنڀالڻ جو.",
  why_intro: "توهان جي دڪان لاءِ هڪ آسان نظام.",

  why_traditional: "روايتي طريقو",
  why_paper: "ڪاغذي رجسٽر",
  why_smarter: "وڌيڪ هوشيار طريقو",
  why_digital: "ڊجيٽل کاتو",
  why_choice: "بهترين چونڊ",

  why_old_1_title: "گراهڪن جي بقايا رقم جو صحيح حساب نه هجڻ",
  why_old_1_desc: "صفحا گم ٿي وڃن ٿا، مس مٽجي وڃي ٿي ۽ ڪنهن کي خبر نٿي پوي ته ڪنهن کي ڪيترو ڏيڻ باقي آهي.",
  why_new_1_title: "هر بقايا رقم جو مڪمل حساب",
  why_new_1_desc: "هر گراهڪ جو هلندڙ حساب رکو ۽ تفصيل آسانيءَ سان شيئر ڪريو.",

  why_old_2_title: "گراهڪن کان رقم ملڻ ۾ دير",
  why_old_2_desc: "فون ڪري يا پاڻ وڃي پئسا گهرڻ ۾ وقت لڳي ٿو ۽ ڏکيائي به ٿئي ٿي.",
  why_new_2_title: "هڪ ڪلڪ ۾ ياد ڏيارڻ",
  why_new_2_desc: "WhatsApp يا SMS ذريعي صحيح بقايا رقم موڪليو.",

  why_old_3_title: "روزاني نقد رقم جو اڻپورو حساب",
  why_old_3_desc: "اڪثر دراز ۾ پيل رقم ۽ لکيل حساب پاڻ ۾ نٿا ملن.",
  why_new_3_title: "روزاني نقد رقم جو صاف حساب",
  why_new_3_desc: "ايندڙ ۽ ويندڙ هر رپئي جو حساب، ڏينهن جي آخر ۾ ڪل رقم سان.",

  why_old_4_title: "ڪاروباري نفعي جي خبر نه هجڻ",
  why_old_4_desc: "هر صفحي جو حساب پاڻ ڪرڻ کان سواءِ نفعي جي خبر نٿي پوي.",
  why_new_4_title: "نفعي جي مڪمل ڄاڻ",
  why_new_4_desc: "هر بل ۽ وڪرو ٿيل شيءِ تي پنهنجو نفعو ڏسو.",

  why_old_5_title: "اسٽاڪ اوچتو ختم ٿي وڃڻ",
  why_old_5_desc: "خبر تڏهن پوي ٿي جڏهن گراهڪ شيءِ گهرندو آهي.",
  why_new_5_title: "اسٽاڪ جي تازي صورتحال",
  why_new_5_desc: "هر وڪري سان اسٽاڪ گهٽجي ٿو ۽ گهٽ اسٽاڪ جون اڳواٽ اطلاعون ملن ٿيون.",

  why_old_6_title: "ملازمن جي ڪم جو صحيح رڪارڊ نه هجڻ",
  why_old_6_desc: "ڪو به صفحو تبديل ڪري سگهي ٿو ۽ خبر نٿي پوي ته تبديلي ڪنهن ڪئي.",
  why_new_6_title: "محدود ۽ محفوظ رسائي",
  why_new_6_desc: "هر ملازم لاءِ رسائي مقرر ڪريو ۽ هر تبديلي جو جائزو وٺو.",

  why_footer_label: "ڊجيٽل کاتي جا فائدا",
  why_footer_title: "هڪ صاف ۽ آسان نظام.",
  why_footer_desc: "اوڌر، بل، اسٽاڪ ۽ نقد رقم جو حساب پاڻ ۾ ڳنڍيل رهي ٿو، جيئن هڪ اندراج سان سڀ حساب درست رهن.",
  why_footer_link: "خاصيتون ڏسو",

  "fd.aria": "ڊجيٽل کاتي جون خاصيتون ڏسو",
    "fd.kicker": "وڌيڪ ڄاڻ",
    "fd.heading1": "توهان جي دڪان جا سڀ ڪم.",
    "fd.heading2": "هڪ ئي نظام ۾.",
    "fd.intro": "پهرين وڪري کان وٺي رات جي حساب تائين، پنهنجي دڪان جا روزاني ڪم آسانيءَ سان سنڀاليو.",

    "fd.meta1": "گراهڪن جا کاتا",
    "fd.title1": "هر گراهڪ جو پنهنجو کاتو.",
    "fd.desc1": "هڪ ٽيپ سان ادائيگي داخل ڪريو.",
    "fd.point1a": "هر گراهڪ ۽ سپلائر جو هلندڙ بقايا حساب",
    "fd.point1b": "هڪ ٽيپ سان ادائيگي داخل ڪريو",
    "fd.point1c": "واٽس ايپ تي حساب جي تفصيل موڪليو",
    "fd.caption1": "گراهڪ جو کاتو · هلندڙ بقايا",
    "fd.alt1": "موبائل تي گراهڪ جو کاتو",

    "fd.meta2": "ادائيگي جون ياد ڏيارڻيون",
    "fd.title2": "پنهنجا پئسا جلدي واپس حاصل ڪريو.",
    "fd.desc2": "هڪ ٽيپ، صحيح بقايا رقم.",
    "fd.point2a": "واٽس ايپ يا ايس ايم ايس ذريعي صحيح بقايا موڪليو",
    "fd.point2b": "باقاعدگي سان ادب سان ياد ڏياريو",
    "fd.point2c": "هڪ نظر ۾ ڏسو ته ڪنهن کان ڪيترا پئسا وٺڻا آهن",
    "fd.caption2": "ياد ڏيارڻيون · جلدي وصولي",
    "fd.alt2": "ليپ ٽاپ تي گراهڪن کي ياد ڏيارڻ جو نظام",

    "fd.meta3": "وڪري جو ڪائونٽر",
    "fd.title3": "سيڪنڊن ۾ بل ٺاهيو.",
    "fd.desc3": "شيون چونڊيو يا بارڪوڊ اسڪين ڪريو.",
    "fd.point3a": "شيون چونڊيو يا بارڪوڊ اسڪين ڪريو",
    "fd.point3b": "وزن يا تعداد موجب وڪرو ڪريو",
    "fd.point3c": "روڪ، اوڌر يا گڏيل ادائيگي",
    "fd.caption3": "وڪري جو ڪائونٽر · تيز بلنگ",
    "fd.alt3": "ليپ ٽاپ تي وڪري جو ڪائونٽر",

    "fd.meta4": "رسيدون ۽ اسٽاڪ",
    "fd.title4": "بل پرنٽ ڪريو، اسٽاڪ پاڻ اپڊيٽ ٿيندو.",
    "fd.desc4": "A4 يا ٿرمل رسيدون پرنٽ ڪريو.",
    "fd.point4a": "A4 ۽ ٿرمل رسيدون، PDF يا واٽس ايپ",
    "fd.point4b": "وڪري سان اسٽاڪ پاڻ گهٽ ٿيندو",
    "fd.point4c": "اسٽاڪ ختم ٿيڻ کان اڳ اطلاع حاصل ڪريو",
    "fd.caption4": "بلنگ ۽ اسٽاڪ · گڏيل رڪارڊ",
    "fd.alt4": "بل ۽ اسٽاڪ جي انتظام جون اسڪرينون",

    "fd.meta5": "خريداري",
    "fd.new": "نئون",
    "fd.title5": "خريداري سان اسٽاڪ ۽ کاتو ٻئي اپڊيٽ ٿيندا.",
    "fd.desc5": "بل صرف هڪ ڀيرو داخل ڪريو.",
    "fd.point5a": "سپلائر جو بل هڪ ڀيرو داخل ڪريو",
    "fd.point5b": "اسٽاڪ ۽ سپلائر جو بقايا گڏ اپڊيٽ ٿيندا",
    "fd.point5c": "وقت سان خريداري جون قيمتون ڏسو",
    "fd.caption5": "خريداري · سپلائر جو انتظام",
    "fd.alt5": "خريداري جي انتظام جون اسڪرينون",

    "fd.meta6": "منافعو ۽ رپورٽون",
    "fd.title6": "هر شيءِ جو اصل منافعو ڏسو.",
    "fd.desc6": "هر شيءِ جو منافعو ۽ مارجن.",
    "fd.point6a": "هر شيءِ جو منافعو ۽ مارجن",
    "fd.point6b": "روزاني، ماهوار ۽ سالياني رپورٽون",
    "fd.point6c": "اصل منافعي ۾ خرچ به شامل ٿيندا",
    "fd.caption6": "رپورٽون · ڪاروباري ڪارڪردگي",
    "fd.alt6": "منافعي ۽ رپورٽن جون اسڪرينون",

    "fd.meta7": "ٻولي ۽ آسان استعمال",
    "fd.title7": "پنهنجي ٻوليءَ ۾، انٽرنيٽ کان سواءِ به.",
    "fd.desc7": "چار ٻوليون. آف لائن بلنگ بعد ۾ سنڪ ٿيندي.",
    "fd.point7a": "انگريزي، اردو، سنڌي ۽ رومن اردو",
    "fd.point7b": "انٽرنيٽ کان سواءِ به بلنگ جاري رکو",
    "fd.point7c": "آن لائن ٿيندي ئي ڊيٽا سنڪ ٿي ويندي",
    "fd.caption7": "چار ٻوليون · آسان استعمال",
    "fd.alt7": "مختلف ٻولين ۾ ڊيش بورڊ",

    "fd.extraKicker": "وڌيڪ ڪنٽرول، گهٽ پريشاني",
    "fd.extraHeading": "دڪان جي مالڪ جي اطمينان لاءِ ٺاهيل.",

    "fd.cashLabel": "روزاني نقد رقم جو حساب",
    "fd.cashTitle": "هر رات ڪيش جو حساب درست رکو.",
    "fd.cashDesc": "روزاني نقد آمدني، خرچ ۽ هٿ ۾ موجود رقم.",
    "fd.cashA": "روزانو شروعاتي ۽ آخري ڪيش",
    "fd.cashB": "نقد آمدني ۽ خرچ هڪ ئي هنڌ",
    "fd.cashC": "ساڳئي رات حساب ۾ فرق معلوم ڪريو",

    "fd.staffLabel": "عملو ۽ اجازتون",
    "fd.staffTitle": "عملو وڪرو ڪري، منافعو صرف توهان ڏسو.",
    "fd.staffDesc": "عملو وڪرو ڪري؛ منافعو صرف توهان لاءِ.",
    "fd.staffA": "عملو بل ٺاهي ۽ گراهڪ شامل ڪري سگهي ٿو",
    "fd.staffB": "خريداري جون قيمتون ۽ منافعو لڪل رهن",
    "fd.staffC": "هر تبديلي سرگرمين جي لاگ ۾ محفوظ ٿئي",

    "how.kicker": "شروعات ڪريو",
"how.headingStart": "صرف",
"how.headingSteps": "3 قدمن ۾ شروع ڪريو۔",
"how.intro": "نه انسٽاليشن جي ضرورت، نه ڪنهن ڪورس جي. گهڻا دڪان ساڳئي ڏينهن بلنگ شروع ڪري سگهن ٿا.",
"how.step1Label": "سڀ کان پهرين رابطو ڪريو",
"how.step1Title": "اسان کي ڪال يا واٽس ايپ ڪريو.",
"how.step1Description": "پنهنجو اڪائونٽ ۽ 14 ڏينهن جو مفت ٽرائل حاصل ڪريو.",
"how.step1Note": "توهان جو اڪائونٽ تيار آهي",
"how.step2Label": "پنهنجو ڪاروبار سيٽ ڪريو",
"how.step2Title": "پنهنجا گراهڪ، سپلائر ۽ اسٽاڪ شامل ڪريو.",
"how.step2Description": "بقايا رقم ۽ شيون شامل ڪريو.",
"how.step2Note": "توهان جي ڪاروبار جو رڪارڊ منظم",
"how.step3Label": "هاڻي توهان تيار آهيو",
"how.step3Title": "بل ٺاهڻ شروع ڪريو.",
"how.step3Description": "بل، ياد ڏيارڻ، ڪيش، اسٽاڪ ۽ منافعو.",
"how.step3Note": "توهان جو دڪان، توهان جي ڪنٽرول ۾",
"how.demoButton": "مفت ڊيمو بُڪ ڪريو",
"how.trialNote": "14 ڏينهن جي مفت ٽرائل سان شروع ڪريو",
"how.showcaseLabel": "توهان جو ڪاروبار، آسان انداز ۾",
"how.showcaseTag": "ڊجيٽل کاتو",
"how.showcaseTitle": "ايندڙ وڪري لاءِ تيار آهيو؟",
"how.showcaseDescription": "ڪجهه منٽن ۾ پنهنجو پهريون بل ٺاهيو.",


/* =========================================
   ALL FEATURES — SINDHI
   Add inside translations.sd
========================================= */

features_eyebrow: "هر شيءِ هڪ ئي جاءِ تي",
features_heading_1: "هڪ ايپ.",
features_heading_2: "توهان جي ڪاروبار جون سڀ سهولتون.",
features_description: "پهرين اوڌر جي داخلا کان وٺي آخري نفعي جي رپورٽ تائين، هر اوزار هڪ ئي رڪارڊ سان ڳنڍيل آهي.",
features_point_1: "16 ڳنڍيل سهولتون",
features_point_2: "هڪ آسان نظام",
features_point_3: "روزاني دڪانن لاءِ تيار",

feature_count: "سهولتون",
feature_new: "نئون",

fc1_label: "توهان جو روزانو ڪم",
fc1_title: "روزاني ڪاروباري ڪم سنڀاليو",
fc1_desc: "گراهڪ، وڪرو ۽ بلنگ.",

f01_title: "اوڌر کاتو",
f01_desc: "هر گراهڪ ۽ سپلائر لاءِ الڳ کاتو.",
f01_tag: "گراهڪن جا حساب",

f02_title: "WhatsApp ۽ SMS ياد ڏيارڻ",
f02_desc: "هڪ ڪلڪ ۾ بقايا رقم جي ياد ڏيارڻ.",
f02_tag: "گراهڪن سان رابطو",

f03_title: "سيلز ڪائونٽر ۽ بل",
f03_desc: "بارڪوڊ ۽ وزن سان تيز بل ٺاهيو.",
f03_tag: "وڪري جو انتظام",

f04_title: "رسيدون ۽ پرنٽنگ",
f04_desc: "A4 ۽ ٿرمل رسيدون، PDF ۽ WhatsApp.",
f04_tag: "بل ۽ رسيدون",

fc2_label: "توهان جي ڪاروبار جا انگ اکر",
fc2_title: "پئسن ۽ اسٽاڪ تي نظر رکو",
fc2_desc: "پئسا ۽ اسٽاڪ.",

f05_title: "خريداريون",
f05_desc: "سپلائر جا بل اسٽاڪ کي اپڊيٽ ڪن ٿا.",
f05_tag: "سپلائر جو انتظام",

f06_title: "اسٽاڪ جو انتظام",
f06_desc: "شيون، بارڪوڊ ۽ گهٽ اسٽاڪ جون اطلاعون.",
f06_tag: "سامان جو انتظام",

f07_title: "ڪيش بڪ",
f07_desc: "روزاني ايندڙ ۽ ويندڙ نقد رقم.",
f07_tag: "روزاني نقد حساب",

f08_title: "خرچ",
f08_desc: "ڪرايو، بجلي ۽ روزاني خرچ.",
f08_tag: "خرچن جو حساب",

f09_title: "نفعو ۽ رپورٽون",
f09_desc: "نفعو، نقصان ۽ رپورٽون.",
f09_tag: "ڪاروباري ڄاڻ",

fc3_label: "توهان جي ٽيم ۽ رڪارڊ",
fc3_title: "اعتماد سان ماڻهن جو انتظام ڪريو",
fc3_desc: "ٽيم ۽ رڪارڊ.",

f10_title: "اسٽاف بڪ",
f10_desc: "حاضري، پگهار ۽ ايڊوانس.",
f10_tag: "ملازمن جو انتظام",

f11_title: "ٽيم لاگ اِن",
f11_desc: "ذميوارين مطابق الڳ لاگ اِن.",
f11_tag: "رسائي جو انتظام",

f12_title: "ايپ لاڪ ۽ سيڪيورٽي",
f12_desc: "PIN، فنگرپرنٽ ۽ سرگرمين جو رڪارڊ.",
f12_tag: "اڪائونٽ جي حفاظت",

f13_title: "ري سائيڪل بِن",
f13_desc: "ڊليٽ ٿيل رڪارڊ واپس آڻيو.",
f13_tag: "رڪارڊ جي بحالي",

fc4_label: "لچڪدار سهولتون",
fc4_title: "توهان جي ڪاروبار جي طريقي مطابق",
fc4_desc: "ڊوائيس، دڪان ۽ ٻوليون.",

f14_title: "آف لائن ڪم",
f14_desc: "انٽرنيٽ کان سواءِ ڪم ڪريو، پوءِ ڊيٽا هم وقت ڪريو.",
f14_tag: "آف لائن سهولت",

f15_title: "گهڻا ڪاروبار",
f15_desc: "هڪ لاگ اِن سان 3 دڪانن تائين.",
f15_tag: "گهڻن ڪاروبارن جو انتظام",

f16_title: "چار ٻوليون",
f16_desc: "انگريزي، اردو، سنڌي ۽ رومن اردو.",
f16_tag: "توهان جي پسند جي ٻولي",

features_closing_label: "هڪ ڳنڍيل نظام",
features_closing_title: "هڪ داخلا، سڀ حساب اپڊيٽ.",
features_closing_desc: "وڪرو ڪريو ۽ بل، گراهڪ جو بيلنس، اسٽاڪ ۽ ڪيش بڪ پاڻمرادو اپڊيٽ ٿيندا.",
features_closing_link: "ڏسو ڪيئن ڪم ڪري ٿو",

    "who.kicker": "روزمره ڪاروبارن لاءِ تيار ڪيل",
    "who.title1": "هڪ حل.",
    "who.title2": "مختلف قسمن جا دڪان.",
    "who.description": "ڊجيٽل کاتو هر ان ڪاروبار لاءِ مناسب آهي جيڪو ادھار ڏئي، اسٽاڪ رکي يا روزانو حساب ڪري.",

    "who.grocery.category": "پرچون ۽ روزمره جون شيون",
    "who.grocery.title": "ڪريانه ۽ جنرل اسٽور",
    "who.grocery.description": "باقاعده گراهڪن جو ادھار سنڀاليو ۽ تيزيءَ سان وڪامندڙ شين جو اسٽاڪ برقرار رکو.",

    "who.fish.category": "تازو کاڌو ۽ سامونڊي شيون",
    "who.fish.title": "مڇي جا دڪان",
    "who.fish.description": "اڄوڪي اگهه مطابق وزن سان بل ٺاهيو ۽ روزاني ڪيش جو حساب صاف رکو.",

    "who.pharmacy.category": "صحت جون شيون",
    "who.pharmacy.title": "ميڊيڪل اسٽور",
    "who.pharmacy.description": "بارڪوڊ اسڪين ڪريو، اسٽاڪ تي نظر رکو ۽ شيون ختم ٿيڻ کان اڳ اطلاع حاصل ڪريو.",

    "who.hardware.category": "اوزار ۽ تعميراتي سامان",
    "who.hardware.title": "هارڊويئر اسٽور",
    "who.hardware.description": "مختلف ماپون ۽ سپلائر سنڀاليو ۽ هر خريداري جي قيمت ڏسو.",

    "who.bakery.category": "کاڌو ۽ بيڪري",
    "who.bakery.title": "بيڪريون",
    "who.bakery.description": "روزاني ڪيش، خرچ ۽ عملي جو حساب هڪ ئي سادي نظام ۾ رکو.",

    "who.mobile.category": "ٽيڪنالاجي جون شيون",
    "who.mobile.title": "موبائل جا دڪان",
    "who.mobile.description": "جلدي بل ٺاهيو، بارڪوڊ اسڪين ڪريو ۽ هر ادائيگي جو رڪارڊ رکو.",

    "who.wholesale.category": "وڏي پيماني تي ورڇ",
    "who.wholesale.title": "هول سيلر",
    "who.wholesale.description": "وڏن گراهڪن جا بيلنس سنڀاليو، ياد ڏيارڻ وارا پيغام موڪليو ۽ رپورٽون ڏسو.",

    "who.branches.category": "وڌندڙ ڪاروبار",
    "who.branches.title": "گهڻين شاخن وارا دڪان",
    "who.branches.description": "هڪ ئي لاگ اِن سان 3 دڪانن تائين هلائيو ۽ پنهنجي ٽيم کي الڳ رسائي ڏيو.",

    "who.tag.udhaar": "ادھار",
    "who.tag.stock": "اسٽاڪ",
    "who.tag.sales": "وڪري",
    "who.tag.weight": "وزن",
    "who.tag.rates": "اگهه",
    "who.tag.cashbook": "ڪيش بڪ",
    "who.tag.barcodes": "بارڪوڊ",
    "who.tag.inventory": "انوينٽري",
    "who.tag.alerts": "اطلاع",
    "who.tag.units": "يونٽ",
    "who.tag.suppliers": "سپلائر",
    "who.tag.purchases": "خريداري",
    "who.tag.expenses": "خرچ",
    "who.tag.staff": "اسٽاف",
    "who.tag.billing": "بلنگ",
    "who.tag.payments": "ادائيگيون",
    "who.tag.khata": "کاتو",
    "who.tag.reminders": "ياد ڏيارڻ",
    "who.tag.reports": "رپورٽون",
    "who.tag.multibusiness": "گهڻا ڪاروبار",
    "who.tag.teamaccess": "ٽيم جي رسائي",

    "who.bottom.title": "توهان جو دڪان هن فهرست ۾ ناهي؟",
    "who.bottom.description": "اسان کي پيغام موڪليو. جيڪڏهن توهان وڪرو ڪريو ٿا، اسٽاڪ رکو ٿا يا ادھار ڏيو ٿا ته ڊجيٽل کاتو توهان جي مدد ڪري سگهي ٿو.",
    "who.bottom.button": "اسان جي ٽيم سان رابطو ڪريو",

    "security.kicker": "توهان جو ڪاروبار، توهان جو اختيار",
    "security.title": "توهان جو حساب توهان جو ئي رهندو.",
    "security.description": "توهان جا رڪارڊ توهان جا آهن. توهان فيصلو ڪريو ٿا ته ڪير انهن کي ڏسي سگهي ٿو ۽ ڪهڙيون تبديليون ڪري سگهي ٿو.",
    "security.dataLabel": "01 / ڊيٽا جو تحفظ",
    "security.dataTitle": "توهان جي رازداري جو خاص خيال.",
    "security.feature1Title": "هر دڪان جو الڳ ڊيٽا",
    "security.feature1Desc": "هر دڪان جو ڊيٽا الڳ رکيو ويندو آهي.",
    "security.feature2Title": "ايپ لاڪ ۽ ڊوائيس جو ڪنٽرول",
    "security.feature2Desc": "PIN، فنگر پرنٽ يا چهري سان لاڪ کوليو.",
    "security.feature3Title": "سرگرمين جو رڪارڊ",
    "security.feature3Desc": "هر تبديلي جو رڪارڊ رکيو ويندو آهي.",
    "security.feature4Title": "ري سائيڪل بِن ۽ بحالي",
    "security.feature4Desc": "ڊليٽ ٿيل رڪارڊ واپس بحال ڪريو.",
    "security.feature5Title": "انٽرنيٽ کان سواءِ به ڪم جاري",
    "security.feature5Desc": "آن لائن ٿيڻ تي ڊيٽا پاڻمرادو سنڪ ٿي ويندو.",
    "security.ownerLabel": "مالڪ جو اختيار:",
    "security.ownerNote": "توهان فيصلو ڪريو ٿا ته اهم ڪاروباري معلومات تائين ڪنهن کي رسائي هجي.",
    "security.teamLabel": "02 / ٽيم جا اختيار",
    "security.teamTitle": "ڪير ڇا ڏسي سگهي ٿو؟",
    "security.teamDesc": "هر ماڻهو کي صرف ايتري رسائي ڏيو جيتري کيس ضرورت آهي.",
    "security.tableHeading": "رسائي ۽ اختيار",
    "security.owner": "مالڪ",
    "security.manager": "مينيجر",
    "security.staff": "اسٽاف",
    "security.permission1": "سيلز ڪائونٽر، بل ۽ ادائيگيون",
    "security.permission2": "گراهڪ ۽ سپلائرز (کاتو)",
    "security.permission3": "اسٽاڪ، وڪري جي قيمت ۽ مقدار",
    "security.permission4": "اڄ جا خرچ شامل ڪرڻ",
    "security.permission5": "بل ۽ انٽريز تبديل يا ڊليٽ ڪرڻ",
    "security.permission6": "خريداري، خريداري جون قيمتون ۽ ڪيش بُڪ",
    "security.permission7": "منافعو ۽ نقصان، سڀ رپورٽون",
    "security.permission8": "اسٽاف جي پگهار، سيٽنگون ۽ ٽيم",
    "security.yes": "ها",
    "security.no": "نه",
    "security.available": "رسائي موجود",
    "security.restricted": "رسائي محدود",

        "faq.kicker": "مدد ۽ رهنمائي",
    "faq.title1": "ڪو سوال آهي؟",
    "faq.title2": "اسان وٽ جواب آهن.",
    "faq.description": "سيٽ اپ، قيمتن، ٻولين ۽ اسٽاف جي رسائي بابت تڪڙا جواب.",
    "faq.topline": "اڪثر پڇيا ويندڙ سوال",
    "faq.count": "10 سوال",

    "faq.q1": "ڇا مون کي ايپ ڊائون لوڊ ڪرڻي پوندي؟",
    "faq.a1": "نه. Digital Khata توهان جي برائوزر ۾ ڪنهن به موبائل، ٽيبليٽ يا ڪمپيوٽر تي کلي ٿي.",

    "faq.q2": "ڇا هي انٽرنيٽ کان سواءِ ڪم ڪري ٿي؟",
    "faq.a2": "ها. انٽرنيٽ کان سواءِ به بلنگ جاري رکو، ۽ آن لائن ٿيڻ تي توهان جو ڊيٽا سنڪ ٿي ويندو.",

    "faq.q3": "ڇا مان ان کي اردو يا سنڌي ۾ استعمال ڪري سگهان ٿو؟",
    "faq.a3": "ها: انگريزي، اردو، سنڌي ۽ رومن اردو ۾ استعمال ڪري سگهو ٿا.",

    "faq.q4": "ڇا مان پراڻي رجسٽر وارو اوڌر شامل ڪري سگهان ٿو؟",
    "faq.a4": "ها. گراهڪ شامل ڪرڻ وقت سندس پراڻو بقايا بيلنس داخل ڪريو، ۽ کاتو اتان شروع ٿي ويندو.",

    "faq.q5": "ڇا منهنجو اسٽاف منهنجو منافعو ڏسڻ کان سواءِ ايپ استعمال ڪري سگهي ٿو؟",
    "faq.a5": "ها. خريداري جون قيمتون، منافعو ۽ رپورٽون صرف مالڪ ڏسي سگهي ٿو.",

    "faq.q6": "ڇا ان مان بل پرنٽ ڪري سگهجن ٿا؟",
    "faq.a6": "ها. A4 يا ٿرمل رسيدون پرنٽ ڪريو، يا PDF بل WhatsApp تي شيئر ڪريو.",

    "faq.q7": "ڇا Digital Khata ادائيگيون وصول ڪري ٿي يا منهنجا پئسا پاڻ وٽ رکي ٿي؟",
    "faq.a7": "نه. هي صرف ادائيگين جو رڪارڊ رکي ٿي. توهان جا پئسا اسان وٽان نه گذرن ٿا.",

    "faq.q8": "منهنجا هڪ کان وڌيڪ دڪان آهن. ڇا مون کي ٻه اڪائونٽ گهرجن؟",
    "faq.a8": "نه. هڪ لاگ اِن سان 3 دڪانن تائين سنڀالي سگهو ٿا.",

    "faq.q9": "مفت ٽرائل ختم ٿيڻ کان پوءِ ڇا ٿيندو؟",
    "faq.a9": "پنهنجو پلان چونڊيو ۽ ڪم جاري رکو. توهان جو سمورو ڊيٽا توهان وٽ ئي رهندو.",

    "faq.q10": "مان شروعات ڪيئن ڪري سگهان ٿو؟",
    "faq.a10": "اسان کي ڪال يا WhatsApp ڪريو:",
    "faq.or": "يا",
    "faq.email": "يا اي ميل ڪريو",


       "contact.eyebrow": "اچو، توهان جي دڪان جي شروعات ڪريون",
    "contact.title1": "ڇا توهان پراڻو",
    "contact.title2": "ڪاغذي رجسٽر ڇڏڻ لاءِ تيار آهيو؟",
    "contact.description": "Digital Khata جو مفت ڊيمو حاصل ڪريو.",
    "contact.demoButton": "مفت ڊيمو بُڪ ڪريو",
    "contact.callButton": "اسان جي ٽيم کي ڪال ڪريو",
    "contact.assurance1": "ذاتي رهنمائي",
    "contact.assurance2": "آسان سيٽ اپ",
    "contact.assurance3": "مفت ڊيمو",
    "contact.infoLabel": "رابطو ڪريو",
    "contact.infoTitle": "اسان صرف هڪ پيغام جي فاصلي تي آهيون.",
    "contact.infoDescription": "جيڪو طريقو آسان لڳي، اهو چونڊيو. اسان جي ٽيم مان ڪو توهان کي جواب ڏيندو.",
    "contact.phoneLabel": "فون / واٽس ايپ",
    "contact.emailLabel": "اي ميل",
    "contact.websiteLabel": "سرڪاري ويب سائيٽ",
    "contact.availability": "WhatsApp، فون ۽ اي ميل تي موجود آهيون",
    "contact.bottomTagline": "گهٽ ڪاغذي ڪم. وڌيڪ اختيار. بهتر ڪاروبار.",


        "footer.homeLabel": "Digital Khata جو هوم پيج",
    "footer.logoAlt": "Devshuora جو لوگو",

    "footer.description": "اوڌر، وڪري، اسٽاڪ ۽ حساب ڪتاب، سڀ هڪ ئي هنڌ.",
    "footer.descriptionStrong": "پاڪستان جي ڪاروبارن لاءِ تيار ڪيل.",
    "footer.highlight1": "استعمال ۾ آسان",
    "footer.highlight2": "مقامي دڪانن لاءِ تيار ڪيل",
    "footer.exploreCompany": "Devshuora Solutions بابت ڄاڻو",

    "footer.exploreLabel": "ڳوليو",
    "footer.productTitle": "Digital Khata",
    "footer.features": "خاصيتون",
    "footer.how": "ڪيئن ڪم ڪري ٿي",
    "footer.why": "Digital Khata ڇو؟",
    "footer.faq": "اڪثر پڇيا ويندڙ سوال",
    "footer.signin": "پنهنجي اڪائونٽ ۾ لاگ اِن ڪريو",

    "footer.helpLabel": "اسان مدد لاءِ موجود آهيون",
    "footer.contactTitle": "رابطو ڪريو",
    "footer.contactIntro": "شروعات کان اڳ ڪو سوال آهي؟ اسان خوشيءَ سان مدد ڪنداسين.",
    "footer.phone1Label": "ڪال يا WhatsApp",
    "footer.phone2Label": "اسان جي ٽيم سان رابطو",
    "footer.emailLabel": "اسان کي اي ميل ڪريو",

    "footer.ctaLabel": "توهان جو ڪاروبار، وڌيڪ منظم",
    "footer.ctaTitle1": "ڇا توهان پنهنجي دڪان کي",
    "footer.ctaTitle2": "وڌيڪ سمارٽ طريقي سان هلائڻ چاهيو ٿا؟",
    "footer.ctaDescription": "مفت ڊيمو بُڪ ڪريو ۽ ڏسو ته توهان جو دڪان Digital Khata سان ڪيئن هلي ٿو.",
    "footer.ctaButton": "Digital Khata ڏسو",

    "footer.rights": "سڀ حق محفوظ آهن.",
    "footer.powered": "Devshuora Digital Khata پاران هلندڙ",
    "footer.backTop": "مٿي وڃو"

  },

  /* =====================================
     URDU
  ===================================== */
  ur: {
    // Navbar
    brand: "ڈیجیٹل کھاتہ",
    features: "خصوصیات",
    how: "یہ کیسے کام کرتا ہے",
    faq: "اکثر پوچھے گئے سوالات",
    contact: "رابطہ",
    signin: "لاگ اِن",
    demo: "مفت ڈیمو حاصل کریں",

    // Hero
    hero_brand: "DEVSHUORA ڈیجیٹل کھاتہ",
    hero_tag: "کاروبار کے لیے بنایا گیا",

    hero_heading_1: "آپ کا کاروبار۔",
    hero_heading_2: "آپ کے حسابات۔",
    hero_heading_3: "سب کچھ ایک ہی جگہ پر۔",

    hero_description:
      "ادھار، فروخت، اسٹاک اور اخراجات کا مکمل حساب، ایک آسان ڈیجیٹل کھاتے میں۔",

    hero_demo: "مفت ڈیمو حاصل کریں",
    hero_discover: "خصوصیات دیکھیں",

    hero_trial: "14 دن کا مفت ٹرائل",
    hero_device: "ہر ڈیوائس پر",
    hero_offline: "آف لائن استعمال",

    hero_browser_title: "ڈیجیٹل کھاتہ",
    hero_ledger: "ڈیجیٹل کھاتہ",
    hero_customer_accounts: "گاہکوں کے حسابات",

    hero_stock: "اسٹاک کا انتظام",
    hero_products: "مصنوعات اور انوینٹری",

    trust_everyone: "سب کے لیے آسان",
  trust_languages: "متعدد زبانیں",
  trust_reminders: "آسان یاد دہانیاں",
  trust_channels: "WhatsApp اور SMS",
  trust_offline: "آف لائن کام کرتا ہے",
  trust_sync: "خودکار ہم آہنگی",
  trust_control: "مالک کا اختیار",
  trust_private: "نجی ریکارڈ",

  why_eyebrow: "ڈیجیٹل کھاتہ کیوں؟",
  why_heading_1: "آپ کی دکان کے لیے",
  why_heading_2: "ایک بہتر طریقہ",
  why_heading_3: "کاروبار سنبھالنے کا۔",
  why_intro: "آپ کی دکان کے لیے ایک آسان نظام۔",

  why_traditional: "روایتی طریقہ",
  why_paper: "کاغذی رجسٹر",
  why_smarter: "زیادہ بہتر طریقہ",
  why_digital: "ڈیجیٹل کھاتہ",
  why_choice: "بہترین انتخاب",

  why_old_1_title: "گاہکوں کے بقایا جات کا غیر واضح حساب",
  why_old_1_desc: "صفحات گم ہو جاتے ہیں، سیاہی مٹ جاتی ہے اور کسی کو معلوم نہیں ہوتا کہ کس نے کتنی رقم دینی ہے۔",
  why_new_1_title: "ہر بقایا رقم کا مکمل حساب",
  why_new_1_desc: "ہر گاہک کا مسلسل حساب رکھیں اور تفصیلات آسانی سے شیئر کریں۔",

  why_old_2_title: "گاہکوں کی ادائیگیوں میں تاخیر",
  why_old_2_desc: "فون کر کے یا خود جا کر پیسے مانگنے میں وقت لگتا ہے اور مشکل بھی ہوتی ہے۔",
  why_new_2_title: "ایک کلک میں یاد دہانی",
  why_new_2_desc: "WhatsApp یا SMS کے ذریعے درست بقایا رقم بھیجیں۔",

  why_old_3_title: "روزانہ نقد رقم کا الجھا ہوا حساب",
  why_old_3_desc: "اکثر دراز میں موجود رقم اور لکھا ہوا حساب آپس میں نہیں ملتا۔",
  why_new_3_title: "روزانہ نقد رقم کا واضح حساب",
  why_new_3_desc: "آنے اور جانے والے ہر روپے کا حساب، دن کے اختتام پر مکمل مجموعے کے ساتھ۔",

  why_old_4_title: "کاروباری منافع کا غیر واضح اندازہ",
  why_old_4_desc: "ہر صفحے کا حساب خود جمع کیے بغیر منافع معلوم نہیں ہوتا۔",
  why_new_4_title: "منافع کی مکمل معلومات",
  why_new_4_desc: "ہر بل اور فروخت ہونے والی ہر چیز پر اپنا منافع دیکھیں۔",

  why_old_5_title: "اسٹاک کا اچانک ختم ہو جانا",
  why_old_5_desc: "آپ کو تب پتا چلتا ہے جب گاہک کوئی چیز مانگتا ہے۔",
  why_new_5_title: "اسٹاک کی تازہ صورتحال",
  why_new_5_desc: "ہر فروخت کے ساتھ اسٹاک کم ہوتا ہے اور کم اسٹاک کی اطلاع پہلے مل جاتی ہے۔",

  why_old_6_title: "ملازمین کے کام کا محدود ریکارڈ",
  why_old_6_desc: "کوئی بھی صفحہ تبدیل کر سکتا ہے اور معلوم نہیں ہوتا کہ تبدیلی کس نے کی۔",
  why_new_6_title: "محدود اور محفوظ رسائی",
  why_new_6_desc: "ہر ملازم کی رسائی مقرر کریں اور ہر تبدیلی کا جائزہ لیں۔",

  why_footer_label: "ڈیجیٹل کھاتے کے فوائد",
  why_footer_title: "ایک واضح اور آسان نظام۔",
  why_footer_desc: "ادھار، بل، اسٹاک اور نقد رقم کے حساب آپس میں جڑے رہتے ہیں، تاکہ ایک اندراج سے تمام حساب درست رہیں۔",
  why_footer_link: "خصوصیات دیکھیں",


/* =========================================
   ALL FEATURES — URDU
   Add inside translations.ur
========================================= */

features_eyebrow: "ہر چیز ایک ہی جگہ پر",
features_heading_1: "ایک ایپ۔",
features_heading_2: "آپ کے کاروبار کی ہر سہولت۔",
features_description: "پہلی ادھار انٹری سے لے کر آخری منافع کی رپورٹ تک، ہر ٹول ایک ہی ریکارڈ سے منسلک ہے۔",
features_point_1: "16 منسلک سہولیات",
features_point_2: "ایک آسان نظام",
features_point_3: "روزمرہ دکانوں کے لیے تیار",

feature_count: "خصوصیات",
feature_new: "نیا",

fc1_label: "آپ کے روزمرہ کے کام",
fc1_title: "روزمرہ کاروباری کام سنبھالیں",
fc1_desc: "گاہک، فروخت اور بلنگ۔",

f01_title: "ادھار کھاتہ",
f01_desc: "ہر گاہک اور سپلائر کے لیے الگ کھاتہ۔",
f01_tag: "گاہکوں کے حسابات",

f02_title: "WhatsApp اور SMS یاد دہانیاں",
f02_desc: "ایک کلک میں بقایا رقم کی یاد دہانی۔",
f02_tag: "گاہکوں سے رابطہ",

f03_title: "سیلز کاؤنٹر اور بل",
f03_desc: "بارکوڈ اور وزن کے ساتھ تیز بل بنائیں۔",
f03_tag: "فروخت کا انتظام",

f04_title: "رسیدیں اور پرنٹنگ",
f04_desc: "A4 اور تھرمل رسیدیں، PDF اور WhatsApp۔",
f04_tag: "بلنگ اور رسیدیں",

fc2_label: "آپ کے کاروبار کے اعداد و شمار",
fc2_title: "رقم اور اسٹاک پر نظر رکھیں",
fc2_desc: "رقم اور اسٹاک۔",

f05_title: "خریداری",
f05_desc: "سپلائر کے بل اسٹاک کو اپ ڈیٹ کرتے ہیں۔",
f05_tag: "سپلائر مینجمنٹ",

f06_title: "اسٹاک مینجمنٹ",
f06_desc: "مصنوعات، بارکوڈ اور کم اسٹاک کی اطلاعات۔",
f06_tag: "انوینٹری کنٹرول",

f07_title: "کیش بک",
f07_desc: "روزانہ آنے اور جانے والی نقد رقم۔",
f07_tag: "روزانہ نقد حساب",

f08_title: "اخراجات",
f08_desc: "کرایہ، بجلی اور روزمرہ کے اخراجات۔",
f08_tag: "اخراجات کا حساب",

f09_title: "منافع اور رپورٹس",
f09_desc: "منافع، نقصان اور رپورٹس۔",
f09_tag: "کاروباری معلومات",

fc3_label: "آپ کی ٹیم اور ریکارڈ",
fc3_title: "اعتماد کے ساتھ لوگوں کا انتظام کریں",
fc3_desc: "ٹیم اور ریکارڈ۔",

f10_title: "اسٹاف بک",
f10_desc: "حاضری، تنخواہ اور ایڈوانس۔",
f10_tag: "ملازمین کا انتظام",

f11_title: "ٹیم لاگ اِن",
f11_desc: "ذمہ داریوں کے مطابق الگ لاگ اِن۔",
f11_tag: "رسائی کا انتظام",

f12_title: "ایپ لاک اور سیکیورٹی",
f12_desc: "PIN، فنگر پرنٹ اور سرگرمیوں کا ریکارڈ۔",
f12_tag: "اکاؤنٹ کی حفاظت",

f13_title: "ری سائیکل بن",
f13_desc: "حذف شدہ ریکارڈ واپس حاصل کریں۔",
f13_tag: "ریکارڈ کی بحالی",

fc4_label: "لچکدار سہولیات",
fc4_title: "آپ کے کاروبار کے طریقے کے مطابق",
fc4_desc: "ڈیوائسز، دکانیں اور زبانیں۔",

f14_title: "آف لائن کام",
f14_desc: "انٹرنیٹ کے بغیر کام کریں، بعد میں ڈیٹا سنک کریں۔",
f14_tag: "آف لائن سہولت",

f15_title: "متعدد کاروبار",
f15_desc: "ایک لاگ اِن سے 3 دکانوں تک۔",
f15_tag: "متعدد کاروبار کا انتظام",

f16_title: "چار زبانیں",
f16_desc: "انگریزی، اردو، سندھی اور رومن اردو۔",
f16_tag: "آپ کی پسندیدہ زبان",

features_closing_label: "ایک مربوط نظام",
features_closing_title: "ایک انٹری، تمام حساب اپ ڈیٹ۔",
features_closing_desc: "فروخت کریں اور بل، گاہک کا بیلنس، اسٹاک اور کیش بک سب خود بخود اپ ڈیٹ ہو جائیں گے۔",
features_closing_link: "دیکھیں یہ کیسے کام کرتا ہے",

"fd.aria": "ڈیجیٹل کھاتہ کی خصوصیات دیکھیں",
    "fd.kicker": "مزید تفصیل",
    "fd.heading1": "آپ کی دکان کے تمام کام۔",
    "fd.heading2": "ایک ہی مربوط نظام میں۔",
    "fd.intro": "پہلی فروخت سے لے کر رات کے حساب تک، اپنی دکان کے روزمرہ کام کو آسان بنائیں۔",

    "fd.meta1": "کسٹمر اکاؤنٹس",
    "fd.title1": "ہر کسٹمر کا اپنا کھاتہ۔",
    "fd.desc1": "صرف ایک ٹیپ سے ادائیگی درج کریں۔",
    "fd.point1a": "ہر کسٹمر اور سپلائر کا مکمل بقایا حساب",
    "fd.point1b": "صرف ایک ٹیپ سے ادائیگی درج کریں",
    "fd.point1c": "واٹس ایپ پر حساب کی تفصیل بھیجیں",
    "fd.caption1": "کسٹمر کھاتہ · موجودہ بقایا",
    "fd.alt1": "موبائل پر کسٹمر کا کھاتہ",

    "fd.meta2": "ادائیگی کی یاد دہانیاں",
    "fd.title2": "اپنی رقم جلد واپس حاصل کریں۔",
    "fd.desc2": "ایک ٹیپ، بالکل درست بقایا۔",
    "fd.point2a": "واٹس ایپ یا ایس ایم ایس سے درست بقایا بھیجیں",
    "fd.point2b": "باقاعدگی سے شائستہ یاد دہانیاں بھیجیں",
    "fd.point2c": "ایک نظر میں دیکھیں کس سے کتنی رقم لینی ہے",
    "fd.caption2": "یاد دہانیاں · جلد وصولی",
    "fd.alt2": "لیپ ٹاپ پر کسٹمر یاد دہانیوں کا نظام",

    "fd.meta3": "سیلز کاؤنٹر",
    "fd.title3": "چند سیکنڈ میں بل بنائیں۔",
    "fd.desc3": "آئٹمز منتخب کریں یا بارکوڈ اسکین کریں۔",
    "fd.point3a": "آئٹمز منتخب کریں یا بارکوڈ اسکین کریں",
    "fd.point3b": "وزن یا تعداد کے حساب سے فروخت کریں",
    "fd.point3c": "نقد، ادھار یا دونوں طریقوں سے ادائیگی",
    "fd.caption3": "سیلز کاؤنٹر · تیز بلنگ",
    "fd.alt3": "لیپ ٹاپ پر سیلز کاؤنٹر",

    "fd.meta4": "رسیدیں اور اسٹاک",
    "fd.title4": "بل پرنٹ کریں، اسٹاک خود اپڈیٹ ہوگا۔",
    "fd.desc4": "A4 یا تھرمل رسیدیں پرنٹ کریں۔",
    "fd.point4a": "A4 اور تھرمل رسیدیں، PDF یا واٹس ایپ",
    "fd.point4b": "فروخت کے ساتھ اسٹاک خود کم ہوگا",
    "fd.point4c": "اسٹاک ختم ہونے سے پہلے اطلاع حاصل کریں",
    "fd.caption4": "بلنگ اور اسٹاک · مربوط ریکارڈ",
    "fd.alt4": "بل اور اسٹاک مینجمنٹ کی اسکرینیں",

    "fd.meta5": "خریداری",
    "fd.new": "نیا",
    "fd.title5": "خریداری سے اسٹاک اور کھاتہ دونوں اپڈیٹ ہوں۔",
    "fd.desc5": "بل صرف ایک بار درج کریں۔",
    "fd.point5a": "سپلائر کا بل ایک بار درج کریں",
    "fd.point5b": "اسٹاک اور سپلائر کا بقایا ایک ساتھ اپڈیٹ ہوں",
    "fd.point5c": "وقت کے ساتھ خریداری کی قیمتیں دیکھیں",
    "fd.caption5": "خریداری · سپلائر مینجمنٹ",
    "fd.alt5": "خریداری کے انتظام کی اسکرینیں",

    "fd.meta6": "منافع اور رپورٹس",
    "fd.title6": "ہر آئٹم کا اصل منافع دیکھیں۔",
    "fd.desc6": "ہر آئٹم کا منافع اور مارجن۔",
    "fd.point6a": "ہر آئٹم کا منافع اور مارجن",
    "fd.point6b": "روزانہ، ماہانہ اور سالانہ رپورٹس",
    "fd.point6c": "اصل منافع میں اخراجات بھی شامل ہوں",
    "fd.caption6": "رپورٹس · کاروباری کارکردگی",
    "fd.alt6": "منافع اور رپورٹس کی اسکرینیں",

    "fd.meta7": "زبان اور آسان رسائی",
    "fd.title7": "اپنی زبان میں، انٹرنیٹ کے بغیر بھی۔",
    "fd.desc7": "چار زبانیں۔ آف لائن بلنگ بعد میں سنک ہو جاتی ہے۔",
    "fd.point7a": "انگریزی، اردو، سندھی اور رومن اردو",
    "fd.point7b": "انٹرنیٹ کے بغیر بھی بلنگ جاری رکھیں",
    "fd.point7c": "آن لائن ہوتے ہی ڈیٹا سنک ہو جائے گا",
    "fd.caption7": "چار زبانیں · آسان استعمال",
    "fd.alt7": "مختلف زبانوں میں ڈیش بورڈ",

    "fd.extraKicker": "زیادہ کنٹرول، کم پریشانی",
    "fd.extraHeading": "دکان کے مالک کے اطمینان کے لیے بنایا گیا۔",

    "fd.cashLabel": "روزانہ نقد رقم کا حساب",
    "fd.cashTitle": "ہر رات کیش کا حساب درست رکھیں۔",
    "fd.cashDesc": "روزانہ کی نقد آمدنی، اخراجات اور موجودہ رقم۔",
    "fd.cashA": "روزانہ ابتدائی اور اختتامی کیش",
    "fd.cashB": "نقد آمدنی اور اخراجات ایک جگہ",
    "fd.cashC": "اسی رات حساب میں فرق معلوم کریں",

    "fd.staffLabel": "عملہ اور اجازتیں",
    "fd.staffTitle": "عملہ فروخت کرے، منافع صرف آپ دیکھیں۔",
    "fd.staffDesc": "عملہ فروخت کرے؛ منافع صرف آپ کے لیے۔",
    "fd.staffA": "عملہ بل بنا سکتا ہے اور کسٹمر شامل کر سکتا ہے",
    "fd.staffB": "خریداری کی قیمتیں اور منافع خفیہ رہیں",
    "fd.staffC": "ہر تبدیلی ایکٹیویٹی لاگ میں محفوظ ہو",

    "how.kicker": "شروعات کریں",
"how.headingStart": "صرف",
"how.headingSteps": "3 مراحل میں شروع کریں۔",
"how.intro": "نہ انسٹالیشن کی ضرورت، نہ کسی کورس کی۔ زیادہ تر دکانیں اسی دن بلنگ شروع کر سکتی ہیں۔",
"how.step1Label": "سب سے پہلے ہم سے رابطہ کریں",
"how.step1Title": "ہمیں کال یا واٹس ایپ کریں۔",
"how.step1Description": "اپنا اکاؤنٹ اور 14 دن کا مفت ٹرائل حاصل کریں۔",
"how.step1Note": "آپ کا اکاؤنٹ تیار ہے",
"how.step2Label": "اپنا کاروبار سیٹ کریں",
"how.step2Title": "اپنے گاہک، سپلائرز اور اسٹاک شامل کریں۔",
"how.step2Description": "بقایا رقوم اور مصنوعات درج کریں۔",
"how.step2Note": "آپ کے کاروبار کا ریکارڈ منظم",
"how.step3Label": "اب آپ تیار ہیں",
"how.step3Title": "بل بنانا شروع کریں۔",
"how.step3Description": "بل، یاد دہانیاں، نقد رقم، اسٹاک اور منافع۔",
"how.step3Note": "آپ کی دکان، آپ کے کنٹرول میں",
"how.demoButton": "مفت ڈیمو بک کریں",
"how.trialNote": "14 دن کے مفت ٹرائل کے ساتھ شروع کریں",
"how.showcaseLabel": "آپ کا کاروبار، آسان انداز میں",
"how.showcaseTag": "ڈیجیٹل کھاتہ",
"how.showcaseTitle": "اگلی فروخت کے لیے تیار ہیں؟",
"how.showcaseDescription": "چند منٹ میں اپنا پہلا بل بنائیں۔",

   "who.kicker": "روزمرہ کاروبار کے لیے بنایا گیا",
    "who.title1": "ایک حل۔",
    "who.title2": "مختلف قسم کی دکانیں۔",
    "who.description": "ڈیجیٹل کھاتہ ہر ایسے کاروبار کے لیے موزوں ہے جو ادھار دیتا ہے، اسٹاک رکھتا ہے یا روزانہ حساب کرتا ہے۔",

    "who.grocery.category": "پرچون اور روزمرہ کی اشیاء",
    "who.grocery.title": "کریانہ اور جنرل اسٹور",
    "who.grocery.description": "باقاعدہ گاہکوں کا ادھار سنبھالیں اور تیزی سے فروخت ہونے والی اشیاء کا اسٹاک برقرار رکھیں۔",

    "who.fish.category": "تازہ خوراک اور سمندری اشیاء",
    "who.fish.title": "مچھلی کی دکانیں",
    "who.fish.description": "آج کے ریٹ کے مطابق وزن پر بل بنائیں اور روزانہ کیش کا حساب صاف رکھیں۔",

    "who.pharmacy.category": "صحت کی اشیاء",
    "who.pharmacy.title": "میڈیکل اسٹور",
    "who.pharmacy.description": "بارکوڈ اسکین کریں، اسٹاک پر نظر رکھیں اور اشیاء ختم ہونے سے پہلے اطلاع حاصل کریں۔",

    "who.hardware.category": "اوزار اور تعمیراتی سامان",
    "who.hardware.title": "ہارڈویئر اسٹور",
    "who.hardware.description": "مختلف پیمائشیں اور سپلائرز سنبھالیں اور ہر خریداری کی قیمت دیکھیں۔",

    "who.bakery.category": "خوراک اور بیکری",
    "who.bakery.title": "بیکریاں",
    "who.bakery.description": "روزانہ کیش، اخراجات اور عملے کا حساب ایک ہی آسان نظام میں رکھیں۔",

    "who.mobile.category": "ٹیکنالوجی کی اشیاء",
    "who.mobile.title": "موبائل شاپس",
    "who.mobile.description": "فوری بل بنائیں، بارکوڈ اسکین کریں اور ہر ادائیگی کا ریکارڈ رکھیں۔",

    "who.wholesale.category": "بڑی مقدار میں تقسیم",
    "who.wholesale.title": "ہول سیلرز",
    "who.wholesale.description": "بڑے گاہکوں کے بیلنس سنبھالیں، یاد دہانی کے پیغامات بھیجیں اور رپورٹس دیکھیں۔",

    "who.branches.category": "ترقی کرتے کاروبار",
    "who.branches.title": "متعدد برانچز والی دکانیں",
    "who.branches.description": "ایک ہی لاگ اِن سے 3 دکانوں تک چلائیں اور اپنی ٹیم کو الگ رسائی دیں۔",

    "who.tag.udhaar": "ادھار",
    "who.tag.stock": "اسٹاک",
    "who.tag.sales": "فروخت",
    "who.tag.weight": "وزن",
    "who.tag.rates": "ریٹس",
    "who.tag.cashbook": "کیش بک",
    "who.tag.barcodes": "بارکوڈ",
    "who.tag.inventory": "انوینٹری",
    "who.tag.alerts": "الرٹس",
    "who.tag.units": "یونٹس",
    "who.tag.suppliers": "سپلائرز",
    "who.tag.purchases": "خریداری",
    "who.tag.expenses": "اخراجات",
    "who.tag.staff": "عملہ",
    "who.tag.billing": "بلنگ",
    "who.tag.payments": "ادائیگیاں",
    "who.tag.khata": "کھاتہ",
    "who.tag.reminders": "یاد دہانیاں",
    "who.tag.reports": "رپورٹس",
    "who.tag.multibusiness": "متعدد کاروبار",
    "who.tag.teamaccess": "ٹیم کی رسائی",

    "who.bottom.title": "آپ کی دکان اس فہرست میں نہیں؟",
    "who.bottom.description": "ہمیں پیغام بھیجیں۔ اگر آپ فروخت کرتے ہیں، اسٹاک رکھتے ہیں یا ادھار دیتے ہیں تو ڈیجیٹل کھاتہ آپ کی مدد کر سکتا ہے۔",
    "who.bottom.button": "ہماری ٹیم سے رابطہ کریں",

    "security.kicker": "آپ کا کاروبار، آپ کا اختیار",
    "security.title": "آپ کا حساب آپ ہی کا رہے گا۔",
    "security.description": "آپ کا ریکارڈ آپ کی ملکیت ہے۔ آپ طے کرتے ہیں کہ کون اسے دیکھ سکتا ہے اور اس میں کیا تبدیلی کر سکتا ہے۔",
    "security.dataLabel": "01 / ڈیٹا کا تحفظ",
    "security.dataTitle": "آپ کی رازداری کو مدِنظر رکھ کر بنایا گیا۔",
    "security.feature1Title": "ہر دکان کا الگ ڈیٹا",
    "security.feature1Desc": "ہر دکان کا ڈیٹا الگ رکھا جاتا ہے۔",
    "security.feature2Title": "ایپ لاک اور ڈیوائس کنٹرول",
    "security.feature2Desc": "PIN، فنگر پرنٹ یا چہرے سے اَن لاک کریں۔",
    "security.feature3Title": "سرگرمیوں کا ریکارڈ",
    "security.feature3Desc": "ہر تبدیلی کا ریکارڈ محفوظ ہوتا ہے۔",
    "security.feature4Title": "ری سائیکل بِن اور بحالی",
    "security.feature4Desc": "ڈیلیٹ کیے گئے ریکارڈ واپس بحال کریں۔",
    "security.feature5Title": "انٹرنیٹ کے بغیر بھی کام جاری",
    "security.feature5Desc": "آن لائن ہوتے ہی ڈیٹا سنک ہو جاتا ہے۔",
    "security.ownerLabel": "مالک کا اختیار:",
    "security.ownerNote": "آپ طے کرتے ہیں کہ اہم کاروباری معلومات تک کس کی رسائی ہو۔",
    "security.teamLabel": "02 / ٹیم کی اجازتیں",
    "security.teamTitle": "کون کیا دیکھ سکتا ہے؟",
    "security.teamDesc": "ہر شخص کو صرف اتنی رسائی دیں جتنی اسے ضرورت ہے۔",
    "security.tableHeading": "رسائی اور اجازتیں",
    "security.owner": "مالک",
    "security.manager": "مینیجر",
    "security.staff": "اسٹاف",
    "security.permission1": "سیلز کاؤنٹر، بل اور ادائیگیاں",
    "security.permission2": "گاہک اور سپلائرز (کھاتہ)",
    "security.permission3": "اسٹاک، فروخت کی قیمت اور مقدار",
    "security.permission4": "آج کے اخراجات شامل کرنا",
    "security.permission5": "بل اور اندراجات میں ترمیم یا حذف کرنا",
    "security.permission6": "خریداری، خریداری کی قیمتیں اور کیش بُک",
    "security.permission7": "منافع اور نقصان، تمام رپورٹس",
    "security.permission8": "اسٹاف کی تنخواہ، سیٹنگز اور ٹیم",
    "security.yes": "ہاں",
    "security.no": "نہیں",
    "security.available": "رسائی دستیاب",
    "security.restricted": "محدود رسائی",

    "faq.kicker": "مدد اور رہنمائی",
    "faq.title1": "کوئی سوال ہے؟",
    "faq.title2": "ہمارے پاس جواب ہیں۔",
    "faq.description": "سیٹ اپ، قیمتوں، زبانوں اور اسٹاف کی رسائی کے بارے میں فوری جوابات۔",
    "faq.topline": "اکثر پوچھے جانے والے سوالات",
    "faq.count": "10 سوالات",

    "faq.q1": "کیا مجھے ایپ ڈاؤن لوڈ کرنی ہوگی؟",
    "faq.a1": "نہیں۔ Digital Khata آپ کے براؤزر میں کسی بھی موبائل، ٹیبلٹ یا کمپیوٹر پر کھلتی ہے۔",

    "faq.q2": "کیا یہ انٹرنیٹ کے بغیر کام کرتی ہے؟",
    "faq.a2": "جی ہاں۔ انٹرنیٹ کے بغیر بھی بلنگ جاری رکھیں، اور آن لائن ہوتے ہی آپ کا ڈیٹا سنک ہو جائے گا۔",

    "faq.q3": "کیا میں اسے اردو یا سندھی میں استعمال کر سکتا ہوں؟",
    "faq.a3": "جی ہاں: انگریزی، اردو، سندھی اور رومن اردو میں استعمال کر سکتے ہیں۔",

    "faq.q4": "کیا میں پرانے رجسٹر کا ادھار شامل کر سکتا ہوں؟",
    "faq.a4": "جی ہاں۔ گاہک شامل کرتے وقت اس کا پرانا بقایا بیلنس درج کریں، اور کھاتہ وہیں سے شروع ہو جائے گا۔",

    "faq.q5": "کیا میرا اسٹاف میرا منافع دیکھے بغیر ایپ استعمال کر سکتا ہے؟",
    "faq.a5": "جی ہاں۔ خریداری کی قیمتیں، منافع اور رپورٹس صرف مالک دیکھ سکتا ہے۔",

    "faq.q6": "کیا اس سے بل پرنٹ کیے جا سکتے ہیں؟",
    "faq.a6": "جی ہاں۔ A4 یا تھرمل رسیدیں پرنٹ کریں، یا PDF بل WhatsApp پر شیئر کریں۔",

    "faq.q7": "کیا Digital Khata ادائیگیاں وصول کرتی ہے یا میرے پیسے اپنے پاس رکھتی ہے؟",
    "faq.a7": "نہیں۔ یہ صرف ادائیگیوں کا ریکارڈ رکھتی ہے۔ آپ کے پیسے ہمارے پاس سے نہیں گزرتے۔",

    "faq.q8": "میری ایک سے زیادہ دکانیں ہیں۔ کیا مجھے دو اکاؤنٹس درکار ہیں؟",
    "faq.a8": "نہیں۔ ایک لاگ اِن سے 3 دکانوں تک کا انتظام کر سکتے ہیں۔",

    "faq.q9": "مفت ٹرائل ختم ہونے کے بعد کیا ہوگا؟",
    "faq.a9": "اپنا پلان منتخب کریں اور کام جاری رکھیں۔ آپ کا تمام ڈیٹا آپ کے پاس ہی رہے گا۔",

    "faq.q10": "میں شروعات کیسے کر سکتا ہوں؟",
    "faq.a10": "ہمیں کال یا WhatsApp کریں:",
    "faq.or": "یا",
    "faq.email": "یا ای میل کریں",

    "contact.eyebrow": "آئیے، آپ کی دکان کا آغاز کرتے ہیں",
    "contact.title1": "کیا آپ پرانا",
    "contact.title2": "کاغذی رجسٹر چھوڑنے کے لیے تیار ہیں؟",
    "contact.description": "Digital Khata کا مفت ڈیمو حاصل کریں۔",
    "contact.demoButton": "مفت ڈیمو بُک کریں",
    "contact.callButton": "ہماری ٹیم کو کال کریں",
    "contact.assurance1": "ذاتی رہنمائی",
    "contact.assurance2": "آسان سیٹ اپ",
    "contact.assurance3": "مفت ڈیمو",
    "contact.infoLabel": "رابطہ کریں",
    "contact.infoTitle": "ہم صرف ایک پیغام کی دوری پر ہیں۔",
    "contact.infoDescription": "جو طریقہ آسان لگے، وہ منتخب کریں۔ ہماری ٹیم کا کوئی فرد آپ کو جواب دے گا۔",
    "contact.phoneLabel": "فون / واٹس ایپ",
    "contact.emailLabel": "ای میل",
    "contact.websiteLabel": "سرکاری ویب سائٹ",
    "contact.availability": "WhatsApp، فون اور ای میل پر دستیاب ہیں",
    "contact.bottomTagline": "کم کاغذی کام۔ زیادہ اختیار۔ بہتر کاروبار۔",

     "footer.homeLabel": "Digital Khata کا ہوم پیج",
    "footer.logoAlt": "Devshuora کا لوگو",

    "footer.description": "ادھار، فروخت، اسٹاک اور حساب کتاب، سب ایک جگہ۔",
    "footer.descriptionStrong": "پاکستانی کاروباروں کے لیے بنایا گیا۔",
    "footer.highlight1": "استعمال میں آسان",
    "footer.highlight2": "مقامی دکانوں کے لیے تیار",
    "footer.exploreCompany": "Devshuora Solutions کے بارے میں جانیں",

    "footer.exploreLabel": "مزید دیکھیں",
    "footer.productTitle": "Digital Khata",
    "footer.features": "خصوصیات",
    "footer.how": "یہ کیسے کام کرتی ہے",
    "footer.why": "Digital Khata کیوں؟",
    "footer.faq": "اکثر پوچھے جانے والے سوالات",
    "footer.signin": "اپنے اکاؤنٹ میں سائن اِن کریں",

    "footer.helpLabel": "ہم مدد کے لیے موجود ہیں",
    "footer.contactTitle": "رابطہ کریں",
    "footer.contactIntro": "شروع کرنے سے پہلے کوئی سوال ہے؟ ہمیں مدد کرکے خوشی ہوگی۔",
    "footer.phone1Label": "کال یا WhatsApp",
    "footer.phone2Label": "ہماری ٹیم سے رابطہ کریں",
    "footer.emailLabel": "ہمیں ای میل کریں",

    "footer.ctaLabel": "آپ کا کاروبار، زیادہ منظم",
    "footer.ctaTitle1": "کیا آپ اپنی دکان کو",
    "footer.ctaTitle2": "زیادہ بہتر طریقے سے چلانا چاہتے ہیں؟",
    "footer.ctaDescription": "مفت ڈیمو بُک کریں اور دیکھیں کہ آپ کی دکان Digital Khata کے ساتھ کیسے چلتی ہے۔",
    "footer.ctaButton": "Digital Khata دیکھیں",

    "footer.rights": "تمام حقوق محفوظ ہیں۔",
    "footer.powered": "Devshuora Digital Khata کی جانب سے",
    "footer.backTop": "اوپر جائیں",

  },

  /* =====================================
     ENGLISH
  ===================================== */
  en: {
    // Navbar
    brand: "Digital Khata",
    features: "Features",
    how: "How it works",
    faq: "FAQ",
    contact: "Contact",
    signin: "Sign in",
    demo: "Book a free demo",

    // Hero
    hero_brand: "DEVSHUORA DIGITAL KHATA",
    hero_tag: "Made for businesses",

    hero_heading_1: "Your business.",
    hero_heading_2: "Your accounts.",
    hero_heading_3: "All in one place.",

    hero_description:
      "Udhaar, sales, stock and expenses in one simple khata.",

    hero_demo: "Book your free demo",
    hero_discover: "Discover features",

    hero_trial: "14-day free trial",
    hero_device: "Any device",
    hero_offline: "Offline access",

    hero_browser_title: "Digital Khata",
    hero_ledger: "Digital Khata",
    hero_customer_accounts: "Customer accounts",

    hero_stock: "Stock management",
    hero_products: "Products & inventory",

    trust_everyone: "Made for Everyone",
  trust_languages: "Multiple languages",
  trust_reminders: "Easy Reminders",
  trust_channels: "WhatsApp & SMS",
  trust_offline: "Works Offline",
  trust_sync: "Automatic sync",
  trust_control: "Owner Control",
  trust_private: "Private records",

  why_eyebrow: "WHY DIGITAL KHATA",
  why_heading_1: "Your shop deserves",
  why_heading_2: "a smarter way",
  why_heading_3: "to manage business.",
  why_intro: "One simple system for your shop.",

  why_traditional: "THE TRADITIONAL WAY",
  why_paper: "Paper Register",
  why_smarter: "THE SMARTER WAY",
  why_digital: "Digital Khata",
  why_choice: "SMART CHOICE",

  why_old_1_title: "Unclear customer balances",
  why_old_1_desc: "Pages get lost, ink fades, and nobody is sure who owes what.",
  why_new_1_title: "Every balance accounted for",
  why_new_1_desc: "A running balance for every customer, with a statement you can share.",

  why_old_2_title: "Delayed customer payments",
  why_old_2_desc: "Chasing people by phone or in person takes time and feels awkward.",
  why_new_2_title: "Reminders in one tap",
  why_new_2_desc: "Send the exact balance by WhatsApp or SMS.",

  why_old_3_title: "Confusing daily cash records",
  why_old_3_desc: "Cash in the drawer rarely matches what was written down.",
  why_new_3_title: "Clear daily cash",
  why_new_3_desc: "Every rupee in and out, totalled for you at day end.",

  why_old_4_title: "Uncertain business profit",
  why_old_4_desc: "Profit is a guess until someone adds up every page by hand.",
  why_new_4_title: "Profit visibility",
  why_new_4_desc: "See profit on every bill and every item you sell.",

  why_old_5_title: "Unexpected stock shortages",
  why_old_5_desc: "You find out an item is finished when a customer asks for it.",
  why_new_5_title: "Live stock",
  why_new_5_desc: "Stock drops with each sale, and low-stock alerts warn you early.",

  why_old_6_title: "Limited staff accountability",
  why_old_6_desc: "Anyone can change a page, and nothing shows who did it.",
  why_new_6_title: "Controlled access",
  why_new_6_desc: "Set what each person can see, and review every change.",

  why_footer_label: "THE DIGITAL KHATA ADVANTAGE",
  why_footer_title: "One clear system.",
  why_footer_desc: "Udhaar, bills, stock and cash stay connected, so one entry keeps everything right.",
  why_footer_link: "Explore features",



/* =========================================
   ALL FEATURES — ENGLISH
   Add inside translations.en
========================================= */

features_eyebrow: "EVERYTHING IN ONE PLACE",
features_heading_1: "One app.",
features_heading_2: "Every part of your business.",
features_description: "From the first udhaar entry to the final profit report, every tool shares the same records.",
features_point_1: "16 connected tools",
features_point_2: "One simple system",
features_point_3: "Built for everyday shops",

feature_count: "FEATURES",
feature_new: "NEW",

fc1_label: "YOUR DAILY WORK",
fc1_title: "Run your daily operations",
fc1_desc: "Customers, sales, billing.",

f01_title: "Udhaar Khata",
f01_desc: "A khata for every customer and supplier.",
f01_tag: "CUSTOMER ACCOUNTS",

f02_title: "WhatsApp & SMS Reminders",
f02_desc: "Balance reminders in one tap.",
f02_tag: "CUSTOMER FOLLOW-UPS",

f03_title: "Sales Counter & Bills",
f03_desc: "Fast bills with barcodes and weights.",
f03_tag: "SALES MANAGEMENT",

f04_title: "Receipts & Printing",
f04_desc: "A4 and thermal receipts, PDF, WhatsApp.",
f04_tag: "BILLING & RECEIPTS",

fc2_label: "YOUR BUSINESS NUMBERS",
fc2_title: "Stay in control of money & stock",
fc2_desc: "Money and stock.",

f05_title: "Purchases",
f05_desc: "Supplier bills update stock.",
f05_tag: "SUPPLIER MANAGEMENT",

f06_title: "Stock Management",
f06_desc: "Products, barcodes, low-stock alerts.",
f06_tag: "INVENTORY CONTROL",

f07_title: "Cash Book",
f07_desc: "Daily cash in and out.",
f07_tag: "DAILY CASH TRACKING",

f08_title: "Expenses",
f08_desc: "Rent, power and daily costs.",
f08_tag: "EXPENSE TRACKING",

f09_title: "Profit & Reports",
f09_desc: "Profit, loss and reports.",
f09_tag: "BUSINESS INSIGHTS",

fc3_label: "YOUR TEAM & RECORDS",
fc3_title: "Manage people with confidence",
fc3_desc: "Team and records.",

f10_title: "Staff Book",
f10_desc: "Attendance, salary, advances.",
f10_tag: "STAFF MANAGEMENT",

f11_title: "Team Logins",
f11_desc: "Role-based logins.",
f11_tag: "ROLE MANAGEMENT",

f12_title: "App Lock & Security",
f12_desc: "PIN, fingerprint, activity logs.",
f12_tag: "ACCOUNT SECURITY",

f13_title: "Recycle Bin",
f13_desc: "Restore deleted records.",
f13_tag: "RECORD RECOVERY",

fc4_label: "FLEXIBLE BY DESIGN",
fc4_title: "Fits the way your business works",
fc4_desc: "Devices, shops, languages.",

f14_title: "Works Offline",
f14_desc: "Works offline, syncs later.",
f14_tag: "OFFLINE ACCESS",

f15_title: "Multiple Businesses",
f15_desc: "Up to 3 shops, one login.",
f15_tag: "MULTI-BUSINESS",

f16_title: "Four Languages",
f16_desc: "English, Urdu, Sindhi, Roman Urdu.",
f16_tag: "YOUR PREFERRED LANGUAGE",

features_closing_label: "ONE CONNECTED SYSTEM",
features_closing_title: "One entry updates everything.",
features_closing_desc: "Make a sale and the bill, customer balance, stock and cash book all update together.",
features_closing_link: "See how it works",

"fd.aria": "Explore Digital Khata features",
    "fd.kicker": "A closer look",
    "fd.heading1": "Everything your shop does.",
    "fd.heading2": "One connected system.",
    "fd.intro": "See how a day in your shop runs, from the first sale to the cash count at night.",

    "fd.meta1": "Customer accounts",
    "fd.title1": "Every customer has a khata.",
    "fd.desc1": "Record payments in one tap.",
    "fd.point1a": "A running balance for every customer and supplier",
    "fd.point1b": "Record a payment in one tap",
    "fd.point1c": "Share a statement on WhatsApp",
    "fd.caption1": "Customer khata · Running balance",
    "fd.alt1": "Phone showing a customer khata",

    "fd.meta2": "Payment reminders",
    "fd.title2": "Get your money back faster.",
    "fd.desc2": "One tap, exact balance.",
    "fd.point2a": "Send the exact balance by WhatsApp or SMS",
    "fd.point2b": "Polite, consistent follow-ups",
    "fd.point2c": "See who owes the most at a glance",
    "fd.caption2": "Reminders · Faster collections",
    "fd.alt2": "Laptop showing customer reminders",

    "fd.meta3": "Sales counter",
    "fd.title3": "Bills in seconds.",
    "fd.desc3": "Tap items or scan barcodes.",
    "fd.point3a": "Tap items or scan barcodes",
    "fd.point3b": "Sell by weight or quantity",
    "fd.point3c": "Cash, udhaar or mixed payment",
    "fd.caption3": "Sales counter · Quick billing",
    "fd.alt3": "Laptop showing the sales counter",

    "fd.meta4": "Receipts & stock",
    "fd.title4": "Print the bill. Stock updates itself.",
    "fd.desc4": "Print A4 or thermal receipts.",
    "fd.point4a": "A4 and thermal receipts, PDF or WhatsApp",
    "fd.point4b": "Stock drops as items sell",
    "fd.point4c": "Low-stock alerts before you run out",
    "fd.caption4": "Billing & inventory · Connected records",
    "fd.alt4": "Bills and stock management screens",

    "fd.meta5": "Purchases",
    "fd.new": "NEW",
    "fd.title5": "Purchases update stock and khata.",
    "fd.desc5": "Enter the bill once.",
    "fd.point5a": "Enter the supplier bill once",
    "fd.point5b": "Stock and supplier balance update together",
    "fd.point5c": "Track purchase prices over time",
    "fd.caption5": "Purchases · Supplier management",
    "fd.alt5": "Purchase management screens",

    "fd.meta6": "Profit & reports",
    "fd.title6": "See your real profit, item by item.",
    "fd.desc6": "Profit and margin per item.",
    "fd.point6a": "Profit and margin for every item",
    "fd.point6b": "Daily, monthly and yearly reports",
    "fd.point6c": "Expenses counted in your real profit",
    "fd.caption6": "Reports · Business performance",
    "fd.alt6": "Profit and reports screens",

    "fd.meta7": "Language & accessibility",
    "fd.title7": "Your language, even offline.",
    "fd.desc7": "Four languages. Offline billing syncs later.",
    "fd.point7a": "English, Urdu, Sindhi and Roman Urdu",
    "fd.point7b": "Keep billing with no internet",
    "fd.point7c": "Data syncs when you are back online",
    "fd.caption7": "Four languages · Flexible access",
    "fd.alt7": "Dashboard in multiple languages",

    "fd.extraKicker": "More control, less confusion",
    "fd.extraHeading": "Built for the owner’s peace of mind.",

    "fd.cashLabel": "Daily cash management",
    "fd.cashTitle": "The cash drawer matches, every night.",
    "fd.cashDesc": "Daily cash in, out and in hand.",
    "fd.cashA": "Opening and closing cash every day",
    "fd.cashB": "Cash in and out in one place",
    "fd.cashC": "Spot a mismatch the same night",

    "fd.staffLabel": "Staff & permissions",
    "fd.staffTitle": "Your staff sell. Your profit stays with you.",
    "fd.staffDesc": "Staff sell; only you see profit.",
    "fd.staffA": "Staff can bill and add customers",
    "fd.staffB": "Purchase prices and profit stay hidden",
    "fd.staffC": "Every change is recorded in the activity log",

    "how.kicker": "Getting started",
"how.headingStart": "Start in",
"how.headingSteps": "3 steps.",
"how.intro": "No installation and no training course. Most shops are billing on the same day.",
"how.step1Label": "First, let's connect",
"how.step1Title": "Call or WhatsApp us.",
"how.step1Description": "Get your account and 14-day free trial.",
"how.step1Note": "Your account, ready to go",
"how.step2Label": "Set up your business",
"how.step2Title": "Add your customers, suppliers and stock.",
"how.step2Description": "Add balances and products.",
"how.step2Note": "Your business records organized",
"how.step3Label": "You're ready",
"how.step3Title": "Start billing.",
"how.step3Description": "Bills, reminders, cash, stock, profit.",
"how.step3Note": "Your shop, under control",
"how.demoButton": "Book your free demo",
"how.trialNote": "Start with a 14-day free trial",
"how.showcaseLabel": "YOUR BUSINESS, SIMPLIFIED",
"how.showcaseTag": "Digital Khata",
"how.showcaseTitle": "Ready for your next sale?",
"how.showcaseDescription": "Create your first bill in minutes.",

   "who.kicker": "Built for everyday businesses",
    "who.title1": "One solution.",
    "who.title2": "Different kinds of shops.",
    "who.description": "Digital Khata fits any business that sells on credit, keeps stock or counts cash every day.",

    "who.grocery.category": "Retail & essentials",
    "who.grocery.title": "Kiryana & Grocery",
    "who.grocery.description": "Track credit for regular customers and keep fast-moving items in stock.",

    "who.fish.category": "Fresh food & seafood",
    "who.fish.title": "Fish Shops",
    "who.fish.description": "Bill by weight at today's rate and keep daily cash clear.",

    "who.pharmacy.category": "Healthcare retail",
    "who.pharmacy.title": "Pharmacies",
    "who.pharmacy.description": "Scan barcodes, monitor stock levels and get alerts before items run out.",

    "who.hardware.category": "Tools & materials",
    "who.hardware.title": "Hardware Stores",
    "who.hardware.description": "Handle different units and suppliers, and see what each purchase cost.",

    "who.bakery.category": "Food & bakery",
    "who.bakery.title": "Bakeries",
    "who.bakery.description": "Track daily cash, expenses and staff in one simple system.",

    "who.mobile.category": "Technology retail",
    "who.mobile.title": "Mobile Shops",
    "who.mobile.description": "Bill quickly, scan barcodes and record every payment method.",

    "who.wholesale.category": "Bulk distribution",
    "who.wholesale.title": "Wholesalers",
    "who.wholesale.description": "Manage large customer balances, send reminders and review reports.",

    "who.branches.category": "Growing businesses",
    "who.branches.title": "Shops with Branches",
    "who.branches.description": "Run up to 3 shops from one login, with separate access for your team.",

    "who.tag.udhaar": "Credit",
    "who.tag.stock": "Stock",
    "who.tag.sales": "Sales",
    "who.tag.weight": "Weight",
    "who.tag.rates": "Rates",
    "who.tag.cashbook": "Cash book",
    "who.tag.barcodes": "Barcodes",
    "who.tag.inventory": "Inventory",
    "who.tag.alerts": "Alerts",
    "who.tag.units": "Units",
    "who.tag.suppliers": "Suppliers",
    "who.tag.purchases": "Purchases",
    "who.tag.expenses": "Expenses",
    "who.tag.staff": "Staff",
    "who.tag.billing": "Billing",
    "who.tag.payments": "Payments",
    "who.tag.khata": "Khata",
    "who.tag.reminders": "Reminders",
    "who.tag.reports": "Reports",
    "who.tag.multibusiness": "Multi-business",
    "who.tag.teamaccess": "Team access",

    "who.bottom.title": "Don't see your type of shop?",
    "who.bottom.description": "Message us. If you sell, keep stock or give credit, Digital Khata can probably help.",
    "who.bottom.button": "Talk to our team",

    "security.kicker": "Your business. Your control.",
    "security.title": "Your hisaab stays yours.",
    "security.description": "Your records belong to you. You choose who can see them and what they can change.",
    "security.dataLabel": "01 / DATA PROTECTION",
    "security.dataTitle": "Built around your privacy.",
    "security.feature1Title": "Separate data for every shop",
    "security.feature1Desc": "Each shop's data is separate.",
    "security.feature2Title": "App lock and device control",
    "security.feature2Desc": "PIN, fingerprint or face unlock.",
    "security.feature3Title": "Activity log",
    "security.feature3Desc": "Every change is logged.",
    "security.feature4Title": "Recycle bin and recovery",
    "security.feature4Desc": "Restore deleted records.",
    "security.feature5Title": "Keep working offline",
    "security.feature5Desc": "Syncs when back online.",
    "security.ownerLabel": "Owner control:",
    "security.ownerNote": "You decide who gets access to important business information.",
    "security.teamLabel": "02 / TEAM PERMISSIONS",
    "security.teamTitle": "Who sees what?",
    "security.teamDesc": "Give each person only the access they need.",
    "security.tableHeading": "Access & permissions",
    "security.owner": "Owner",
    "security.manager": "Manager",
    "security.staff": "Staff",
    "security.permission1": "Sales counter, bills and payments",
    "security.permission2": "Customers and suppliers (khata)",
    "security.permission3": "Stock, sale price and quantity",
    "security.permission4": "Add today's expenses",
    "security.permission5": "Edit or delete bills and entries",
    "security.permission6": "Purchases, purchase prices and cash book",
    "security.permission7": "Profit and loss, all reports",
    "security.permission8": "Staff salary, settings and team",
    "security.yes": "Yes",
    "security.no": "No",
    "security.available": "Access available",
    "security.restricted": "Restricted access",

    "faq.kicker": "SUPPORT & GUIDANCE",
    "faq.title1": "Got questions?",
    "faq.title2": "We've got answers.",
    "faq.description": "Quick answers about setup, pricing, languages and staff access.",
    "faq.topline": "FREQUENTLY ASKED QUESTIONS",
    "faq.count": "10 QUESTIONS",

    "faq.q1": "Do I need to download an app?",
    "faq.a1": "No. Digital Khata opens in your browser on any phone, tablet or computer.",

    "faq.q2": "Does it work without internet?",
    "faq.a2": "Yes. Keep billing offline and your data syncs when you are back online.",

    "faq.q3": "Can I use it in Urdu or Sindhi?",
    "faq.a3": "Yes: English, Urdu, Sindhi, Roman Urdu.",

    "faq.q4": "Can I add my old udhaar from the register?",
    "faq.a4": "Yes. Enter each customer's old balance when you add them, and the khata starts from there.",

    "faq.q5": "Can my staff use it without seeing my profit?",
    "faq.a5": "Yes. Purchase prices, profit and reports stay visible to the owner only.",

    "faq.q6": "Can it print bills?",
    "faq.a6": "Yes. Print A4 or thermal receipts, or share a PDF on WhatsApp.",

    "faq.q7": "Does Digital Khata take payments or hold my money?",
    "faq.a7": "No. It only records payments. Your money never passes through us.",

    "faq.q8": "I have more than one shop. Do I need two accounts?",
    "faq.a8": "No. One login covers up to 3 shops.",

    "faq.q9": "What happens after the free trial?",
    "faq.a9": "Choose a plan and carry on. All your data stays with you.",

    "faq.q10": "How do I get started?",
    "faq.a10": "Call or WhatsApp",
    "faq.or": "or",
    "faq.email": "or email",

      "contact.eyebrow": "LET'S GET YOUR SHOP STARTED",
    "contact.title1": "Ready to leave the",
    "contact.title2": "paper register behind?",
    "contact.description": "Get a free Digital Khata demo.",
    "contact.demoButton": "Book a free demo",
    "contact.callButton": "Call our team",
    "contact.assurance1": "Personal guidance",
    "contact.assurance2": "Easy setup",
    "contact.assurance3": "Free demo",
    "contact.infoLabel": "GET IN TOUCH",
    "contact.infoTitle": "We're just a message away.",
    "contact.infoDescription": "Pick whichever is easiest. A real person will reply.",
    "contact.phoneLabel": "Phone / WhatsApp",
    "contact.emailLabel": "Email",
    "contact.websiteLabel": "Official Website",
    "contact.availability": "Available on WhatsApp, phone and email",
    "contact.bottomTagline": "Less paperwork. More control. Better business.",
    
     "footer.homeLabel": "Digital Khata home",
    "footer.logoAlt": "Devshuora logo",

    "footer.description": "Udhaar, sales, stock and accounts in one place.",
    "footer.descriptionStrong": "Built for Pakistani businesses.",
    "footer.highlight1": "Simple to use",
    "footer.highlight2": "Made for local shops",
    "footer.exploreCompany": "Explore Devshuora Solutions",

    "footer.exploreLabel": "EXPLORE",
    "footer.productTitle": "Digital Khata",
    "footer.features": "Features",
    "footer.how": "How It Works",
    "footer.why": "Why Digital Khata",
    "footer.faq": "Frequently Asked Questions",
    "footer.signin": "Sign In to Your Account",

    "footer.helpLabel": "WE'RE HERE TO HELP",
    "footer.contactTitle": "Get in Touch",
    "footer.contactIntro": "Questions before you start? We are happy to help.",
    "footer.phone1Label": "Call or WhatsApp",
    "footer.phone2Label": "Contact our team",
    "footer.emailLabel": "Email us",

    "footer.ctaLabel": "YOUR BUSINESS, BETTER ORGANIZED",
    "footer.ctaTitle1": "Ready to manage your shop",
    "footer.ctaTitle2": "the smarter way?",
    "footer.ctaDescription": "Book a free demo and see your own shop running on Digital Khata.",
    "footer.ctaButton": "Explore Digital Khata",

    "footer.rights": "All rights reserved.",
    "footer.powered": "Powered by Devshuora Digital Khata",
    "footer.backTop": "Back to top",

  },
  
};


/* =========================================
   LANGUAGE SWITCHING
========================================= */

(function () {

  const languageSelect = document.getElementById("languageSelect");

  if (!languageSelect) {
    console.warn("Language selector #languageSelect was not found.");
    return;
  }

  // Apply selected language
  function applyLanguage(language) {

    // Fallback to Sindhi if language is invalid
    if (!translations[language]) {
      language = "sd";
    }

    const dictionary = translations[language];

    // Update all translated text
    document.querySelectorAll("[data-i18n]").forEach(function (element) {

      const key = element.getAttribute("data-i18n");

      if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
        element.textContent = dictionary[key];
      }

    });

    // Update document language and direction
    document.documentElement.lang = language;
    document.documentElement.dir =
      language === "en" ? "ltr" : "rtl";

    // Update dropdown
    languageSelect.value = language;

    // Save selected language
    try {
      localStorage.setItem("devshuora_language", language);
    } catch (error) {
      console.warn("Language preference could not be saved.");
    }

    // Notify other scripts if needed
    document.dispatchEvent(
      new CustomEvent("languageChanged", {
        detail: { language: language }
      })
    );
  }


  // Load saved language or use Sindhi by default
  let savedLanguage = "sd";

  try {
    savedLanguage =
      localStorage.getItem("devshuora_language") || "sd";
  } catch (error) {
    savedLanguage = "sd";
  }

  // Apply language on page load
  applyLanguage(savedLanguage);


  // Change language when dropdown changes
  languageSelect.addEventListener("change", function () {
    applyLanguage(this.value);
  });

  document.querySelectorAll("[data-i18n]").forEach((element) => {
  const key = element.getAttribute("data-i18n");
  const translation = translations[language][key];

  if (translation !== undefined) {
    element.innerHTML = translation;
  }
});

})();
