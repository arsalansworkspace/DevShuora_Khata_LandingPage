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

})();
