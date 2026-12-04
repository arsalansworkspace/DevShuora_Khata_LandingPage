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
  why_footer_link: "خاصيتون ڏسو"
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
  why_footer_link: "خصوصیات دیکھیں"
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
  why_footer_link: "Explore features"

  }
  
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
