import type { Locale } from "@/i18n/routing";
import type { QuestionItem } from "@/components/site/question-list";

/**
 * Answers to what people really type or ask about the company (Search Console,
 * December 2026). Only facts the company already publishes: no prices, no
 * figures that are not confirmed.
 */
export const ammanQuestions: Record<Locale, QuestionItem[]> = {
  ar: [
    {
      q: "كم سعر فلتر المياه في عمّان؟",
      a: "يعتمد السعر على نوع النظام (فلتر شرب أو RO أو فلتر مركزي أو سوفتنر)، وسعته، وعدد مراحله، وطريقة التركيب. تفحص نقي الرابية المياه مجاناً، ثم تعطيك سعراً واضحاً للنظام الذي يناسبك.",
    },
    {
      q: "أين تقع شركة نقي الرابية؟",
      a: "في عمّان، خلدا، شارع وصفي التل، مجمع فهد جريسات، الطابق الثاني. الدوام من السبت إلى الخميس، من 9 صباحاً حتى 5 مساءً.",
    },
    {
      q: "ما رقم هاتف نقي الرابية؟",
      a: "الهاتف والواتساب: 0792900008. ويمكنك أيضاً حجز استشارة مجانية من الموقع.",
    },
    {
      q: "ما أفضل فلتر مياه للمنزل؟",
      a: "لا يوجد فلتر واحد يناسب كل بيت. لتحسين مياه الشرب يناسبك فلتر تحت المجلى أو نظام RO، وللرواسب في كل الحنفيات يناسبك فلتر مركزي، وللكلس يناسبك سوفتنر. فحص المياه يحسم الاختيار.",
    },
    {
      q: "هل تركّبون الفلتر وتصونونه؟",
      a: "نعم. يركّب فريق نقي الرابية النظام، ويوفّر صيانة دورية وتغيير شمعات. تختلف مدة الضمان حسب النظام وتصل إلى خمس سنوات.",
    },
    {
      q: "هل تخدمون الشركات والمطاعم؟",
      a: "نعم. تصمّم نقي الرابية حلول معالجة المياه للمنازل والمطاعم والمكاتب والمباني التجارية، بعد دراسة الاستهلاك وجودة المياه.",
    },
  ],
  en: [
    {
      q: "How much does a water filter cost in Amman?",
      a: "The price depends on the type of system (drinking-water filter, RO, whole-home filter or softener), its capacity, the number of stages and the installation. Naqi Al Rabia tests your water for free, then gives you a clear price for the system that fits.",
    },
    {
      q: "Where is Naqi Al Rabia located?",
      a: "In Amman: Second Floor, Fahed Jarissat Complex, Wasfi Al Tal Street, Khalda. Opening hours are Saturday to Thursday, 9 am to 5 pm.",
    },
    {
      q: "What is Naqi Al Rabia's phone number?",
      a: "Phone and WhatsApp: +962 79 290 0008. You can also book a free consultation on this website.",
    },
    {
      q: "What is the best water filter for a home?",
      a: "No single filter suits every home. For drinking water, choose an under-sink filter or an RO system. For sediment at every tap, choose a whole-home filter. For limescale, choose a softener. A water test settles the choice.",
    },
    {
      q: "Do you install and maintain the filter?",
      a: "Yes. The Naqi Al Rabia team installs the system and provides scheduled maintenance and cartridge changes. Warranty depends on the system and goes up to five years.",
    },
    {
      q: "Do you serve businesses and restaurants?",
      a: "Yes. Naqi Al Rabia designs water treatment for homes, restaurants, offices and commercial buildings, after studying water use and quality.",
    },
  ],
};

export const companyQuestions: Record<Locale, QuestionItem[]> = {
  ar: [
    {
      q: "ما هي شركة نقي الرابية؟",
      a: "نقي الرابية للمياه والطاقة (NaqiJo) شركة أردنية مقرّها عمّان، متخصصة في فلاتر المياه وأنظمة RO والسوفتنر والفلترة المركزية، مع التركيب والصيانة للمنازل والشركات.",
    },
    { q: "من هو مؤسس نقي الرابية؟", a: "مؤسس نقي الرابية هو المهندس محمد حاكم الجهني." },
    {
      q: "هل NaqiJo هي نفسها نقي الرابية؟",
      a: "نعم. NaqiJo هو الاسم الإنجليزي المختصر لشركة نقي الرابية في الأردن، وموقعها الرسمي www.naqijo.com.",
    },
    {
      q: "كيف أتواصل مع نقي الرابية؟",
      a: "اتصل أو أرسل واتساب إلى 0792900008، أو زر المقر في خلدا، شارع وصفي التل، مجمع فهد جريسات، الطابق الثاني، من السبت إلى الخميس بين 9 صباحاً و5 مساءً.",
    },
  ],
  en: [
    {
      q: "What is Naqi Al Rabia?",
      a: "Naqi Al Rabia Water & Energy (NaqiJo) is a Jordanian company based in Amman. It specialises in water filters, RO systems, softeners and whole-home filtration, with installation and maintenance for homes and businesses.",
    },
    { q: "Who founded Naqi Al Rabia?", a: "Naqi Al Rabia was founded by Eng. Mohammad Hakam Al-Juhani." },
    {
      q: "Is NaqiJo the same company as Naqi Al Rabia?",
      a: "Yes. NaqiJo is the short English name of Naqi Al Rabia in Jordan, and its official website is www.naqijo.com.",
    },
    {
      q: "How do I contact Naqi Al Rabia?",
      a: "Call or WhatsApp +962 79 290 0008, or visit Second Floor, Fahed Jarissat Complex, Wasfi Al Tal Street, Khalda, Amman, Saturday to Thursday, 9 am to 5 pm.",
    },
  ],
};

export const maintenanceQuestions: Record<Locale, QuestionItem[]> = {
  ar: [
    {
      q: "كيف أطلب صيانة فلتر مياه في عمّان؟",
      a: "اتصل أو أرسل واتساب إلى 0792900008 مع صورة للفلتر ووصف قصير للمشكلة. يحدد فريق نقي الرابية القطع المطلوبة وموعد الزيارة.",
    },
    {
      q: "متى أغيّر شمعات الفلتر؟",
      a: "يعتمد الموعد على جودة المياه وكمية الاستخدام ونوع النظام. غيّرها عند موعدها في جدول الصيانة، أو قبل ذلك إذا ضعف تدفق الماء أو تغيّر طعمه أو رائحته.",
    },
    {
      q: "ماذا تشمل زيارة الصيانة؟",
      a: "تشمل فحص النظام وتبديل الشمعات التي حان موعدها، مع توثيق حالة النظام قبل الزيارة وبعدها.",
    },
    {
      q: "هل يوجد عقد صيانة سنوي؟",
      a: "نعم. توفّر نقي الرابية عقوداً سنوية بزيارات منتظمة كل ثلاثة أشهر أو حسب حاجة النظام.",
    },
  ],
  en: [
    {
      q: "How do I book water filter maintenance in Amman?",
      a: "Call or WhatsApp +962 79 290 0008 with a photo of the filter and a short description of the problem. The Naqi Al Rabia team confirms the parts needed and a visit time.",
    },
    {
      q: "When should I change the filter cartridges?",
      a: "It depends on water quality, how much you use and the system type. Change them on the date in your maintenance schedule, or sooner if the flow weakens or the taste or smell changes.",
    },
    {
      q: "What does a maintenance visit include?",
      a: "A system check and replacement of the cartridges that are due, with the system's condition documented before and after.",
    },
    {
      q: "Is there an annual maintenance contract?",
      a: "Yes. Naqi Al Rabia offers yearly contracts with regular visits every three months, or as the system needs.",
    },
  ],
};

export const consultationQuestions: Record<Locale, QuestionItem[]> = {
  ar: [
    {
      q: "هل فحص المياه مجاني؟",
      a: "نعم. تفحص نقي الرابية جودة المياه واحتياج البيت مجاناً قبل أن توصي بأي نظام، ودون أي التزام بالشراء.",
    },
    {
      q: "ماذا يحدث في زيارة الفحص؟",
      a: "يفحص المهندس جودة المياه والمساحة المتاحة للتركيب وكمية الاستهلاك، ثم يقترح النظام المناسب والبدائل الممكنة.",
    },
    {
      q: "متى أستلم الخطة والسعر؟",
      a: "خلال 48 ساعة. تشمل الخطة المواصفات والتكلفة والضمان، لتقارن وتقرر على راحتك.",
    },
    {
      q: "كيف أحجز موعداً؟",
      a: "املأ نموذج التواصل في الموقع، أو أرسل واتساب إلى 0792900008 مع اسم منطقتك في عمّان ونوع المشكلة التي تلاحظها في المياه.",
    },
  ],
  en: [
    {
      q: "Is the water test free?",
      a: "Yes. Naqi Al Rabia tests your water quality and assesses your needs for free before recommending any system, with no obligation to buy.",
    },
    {
      q: "What happens during the visit?",
      a: "The engineer checks water quality, the space available and how much water you use, then suggests the right system and possible alternatives.",
    },
    {
      q: "When do I get the plan and price?",
      a: "Within 48 hours. The plan covers specifications, cost and warranty, so you can compare and decide in your own time.",
    },
    {
      q: "How do I book?",
      a: "Fill in the contact form on this website, or send a WhatsApp message to +962 79 290 0008 with your area in Amman and the problem you notice in the water.",
    },
  ],
};

/**
 * Search titles for the service pages. The page headline is a slogan, which
 * says nothing in a list of search results.
 */
export const serviceTitles: Record<string, Record<Locale, string>> = {
  water: { ar: "تنقية ومعالجة المياه للمنازل في عمّان", en: "Home Water Purification in Amman" },
  kitchen: { ar: "تشطيب المطابخ في عمّان", en: "Kitchen Finishing in Amman" },
  solar: { ar: "أنظمة الطاقة الشمسية في الأردن", en: "Solar Energy Systems in Jordan" },
  protection: { ar: "عزل وحماية الأسطح في الأردن", en: "Roof Waterproofing in Jordan" },
};

/** Which system solves which problem; shown as a table on the Amman page. */
export const systemTable: Record<Locale, { caption: string; head: string[]; rows: string[][] }> = {
  ar: {
    caption: "أي نظام يناسب مشكلتك؟",
    head: ["النظام", "ماذا يعالج", "مكان التركيب", "يناسبك إذا"],
    rows: [
      ["فلتر شرب متعدد المراحل", "الرواسب والطعم والرائحة", "تحت المجلى", "تريد تحسين مياه الشرب"],
      ["نظام RO", "الأملاح الذائبة إضافة إلى ما سبق", "تحت المجلى", "نسبة الأملاح مرتفعة في الفحص"],
      ["فلتر مركزي", "الرواسب في مياه البيت كله", "عند مدخل المياه", "ترى رواسب في كل الحنفيات"],
      ["سوفتنر", "الكلس وعسر المياه", "عند مدخل المياه", "يتكرر الكلس على السخان والحنفيات"],
    ],
  },
  en: {
    caption: "Which system fits your problem?",
    head: ["System", "What it treats", "Where it goes", "Choose it if"],
    rows: [
      ["Multi-stage drinking filter", "Sediment, taste and odour", "Under the sink", "You want better drinking water"],
      ["RO system", "Dissolved salts, plus the above", "Under the sink", "A test shows high dissolved salts"],
      ["Whole-home filter", "Sediment in all the home's water", "At the water inlet", "You see sediment at every tap"],
      ["Softener", "Limescale and hard water", "At the water inlet", "Scale keeps building on heaters and taps"],
    ],
  },
};
