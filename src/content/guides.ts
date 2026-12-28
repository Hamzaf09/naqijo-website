import type { Locale } from "@/i18n/routing";
import type { ApprovedImageKey } from "@/config/images";

/**
 * Static knowledge-base guides. Fully repo-sourced — no Payload, no database —
 * so they build even when DATABASE_URI is unavailable. Content is factually
 * conservative: no medical claims, no contaminant-removal percentages, and no
 * unverified local water-quality figures. Market terminology (English term +
 * Jordanian transliteration) is introduced naturally, once per concept.
 *
 * Dates are the real authoring date; keep dateModified truthful when editing.
 */

type L = Record<Locale, string>;

export interface GuideSection {
  heading: L;
  body: L[];
  bullets?: L[];
}

export interface GuideFaq {
  q: L;
  a: L;
}

export interface GuideRelatedLink {
  href: string;
  label: L;
}

export interface Guide {
  slug: string;
  image: ApprovedImageKey;
  datePublished: string; // ISO date
  dateModified: string; // ISO date
  title: L;
  /** Optional shorter <title> for search results (H1 stays `title`). */
  metaTitle?: Partial<L>;
  description: L; // meta description + hero lead
  /** Optional search-result description when `description` is too long for a snippet. */
  metaDescription?: Partial<L>;
  sections: GuideSection[];
  faqs?: GuideFaq[];
  related: GuideRelatedLink[];
  /**
   * Show the published product prices. The last question must be the one about
   * cartridge cost: its answer is replaced by the current price.
   */
  showPrices?: boolean;
  /** Where the figures in the guide come from; shown at the end of it. */
  sources?: { label: L; url: string }[];
}

const AUTHORED = "2026-09-08";

export const guides: Guide[] = [
  {
    slug: "choosing-a-water-filter",
    metaDescription: { en: "A practical guide to choosing a water filter: define the problem, compare drinking-water and whole-home filtration, and know when RO makes sense." },
    image: "underSinkSystem",
    datePublished: AUTHORED,
    dateModified: AUTHORED,
    title: {
      ar: "كيف تختار فلتر مياه مناسب لمنزلك؟",
      en: "How to Choose the Right Water Filter for Your Home",
    },
    description: {
      ar: "دليلٌ عملي لاختيار فلتر المياه المناسب: من تحديد المشكلة إلى الفرق بين تنقية مياه الشرب والفلترة المركزية ومتى تفكّر في نظام التناضح العكسي RO.",
      en: "A practical guide to choosing the right water filter — from defining the problem to drinking-water vs whole-home filtration and when to consider a reverse-osmosis (RO) system.",
    },
    sections: [
      {
        heading: { ar: "ابدأ بالمشكلة، لا بالجهاز", en: "Start with the problem, not the device" },
        body: [
          {
            ar: "قبل اختيار أي فلتر، حدّد ما الذي تريد معالجته: هل هدفك مياه شربٍ أنقى في المطبخ؟ أم حماية المنزل كله من الترسّبات والكلس؟ أم تحسين طعم المياه ورائحتها؟ تحديد المشكلة أولاً يوفّر عليك شراء نظامٍ لا يناسب احتياجك.",
            en: "Before choosing any filter, define what you're trying to solve: purer drinking water in the kitchen? Protecting the whole home from sediment and limescale? Improving taste and odor? Naming the problem first stops you from buying a system that doesn't match your need.",
          },
        ],
      },
      {
        heading: { ar: "مياه الشرب أم المنزل كله؟", en: "Drinking water or the whole home?" },
        body: [
          {
            ar: "أنظمة مياه الشرب (مثل فلاتر تحت الحوض وأنظمة التناضح العكسي) تعالج نقطة استخدامٍ واحدة — عادةً صنبور المطبخ. أما الفلترة المركزية، أو «سنترال فلتر»، فتعالج المياه عند دخولها للمنزل لتخدم كل الصنابير والطوابق. كثيرٌ من المنازل يجمع بين الاثنين: فلترة مركزية للحماية العامة، ونظام شربٍ مخصّص في المطبخ.",
            en: "Drinking-water systems (like under-sink filters and reverse-osmosis units) treat a single point of use — usually the kitchen tap. Central filtration — a «سنترال فلتر» — treats water as it enters the home to serve every tap and floor. Many homes combine both: central filtration for general protection, and a dedicated drinking-water system at the kitchen.",
          },
        ],
      },
      {
        heading: { ar: "حجم الأسرة والاستهلاك", en: "Household size and usage" },
        body: [
          {
            ar: "كلما زاد عدد أفراد المنزل زاد استهلاك المياه اليومي، وهو ما يؤثّر على حجم النظام المناسب ومعدّل استبدال الشمعات. الأسرة الكبيرة قد تحتاج إلى نظامٍ بسعة أعلى أو صيانةٍ أكثر تكراراً.",
            en: "The more people in the home, the higher the daily water use — which affects the right system size and how often cartridges need changing. A larger household may need a higher-capacity system or more frequent maintenance.",
          },
        ],
      },
      {
        heading: { ar: "المساحة المتاحة والتركيب", en: "Available space and installation" },
        body: [
          {
            ar: "بعض الأنظمة تحتاج مساحةً أسفل الحوض أو خزاناً صغيراً، بينما توفّر الأنظمة بدون خزان (Tankless / «تانك ليس») حلاً أصغر حجماً. تأكّد من ملاءمة المساحة قبل الشراء، فالتركيب النظيف جزءٌ من جودة الحل.",
            en: "Some systems need under-sink space or a small storage tank, while tankless designs («تانك ليس») offer a more compact option. Confirm the space fits before buying — clean installation is part of a good solution.",
          },
        ],
      },
      {
        heading: { ar: "الصيانة قبل الشراء", en: "Consider maintenance before buying" },
        body: [
          {
            ar: "أي فلتر يحتاج إلى استبدال شمعاته («الكارتردج») في مواعيد منتظمة للحفاظ على أدائه. عند المقارنة بين الأنظمة، اسأل عن جدول الصيانة وتوفّر قطع الغيار — لا عن سعر الشراء وحده.",
            en: "Every filter needs its cartridges replaced on a regular schedule to keep performing. When comparing systems, ask about the maintenance schedule and parts availability — not just the purchase price.",
          },
        ],
      },
      {
        heading: { ar: "متى تفكّر في التناضح العكسي RO؟", en: "When to consider reverse osmosis (RO)?" },
        body: [
          {
            ar: "أنظمة التناضح العكسي (Reverse Osmosis أو RO، وتُعرف بـ «فلتر آر أو») تعتمد على مراحل تنقية متعددة وتُستخدم عادةً لإنتاج مياه شربٍ معالجة. قد تكون مناسبة عندما يكون تحسين مياه الشرب هو الأولوية. الاختيار النهائي يعتمد على نتيجة فحص جودة مياهك.",
            en: "Reverse-osmosis systems (RO, «فلتر آر أو») use multiple purification stages and are typically used to produce treated drinking water. They can be a good fit when improving drinking water is the priority. The final choice depends on the result of your water-quality assessment.",
          },
        ],
      },
      {
        heading: { ar: "متى تكون الفلترة المركزية مناسبة؟", en: "When central filtration makes sense" },
        body: [
          {
            ar: "إن كانت مشكلتك تشمل المنزل كله — كالترسّبات على الصنابير أو الكلس في السخانات — فقد تكون الفلترة المركزية، وغالباً مع معالجة عسر المياه، هي الأساس الذي تُبنى عليه بقية الحلول.",
            en: "If your issue spans the whole home — sediment on taps or limescale in heaters — central filtration, often paired with water softening, may be the foundation the rest of your solutions build on.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: { ar: "هل أحتاج إلى فحص مياه قبل الاختيار؟", en: "Do I need a water test before choosing?" },
        a: {
          ar: "نعم، الفحص هو أفضل طريقة لاختيار النظام المناسب بدل التخمين. نقدّم فحصاً مجانياً لجودة المياه ضمن الاستشارة الهندسية.",
          en: "Yes — testing is the best way to choose the right system rather than guessing. We provide a free water-quality assessment as part of the engineering consultation.",
        },
      },
      {
        q: { ar: "هل يمكن الجمع بين أكثر من نظام؟", en: "Can I combine more than one system?" },
        a: {
          ar: "نعم، من الشائع دمج فلترة مركزية للحماية العامة مع نظام شربٍ مخصّص في المطبخ، بحسب احتياج المنزل.",
          en: "Yes — it's common to combine central filtration for general protection with a dedicated drinking-water system at the kitchen, depending on the home's needs.",
        },
      },
    ],
    related: [
      { href: "/products/category/drinking-water", label: { ar: "أنظمة مياه الشرب", en: "Drinking-water systems" } },
      { href: "/products/category/central-filtration", label: { ar: "الفلترة المركزية", en: "Central filtration" } },
      { href: "/consultation", label: { ar: "استشارة هندسية مجانية", en: "Free engineering consultation" } },
    ],
  },
  {
    slug: "reverse-osmosis-vs-filtration",
    metaTitle: { ar: "الفرق بين التناضح العكسي RO وأنظمة التنقية الأخرى" },
    image: "crystalWater",
    datePublished: AUTHORED,
    dateModified: AUTHORED,
    title: {
      ar: "ما الفرق بين التناضح العكسي RO وأنظمة تنقية المياه الأخرى؟",
      en: "Reverse Osmosis vs Other Water Filtration Systems",
    },
    description: {
      ar: "شرحٌ واضح للتناضح العكسي (Reverse Osmosis / RO / فلتر آر أو) وكيف يختلف مفهومياً عن أساليب الفلترة الأخرى، ومتى يكون كل حلٍّ أنسب.",
      en: "A clear explanation of reverse osmosis (RO, «فلتر آر أو») and how it conceptually differs from other filtration approaches — and when each solution fits.",
    },
    sections: [
      {
        heading: { ar: "ما هو التناضح العكسي (RO)؟", en: "What is reverse osmosis (RO)?" },
        body: [
          {
            ar: "التناضح العكسي (Reverse Osmosis)، والمعروف اختصاراً باسم RO أو «فلتر آر أو» في السوق المحلي، هو أسلوبٌ لمعالجة المياه يمرّر الماء عبر مراحل متعددة تشمل غشاءً خاصاً (Membrane / «ممبرين»). يُستخدم عادةً في أنظمة مخصّصة لمياه الشرب.",
            en: "Reverse osmosis (RO, «فلتر آر أو») is a water-treatment approach that passes water through multiple stages, including a specialized membrane («ممبرين»). It is typically used in systems dedicated to drinking water.",
          },
        ],
      },
      {
        heading: { ar: "كيف يختلف مفهومياً عن الفلترة العادية؟", en: "How it differs from ordinary filtration" },
        body: [
          {
            ar: "الفلاتر التقليدية تعمل غالباً على حجز الشوائب والجسيمات وتحسين الطعم والرائحة عبر وسائط ترشيح. أما التناضح العكسي فيضيف مرحلة الغشاء التي تميّزه عن الفلترة البسيطة. الفكرة العملية: الفلترة العادية خطوةٌ أساسية، وRO خطوةٌ أعمق مخصّصة لمياه الشرب.",
            en: "Conventional filters mostly capture sediment and particles and improve taste and odor through filter media. Reverse osmosis adds the membrane stage that sets it apart from simple filtration. In practical terms: ordinary filtration is a foundational step, while RO is a deeper stage aimed at drinking water.",
          },
        ],
      },
      {
        heading: { ar: "استخدامات مياه الشرب", en: "Drinking-water use cases" },
        body: [
          {
            ar: "عندما يكون تحسين مياه الشرب في المطبخ هو الهدف الأساسي، غالباً ما يكون نظام RO خياراً مطروحاً. تتوفر أنظمة RO بتصاميم مختلفة، بخزانٍ أو بدون خزان (Tankless).",
            en: "When the main goal is improving kitchen drinking water, an RO system is often a candidate. RO systems come in different designs, with a tank or tankless.",
          },
        ],
      },
      {
        heading: { ar: "متى يكون حلٌّ آخر أنسب؟", en: "When another solution may fit better" },
        body: [
          {
            ar: "إن كانت مشكلتك تتعلق بالكلس وعسر المياه على مستوى المنزل، فقد تكون معالجة عسر المياه («سوفتنر») أو الفلترة المركزية أنسب من التركيز على مياه الشرب وحدها. لا يوجد حلٌّ واحد يناسب الجميع؛ الاختيار يعتمد على مشكلتك ونتيجة الفحص.",
            en: "If your problem is limescale and hard water across the home, water softening (a «سوفتنر») or central filtration may fit better than focusing on drinking water alone. There is no one-size-fits-all answer; the choice depends on your problem and the test result.",
          },
        ],
      },
      {
        heading: { ar: "الصيانة", en: "Maintenance" },
        body: [
          {
            ar: "مثل أي نظام تنقية، تحتاج أنظمة RO إلى استبدال الشمعات والغشاء في مواعيدها للحفاظ على الأداء. اسأل دائماً عن جدول الصيانة قبل الشراء.",
            en: "Like any purification system, RO systems need their cartridges and membrane replaced on schedule to maintain performance. Always ask about the maintenance schedule before buying.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: { ar: "هل RO أفضل دائماً من الفلاتر الأخرى؟", en: "Is RO always better than other filters?" },
        a: {
          ar: "ليس بالضرورة؛ الأفضل هو ما يناسب مشكلتك. RO مخصّص عادةً لمياه الشرب، بينما تعالج حلولٌ أخرى مشكلات المنزل الكامل مثل الكلس.",
          en: "Not necessarily — the best system is the one that matches your problem. RO is usually aimed at drinking water, while other solutions address whole-home issues such as limescale.",
        },
      },
    ],
    related: [
      { href: "/products/category/drinking-water", label: { ar: "أنظمة مياه الشرب", en: "Drinking-water systems" } },
      { href: "/consultation", label: { ar: "استشارة هندسية مجانية", en: "Free engineering consultation" } },
    ],
  },
  {
    slug: "hard-water-and-water-softeners",
    metaTitle: { ar: "عسر المياه والكلس: متى تحتاج جهاز تليين المياه؟", en: "Hard Water & Limescale: Need a Water Softener?" },
    image: "wholeHouseSystem",
    datePublished: AUTHORED,
    dateModified: AUTHORED,
    title: {
      ar: "مشكلة عسر المياه والكلس: متى تحتاج إلى جهاز تليين المياه؟",
      en: "Hard Water and Limescale: When Do You Need a Water Softener?",
    },
    description: {
      ar: "ما هو عسر المياه والكلس، وعلاماته المنزلية الشائعة، وماذا يفعل جهاز تليين المياه (Water Softener / سوفتنر)، ومتى تفكّر فيه.",
      en: "What hard water and limescale are, their common household signs, what a water softener («سوفتنر») does, and when to consider one.",
    },
    sections: [
      {
        heading: { ar: "ما معنى عسر المياه؟", en: "What does hard water mean?" },
        body: [
          {
            ar: "عسر المياه يعني ارتفاع نسبة الأملاح المعدنية الذائبة في الماء، خصوصاً الكالسيوم والمغنيسيوم. كلما زادت هذه الأملاح زاد «عسر» الماء واحتمال تكوّن الترسّبات.",
            en: "Hard water means a high level of dissolved minerals — mainly calcium and magnesium. The more of these minerals present, the 'harder' the water and the more likely it is to leave deposits.",
          },
        ],
      },
      {
        heading: { ar: "ما هو الكلس؟", en: "What is limescale?" },
        body: [
          {
            ar: "الكلس هو الترسّبات المعدنية التي يتركها الماء العسِر على الأسطح والأنابيب والسخانات مع مرور الوقت. تراكمه قد يقلّل كفاءة أنظمة التسخين ويؤثّر على عمر الأجهزة.",
            en: "Limescale is the mineral deposit that hard water leaves on surfaces, pipes and heaters over time. Its build-up can reduce heating efficiency and affect appliance lifespan.",
          },
        ],
      },
      {
        heading: { ar: "علامات منزلية شائعة", en: "Common household signs" },
        body: [
          {
            ar: "قد تلاحظ بعض العلامات التي ترتبط عادةً بعسر المياه:",
            en: "You may notice signs that are commonly associated with hard water:",
          },
        ],
        bullets: [
          { ar: "ترسّبات بيضاء على الصنابير ورؤوس الدش", en: "White deposits on taps and shower heads" },
          { ar: "بقع على الأواني والزجاج بعد الغسيل", en: "Spots on dishes and glassware after washing" },
          { ar: "شعورٌ بأن الصابون لا يرغّي بسهولة", en: "A sense that soap doesn't lather easily" },
          { ar: "تراكم الكلس داخل الغلاية أو السخان", en: "Limescale build-up inside the kettle or heater" },
        ],
      },
      {
        heading: { ar: "الأجهزة والسباكة", en: "Appliances and plumbing" },
        body: [
          {
            ar: "الأجهزة التي تسخّن الماء — كالسخانات والغسّالات — هي الأكثر تأثّراً بالكلس. معالجة عسر المياه تهدف إلى تقليل هذا الأثر والحفاظ على أداء منظومتك.",
            en: "Appliances that heat water — like heaters and washing machines — are the most affected by limescale. Water softening aims to reduce this effect and preserve your system's performance.",
          },
        ],
      },
      {
        heading: { ar: "ماذا يفعل جهاز تليين المياه؟", en: "What does a water softener do?" },
        body: [
          {
            ar: "جهاز تليين المياه، المعروف بالإنجليزية باسم Water Softener وباسم «سوفتنر» في الاستخدام المتداول، يعالج عسر المياه ضمن الاستخدام المناسب للنظام، بهدف تقليل الترسّبات وحماية الأنابيب والأجهزة.",
            en: "A water softener — «سوفتنر» in local usage — treats hard water when correctly specified, with the goal of reducing deposits and protecting pipes and appliances.",
          },
        ],
      },
      {
        heading: { ar: "متى تفكّر في جهاز؟", en: "When to consider one" },
        body: [
          {
            ar: "إن كنت تلاحظ عدداً من العلامات أعلاه، فقد يكون من المفيد فحص عسر مياهك. الفحص هو ما يحدّد ما إذا كنت تحتاج فعلاً إلى معالجة، وأي حجمٍ يناسب منزلك.",
            en: "If you notice several of the signs above, it may be worth testing your water hardness. Testing is what determines whether you actually need treatment, and what size suits your home.",
          },
        ],
      },
      {
        heading: { ar: "الصيانة", en: "Maintenance" },
        body: [
          {
            ar: "أنظمة معالجة عسر المياه تحتاج إلى متابعةٍ دورية لتبقى فعّالة. نوضّح لك جدول الصيانة المناسب عند التركيب.",
            en: "Water-softening systems need periodic servicing to stay effective. We explain the appropriate maintenance schedule at installation.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: { ar: "كيف أعرف إن كان الماء عندي عسِراً؟", en: "How do I know if my water is hard?" },
        a: {
          ar: "أفضل طريقة هي فحص عسر المياه. نقدّم فحصاً لجودة المياه ضمن الاستشارة قبل التوصية بأي حل.",
          en: "The best way is a hardness test. We provide a water-quality assessment as part of the consultation before recommending any solution.",
        },
      },
    ],
    related: [
      { href: "/products/category/water-softening", label: { ar: "أجهزة معالجة عسر المياه", en: "Water softening systems" } },
      { href: "/consultation", label: { ar: "استشارة هندسية مجانية", en: "Free engineering consultation" } },
      { href: "/maintenance", label: { ar: "الصيانة الوقائية", en: "Preventive maintenance" } },
    ],
  },
  {
    slug: "seven-stage-water-filters",
    metaTitle: { en: "7-Stage Water Filters: How Many Stages Do You Need?" },
    metaDescription: { en: "What «stages» mean in a water filter, how 5-stage and 7-stage («فلتر 7 مراحل») differ, and how to choose the number of stages that fits your water." },
    image: "underSinkSystem",
    datePublished: AUTHORED,
    dateModified: AUTHORED,
    title: {
      ar: "فلتر المياه ذو 7 مراحل: كم مرحلة تحتاج فعلاً؟",
      en: "7-Stage Water Filters: How Many Stages Do You Really Need?",
    },
    description: {
      ar: "ماذا تعني «المراحل» في فلتر المياه، والفرق بين فلتر 5 و7 مراحل، ودور الغشاء (ممبرين) — وكيف تختار العدد المناسب لمنزلك دون مبالغة.",
      en: "What «stages» mean in a water filter, the difference between 5-stage and 7-stage («فلتر 7 مراحل»), the membrane's role, and how to choose the right count for your home without overpaying.",
    },
    sections: [
      {
        heading: { ar: "ماذا تعني «المراحل» في فلتر المياه؟", en: "What do «stages» mean in a water filter?" },
        body: [
          {
            ar: "«المراحل» هي عدد خطوات المعالجة التي يمرّ بها الماء داخل النظام قبل أن تشربه. كل مرحلة تؤدّي وظيفة مختلفة، مثل حجز الشوائب الكبيرة أولاً ثم التنقية الأدق. عبارة «فلتر 7 مراحل» أو «فلتر سبع مراحل» شائعة في السوق للإشارة إلى الأنظمة متعددة المراحل.",
            en: "«Stages» are the number of treatment steps water passes through before you drink it. Each stage does a different job — capturing larger particles first, then finer purification. The market phrase «فلتر 7 مراحل» (seven-stage filter) refers to these multi-stage systems.",
          },
        ],
      },
      {
        heading: { ar: "ماذا تفعل المراحل المختلفة؟", en: "What do the different stages do?" },
        body: [
          {
            ar: "تختلف تركيبة المراحل بين الأنظمة، لكنها عموماً تبدأ بمراحل ترشيبٍ أولية لحجز الرواسب، ثم مراحل كربونية لتحسين الطعم والرائحة. في أنظمة التناضح العكسي (RO) تأتي مرحلة الغشاء (ممبرين)، وقد تتبعها مراحل إضافية مثل الكربون النهائي، أو مرحلة تعقيمٍ بالأشعة فوق البنفسجية (UV) في بعض الطُرز.",
            en: "Stage make-up varies between systems, but generally starts with pre-filtration stages that capture sediment, followed by carbon stages that improve taste and odor. In reverse-osmosis (RO) systems the membrane («ممبرين») stage follows, and some models add further stages such as a post-carbon stage or a UV sterilization stage.",
          },
        ],
      },
      {
        heading: { ar: "هل «الأكثر مراحلَ» أفضل دائماً؟", en: "Are more stages always better?" },
        body: [
          {
            ar: "ليس بالضرورة. عدد المراحل الأعلى لا يعني تلقائياً جودةً أعلى؛ فالمهم هو ملاءمة المراحل لجودة مياهك واحتياجك. مرحلةٌ إضافية بلا سببٍ واضح قد تزيد التكلفة والصيانة دون فائدة ملموسة. لذلك نبدأ بفحص جودة المياه ثم نوصي بالعدد المناسب.",
            en: "Not necessarily. A higher stage count doesn't automatically mean higher quality; what matters is that the stages match your water quality and needs. An extra stage with no clear purpose can add cost and maintenance without a tangible benefit. That's why we assess your water quality first, then recommend the right count.",
          },
        ],
      },
      {
        heading: { ar: "دور الغشاء (ممبرين)", en: "The role of the membrane" },
        body: [
          {
            ar: "في أنظمة التناضح العكسي، الغشاء (Membrane / «ممبرين») هو المرحلة المميّزة التي تفصل نظام RO عن الفلترة البسيطة. مثل بقية المراحل، يحتاج الغشاء إلى استبدالٍ في وقته للحفاظ على أداء النظام.",
            en: "In reverse-osmosis systems, the membrane («ممبرين») is the distinguishing stage that separates an RO system from simple filtration. Like the other stages, the membrane needs timely replacement to keep the system performing.",
          },
        ],
      },
      {
        heading: { ar: "ما الذي يناسب منزلك؟", en: "What suits your home?" },
        body: [
          {
            ar: "العدد الأنسب من المراحل يعتمد على جودة مياهك وعدد أفراد المنزل واستهلاككم، لا على الرقم الأكبر. تتوفر أنظمة بتصاميم مختلفة، بخزانٍ أو بدون خزان (Tankless / «تانك ليس»). الأفضل أن تبدأ بفحصٍ ثم قرار.",
            en: "The right number of stages depends on your water quality, household size and usage — not on the biggest number. Systems come in different designs, with a tank or tankless («تانك ليس»). It's best to start with an assessment, then decide.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: { ar: "هل فلتر 7 مراحل ضروري للمنزل؟", en: "Is a 7-stage filter necessary for a home?" },
        a: {
          ar: "ليس بالضرورة. المناسب يعتمد على جودة مياهك واحتياجك، وقد يكفي عددٌ أقل من المراحل أو يلزم أكثر. الفحص هو ما يحدّد ذلك.",
          en: "Not necessarily. The right choice depends on your water quality and needs — fewer stages may be enough, or more may be warranted. An assessment is what decides.",
        },
      },
      {
        q: { ar: "ما الفرق بين فلتر 5 مراحل و7 مراحل؟", en: "What's the difference between a 5-stage and a 7-stage filter?" },
        a: {
          ar: "الفرق هو عدد خطوات المعالجة الإضافية. المراحل الإضافية قد تضيف وظائف مثل كربونٍ نهائي أو تعقيم، لكن قيمتها تعتمد على حالتك، لا على الرقم وحده.",
          en: "The difference is the number of extra treatment steps. Additional stages may add functions such as a post-carbon or sterilization step, but their value depends on your situation, not the number alone.",
        },
      },
    ],
    related: [
      { href: "/products/category/drinking-water", label: { ar: "أنظمة مياه الشرب", en: "Drinking-water systems" } },
      { href: "/guides/choosing-a-water-filter", label: { ar: "كيف تختار فلتر مياه", en: "How to choose a water filter" } },
      { href: "/guides/reverse-osmosis-vs-filtration", label: { ar: "التناضح العكسي RO مقابل الأنظمة الأخرى", en: "RO vs other systems" } },
      { href: "/consultation", label: { ar: "استشارة هندسية مجانية", en: "Free engineering consultation" } },
    ],
  },
  {
    slug: "central-vs-drinking-water-filter",
    metaTitle: { ar: "الفلتر المركزي أم فلتر مياه الشرب؟ ماذا يناسب بيتك؟", en: "Central Filtration vs a Drinking-Water Filter" },
    metaDescription: { en: "The difference between central filtration («سنترال فلتر») and a drinking-water filter, what each treats, and when a whole-home system makes sense." },
    image: "wholeHouseSystem",
    datePublished: AUTHORED,
    dateModified: AUTHORED,
    title: {
      ar: "الفلتر المركزي أم فلتر مياه الشرب؟ وهل تحتاج فلترة مركزية للمنزل؟",
      en: "Central Filtration vs a Drinking-Water Filter: Do You Need a Whole-Home System?",
    },
    description: {
      ar: "الفرق بين الفلتر المركزي («سنترال فلتر») وفلتر مياه الشرب، وما الذي يعالجه كلٌّ منهما، ومتى تحتاج فلترة مركزية للمنزل ومتى يكفي فلتر الشرب.",
      en: "The difference between central filtration («سنترال فلتر») and a drinking-water filter, what each addresses, and when you need a whole-home system versus when a drinking-water filter is enough.",
    },
    sections: [
      {
        heading: { ar: "الفرق الأساسي", en: "The core difference" },
        body: [
          {
            ar: "الفلتر المركزي، أو «سنترال فلتر» (Central Filter)، يعالج المياه عند نقطة دخولها إلى المنزل فيخدم كل الصنابير والطوابق. أما فلتر مياه الشرب فيعالج نقطة استخدامٍ واحدة، عادةً صنبور المطبخ. باختصار: الأول للمنزل كله، والثاني لمياه الشرب تحديداً.",
            en: "Central filtration — a «سنترال فلتر» — treats water at the point it enters the home, serving every tap and floor. A drinking-water filter treats a single point of use, usually the kitchen tap. In short: the first is for the whole home, the second is specifically for drinking water.",
          },
        ],
      },
      {
        heading: { ar: "ماذا يعالج كلٌّ منهما؟", en: "What does each one address?" },
        body: [
          {
            ar: "تهدف الفلترة المركزية عادةً إلى تحسين المياه العامة في المنزل وحماية الأنابيب والأجهزة من الرواسب، وغالباً ما تُدمج مع معالجة عسر المياه. أما فلتر الشرب (ومنه أنظمة التناضح العكسي RO) فيركّز على إنتاج مياه شربٍ معالجة في المطبخ.",
            en: "Central filtration typically aims to improve the home's general water and protect pipes and appliances from sediment, and is often paired with water softening. A drinking-water filter (including reverse-osmosis / RO systems) focuses on producing treated drinking water at the kitchen.",
          },
        ],
      },
      {
        heading: { ar: "متى تحتاج فلترة مركزية؟", en: "When do you need central filtration?" },
        body: [
          {
            ar: "إن كانت مشكلتك تشمل المنزل كله — كالرواسب على الصنابير أو الكلس في السخانات أو أثر المياه على الغسيل والاستحمام — فقد تكون الفلترة المركزية هي الأساس المناسب.",
            en: "If your issue spans the whole home — sediment on taps, limescale in heaters, or the effect of water on laundry and bathing — central filtration may be the right foundation.",
          },
        ],
      },
      {
        heading: { ar: "متى يكفي فلتر الشرب؟", en: "When is a drinking-water filter enough?" },
        body: [
          {
            ar: "إن كان همّك الأساسي هو جودة مياه الشرب في المطبخ فقط، فقد يكفي نظام شربٍ مخصّص دون الحاجة إلى فلترة مركزية. القرار يعتمد على مشكلتك ونتيجة فحص المياه.",
            en: "If your main concern is only kitchen drinking-water quality, a dedicated drinking-water system may be enough without central filtration. The decision depends on your problem and the water-test result.",
          },
        ],
      },
      {
        heading: { ar: "الجمع بين الاثنين", en: "Combining both" },
        body: [
          {
            ar: "كثيرٌ من المنازل يجمع بين فلترة مركزية للحماية العامة ونظام شربٍ مخصّص في المطبخ، للحصول على منظومةٍ متكاملة. نصمّم التركيبة المناسبة بعد الفحص.",
            en: "Many homes combine central filtration for general protection with a dedicated drinking-water system at the kitchen, for a complete setup. We design the right combination after an assessment.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: { ar: "هل يمكنني تركيب الاثنين معاً؟", en: "Can I install both together?" },
        a: {
          ar: "نعم، من الشائع الجمع بين فلترة مركزية للمنزل ونظام شربٍ في المطبخ، بحسب احتياج البيت ونتيجة الفحص.",
          en: "Yes — it's common to combine central filtration for the home with a kitchen drinking-water system, depending on the home's needs and the assessment.",
        },
      },
      {
        q: { ar: "هل يجعل الفلتر المركزي مياه الصنبور صالحةً للشرب؟", en: "Does a central filter make tap water drinkable?" },
        a: {
          ar: "الفلترة المركزية تحسّن المياه العامة في المنزل، لكن مياه الشرب عادةً ما تُعالَج عبر نظامٍ مخصّص في المطبخ. نوضّح لك الأنسب بعد فحص مياهك.",
          en: "Central filtration improves the home's general water, but drinking water is usually treated through a dedicated kitchen system. We explain what's best after assessing your water.",
        },
      },
    ],
    related: [
      { href: "/products/category/central-filtration", label: { ar: "الفلترة المركزية", en: "Central filtration" } },
      { href: "/products/category/drinking-water", label: { ar: "أنظمة مياه الشرب", en: "Drinking-water systems" } },
      { href: "/guides/choosing-a-water-filter", label: { ar: "كيف تختار فلتر مياه", en: "How to choose a water filter" } },
      { href: "/consultation", label: { ar: "استشارة هندسية مجانية", en: "Free engineering consultation" } },
    ],
  },
  {
    slug: "water-filter-maintenance-signs",
    metaTitle: { ar: "علامات حاجة فلتر المياه للصيانة: الشمعات والممبرين", en: "Signs Your Water Filter Needs Maintenance" },
    metaDescription: { en: "Practical signs your water filter needs servicing, the role of cartridges («الكارتردج») and the membrane («ممبرين»), and when to change them." },
    image: "premiumInstallation",
    datePublished: AUTHORED,
    dateModified: AUTHORED,
    title: {
      ar: "كيف تعرف أن فلتر المياه يحتاج صيانة؟ (تغيير الشمعات والممبرين)",
      en: "How to Know Your Water Filter Needs Maintenance (Cartridge & Membrane Replacement)",
    },
    description: {
      ar: "علاماتٌ عملية على حاجة فلتر المياه للصيانة، ودور شمعات الفلتر («الكارتردج») والغشاء («ممبرين»)، وما الذي يحدّد موعد الاستبدال — دون جداول ثابتة.",
      en: "Practical signs your water filter needs servicing, the role of cartridges («الكارتردج») and the membrane («ممبرين»), and what determines replacement timing — without fixed schedules.",
    },
    sections: [
      {
        heading: { ar: "لماذا الصيانة مهمة؟", en: "Why maintenance matters" },
        body: [
          {
            ar: "أي نظام تنقية يعتمد على أجزاءٍ قابلة للاستبدال تؤدّي عملها مع مرور الوقت. الصيانة في وقتها تحافظ على جودة المياه وأداء الجهاز، وتؤجيلها لفترةٍ طويلة قد يقلّل الأداء.",
            en: "Every purification system relies on replaceable parts that do their job over time. Timely maintenance preserves water quality and system performance; delaying it for too long can reduce performance.",
          },
        ],
      },
      {
        heading: { ar: "علاماتٌ شائعة على حاجة الفلتر للصيانة", en: "Common signs your filter needs service" },
        body: [
          {
            ar: "قد تلاحظ بعض المؤشرات التي ترتبط عادةً بحاجة النظام إلى صيانةٍ أو استبدال:",
            en: "You may notice indicators that are commonly associated with a system needing service or replacement:",
          },
        ],
        bullets: [
          { ar: "تغيّر في طعم الماء أو رائحته", en: "A change in the water's taste or smell" },
          { ar: "انخفاض ملحوظ في تدفّق الماء", en: "A noticeable drop in water flow" },
          { ar: "مرور وقتٍ طويل منذ آخر استبدالٍ للشمعات", en: "A long time since the cartridges were last replaced" },
          { ar: "أصواتٌ أو تسريباتٌ غير معتادة من النظام", en: "Unusual sounds or leaks from the system" },
        ],
      },
      {
        heading: { ar: "شمعات الفلتر (الكارتردج)", en: "Filter cartridges" },
        body: [
          {
            ar: "شمعات الفلتر، أو «الكارتردج» (Cartridge)، هي الأجزاء التي تقوم بالترشيح وتُستبدل دورياً. اختيار الشمعة الصحيحة يعتمد على نوع نظامك وعدد مراحله.",
            en: "Filter cartridges — «كارتردج» — are the elements that do the filtering and are replaced periodically. Choosing the right cartridge depends on your system type and stage count.",
          },
        ],
      },
      {
        heading: { ar: "غشاء التناضح العكسي (ممبرين)", en: "The reverse-osmosis membrane" },
        body: [
          {
            ar: "في أنظمة التناضح العكسي (RO)، يحتاج الغشاء (Membrane / «ممبرين») إلى استبدالٍ في وقته أيضاً، وهو جزءٌ أساسي في أداء النظام. عادةً ما يختلف موعد استبدال الغشاء عن مواعيد الشمعات.",
            en: "In reverse-osmosis (RO) systems, the membrane («ممبرين») also needs timely replacement and is central to performance. Its replacement timing usually differs from that of the cartridges.",
          },
        ],
      },
      {
        heading: { ar: "ما الذي يحدّد موعد الاستبدال؟", en: "What determines replacement timing?" },
        body: [
          {
            ar: "تعتمد فترات الاستبدال على الاستخدام وجودة المياه ونوع النظام وعدد مراحله، لذلك لا يوجد جدولٌ واحد يناسب جميع المنازل. نوضّح لك الجدول المناسب لنظامك ضمن الصيانة الدورية.",
            en: "Replacement intervals depend on usage, water quality, and the system type and its stages, so there's no single schedule that fits every home. We explain the right schedule for your system as part of scheduled maintenance.",
          },
        ],
      },
      {
        heading: { ar: "عقود الصيانة الدورية", en: "Scheduled maintenance contracts" },
        body: [
          {
            ar: "لتجنّب نسيان المواعيد، نوفّر عقود صيانة دورية وزياراتٍ مجدولة تشمل فحص النظام واستبدال الأجزاء في وقتها.",
            en: "To avoid missing service dates, we offer scheduled maintenance contracts and planned visits that include checking the system and replacing parts on time.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: { ar: "كل كم يجب تغيير شمعات الفلتر؟", en: "How often should filter cartridges be changed?" },
        a: {
          ar: "تعتمد الفترة على الاستخدام وجودة المياه ونوع النظام، فلا يوجد جدولٌ ثابت يناسب الجميع. نحدّد لك الجدول المناسب لنظامك ضمن الصيانة.",
          en: "It depends on usage, water quality, and the system type, so there's no single schedule that fits everyone. We set the right schedule for your system as part of maintenance.",
        },
      },
      {
        q: { ar: "كيف أعرف أن الغشاء (ممبرين) يحتاج إلى استبدال؟", en: "How do I know the membrane needs replacing?" },
        a: {
          ar: "غالباً ما ترتبط الحاجة إلى استبدال الغشاء بتغيّر أداء النظام مع الوقت. فحص النظام ضمن الصيانة هو أدقّ طريقة لتحديد ذلك.",
          en: "The need to replace the membrane is usually linked to a change in the system's performance over time. Checking the system during maintenance is the most accurate way to determine it.",
        },
      },
    ],
    related: [
      { href: "/maintenance", label: { ar: "الصيانة الوقائية", en: "Preventive maintenance" } },
      { href: "/products/category/filter-cartridges", label: { ar: "شمعات الفلاتر وقطع الغيار", en: "Filter cartridges & parts" } },
      { href: "/products/category/drinking-water", label: { ar: "أنظمة مياه الشرب", en: "Drinking-water systems" } },
      { href: "/consultation", label: { ar: "استشارة هندسية مجانية", en: "Free engineering consultation" } },
    ],
  },
  {
    slug: "water-filter-cost-jordan",
    showPrices: true,
    image: "underSinkSystem",
    datePublished: "2026-12-28",
    dateModified: "2026-12-28",
    title: {
      ar: "كم سعر فلتر المياه في الأردن؟ وما الذي يحدد السعر",
      en: "How Much Does a Water Filter Cost in Jordan?",
    },
    metaTitle: { ar: "كم سعر فلتر المياه في الأردن؟" },
    description: {
      ar: "يحدد سعر فلتر المياه خمسة أشياء: نوع النظام، وسعته، ومراحله، والتركيب، وتكلفة الشمعات كل سنة. اعرف ما تسأل عنه قبل أن تقارن الأسعار.",
      en: "Five things set the price of a water filter: system type, capacity, stages, installation and yearly cartridges. Here is what to ask before comparing.",
    },
    sections: [
      {
        heading: { ar: "ما الذي يحدد سعر الفلتر؟", en: "What sets the price?" },
        body: [
          {
            ar: "لا يوجد سعر واحد لفلتر المياه، لأن كلمة «فلتر» تشمل أنظمة مختلفة تماماً. هذه هي العوامل التي تغيّر السعر:",
            en: "There is no single price for a water filter, because the word covers very different systems. These are the factors that change the price:",
          },
        ],
        bullets: [
          { ar: "نوع النظام: فلتر شرب تحت المجلى، أو نظام RO، أو فلتر مركزي للبيت كله، أو سوفتنر للكلس.", en: "System type: under-sink drinking filter, RO system, whole-home filter, or softener for limescale." },
          { ar: "السعة: عدد أفراد البيت وكمية المياه المطلوبة يومياً.", en: "Capacity: how many people live in the home and how much water they need each day." },
          { ar: "المراحل والمكوّنات: وجود غشاء RO أو خزان أو مضخة أو تعقيم بالأشعة فوق البنفسجية.", en: "Stages and parts: an RO membrane, a tank, a pump or UV treatment." },
          { ar: "التركيب: مكان الجهاز والتمديدات التي يحتاجها.", en: "Installation: where the unit goes and the plumbing it needs." },
          { ar: "الضمان والصيانة: مدة الكفالة وما الذي تشمله.", en: "Warranty and service: how long the cover lasts and what it includes." },
        ],
      },
      {
        heading: { ar: "احسب التكلفة السنوية، لا سعر الشراء فقط", en: "Count the yearly cost, not only the purchase price" },
        body: [
          {
            ar: "كل فلتر يحتاج إلى تغيير شمعات، ونظام RO يحتاج أيضاً إلى تغيير الغشاء. قد يكون الجهاز الأرخص عند الشراء أغلى بعد سنتين إذا كانت شمعاته غالية أو غير متوفرة. اطلب سعر الشمعات وموعد تغييرها قبل أن تشتري.",
            en: "Every filter needs new cartridges, and an RO system also needs a new membrane from time to time. The cheapest unit to buy can cost more after two years if its cartridges are expensive or hard to find. Ask for cartridge prices and change dates before you buy.",
          },
        ],
      },
      {
        heading: { ar: "أسئلة تطرحها على أي شركة", en: "Questions to ask any company" },
        body: [{ ar: "استخدم هذه الأسئلة لتقارن العروض بعدل:", en: "Use these questions to compare offers fairly:" }],
        bullets: [
          { ar: "هل السعر يشمل التركيب والتمديدات؟", en: "Does the price include installation and plumbing?" },
          { ar: "كم تكلفة الشمعات في السنة؟ وهل هي متوفرة دائماً؟", en: "What do cartridges cost per year, and are they always in stock?" },
          { ar: "ما مدة الضمان؟ وما الذي لا يشمله؟", en: "How long is the warranty, and what does it exclude?" },
          { ar: "هل فحصتم المياه قبل اقتراح هذا النظام؟", en: "Did you test the water before suggesting this system?" },
        ],
      },
      {
        heading: { ar: "كيف تحصل على سعر دقيق؟", en: "How do you get an exact price?" },
        body: [
          {
            ar: "ابدأ بفحص المياه. نتيجة الفحص تبيّن إن كنت تحتاج إلى RO أو سوفتنر أو فلتر أبسط، فلا تدفع ثمن مراحل لا تحتاجها. تقدّم نقي الرابية الفحص والاستشارة مجاناً في عمّان، ثم تعطيك سعراً واضحاً للنظام المناسب.",
            en: "Start with a water test. The result shows whether you need RO, a softener or something simpler, so you do not pay for stages you do not need. Naqi Al Rabia offers the test and consultation free in Amman, then gives you a clear price for the right system.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: { ar: "هل الفلتر الأغلى أفضل؟", en: "Is a more expensive filter better?" },
        a: {
          ar: "ليس دائماً. الأفضل هو النظام الذي يعالج مشكلة مياهك فعلاً. مراحل إضافية لا تحتاجها تزيد السعر وتكلفة الصيانة فقط.",
          en: "Not always. The best system is the one that treats the problem your water really has. Extra stages you do not need only add to the price and the upkeep.",
        },
      },
      {
        q: { ar: "كم تكلفة تغيير شمعات الفلتر؟", en: "How much does it cost to change the cartridges?" },
        a: {
          ar: "تعتمد على نوع الجهاز وعدد الشمعات التي حان وقت تغييرها. أرسل صورة الفلتر على واتساب 0792900008 لتعرف السعر.",
          en: "It depends on the unit and how many cartridges are due. Send a photo of your filter on WhatsApp, +962 79 290 0008, to get a price.",
        },
      },
    ],
    related: [
      { href: "/consultation", label: { ar: "احجز فحصاً مجانياً", en: "Book a free test" } },
      { href: "/products", label: { ar: "كل المنتجات", en: "All products" } },
      { href: "/water-filters-amman", label: { ar: "فلاتر مياه في عمّان", en: "Water filters in Amman" } },
    ],
  },
  {
    slug: "tds-in-drinking-water",
    image: "crystalWater",
    datePublished: "2026-12-28",
    dateModified: "2026-12-28",
    title: {
      ar: "ما هو TDS في مياه الشرب؟ وكم الرقم المناسب",
      en: "What Is TDS in Drinking Water, and What Number Is Good?",
    },
    metaTitle: { ar: "ما هو TDS في مياه الشرب؟ وكم الرقم المناسب", en: "TDS in Drinking Water: What Number Is Good?" },
    description: {
      ar: "TDS هو مجموع الأملاح والمعادن الذائبة في الماء. تقول منظمة الصحة العالمية إن طعم الماء يكون جيداً عادةً تحت 600 ملغم لكل لتر.",
      en: "TDS is the total of salts and minerals dissolved in water. The World Health Organization says taste is generally good below about 600 mg/l.",
    },
    sections: [
      {
        heading: { ar: "ماذا يعني رقم TDS؟", en: "What does the TDS number mean?" },
        body: [
          {
            ar: "TDS اختصار لـ Total Dissolved Solids، أي مجموع المواد الصلبة الذائبة، مثل الكالسيوم والمغنيسيوم والصوديوم. يُقاس بالملغم لكل لتر، ويظهر على الأجهزة الصغيرة بوحدة ppm. الرقمان متقاربان في مياه الشرب.",
            en: "TDS stands for total dissolved solids: minerals and salts such as calcium, magnesium and sodium. It is measured in milligrams per litre, and pocket meters show it as ppm. For drinking water the two numbers are practically the same.",
          },
        ],
      },
      {
        heading: { ar: "كم الرقم المناسب لمياه الشرب؟", en: "What is a good TDS for drinking water?" },
        body: [
          {
            ar: "بحسب منظمة الصحة العالمية، يُعد طعم الماء جيداً عموماً عندما يكون TDS أقل من نحو 600 ملغم لكل لتر، ويصبح غير مستساغ بشكل واضح ومتزايد فوق نحو 1000. هذه أرقام تخص الطعم. لم تضع المنظمة حداً صحياً لرقم TDS نفسه.",
            en: "According to the World Health Organization, water generally tastes good when TDS is below about 600 mg/l, and becomes significantly and increasingly unpalatable above about 1000. These figures are about taste. WHO has not set a health-based limit for TDS itself.",
          },
        ],
      },
      {
        heading: { ar: "ما الذي لا يخبرك به جهاز TDS؟", en: "What does a TDS meter not tell you?" },
        body: [
          {
            ar: "الجهاز يعطيك مجموع الأملاح فقط. لا يحدد نوعها، ولا يكشف البكتيريا أو الكلور أو الرواسب. رقم منخفض لا يعني وحده أن الماء آمن، ورقم مرتفع لا يعني وحده أنه ضار. لذلك يحتاج القرار إلى فحص أوسع.",
            en: "The meter gives only the total. It does not identify the salts, and it does not detect bacteria, chlorine or sediment. A low number alone does not mean water is safe, and a high number alone does not mean it is harmful. A decision needs a wider test.",
          },
        ],
      },
      {
        heading: { ar: "كيف تخفض TDS في البيت؟", en: "How do you lower TDS at home?" },
        body: [
          {
            ar: "نظام التناضح العكسي (RO) هو الخيار المنزلي الشائع لتقليل الأملاح الذائبة، لأن غشاءه يحجز معظمها. فلاتر الرواسب والكربون تحسّن الصفاء والطعم والرائحة، لكنها لا تخفض TDS بشكل ملحوظ. والسوفتنر يستبدل معادن الكلس بالصوديوم، فلا يخفض الرقم أيضاً.",
            en: "A reverse-osmosis (RO) system is the common home option for reducing dissolved salts, because its membrane holds most of them back. Sediment and carbon filters improve clarity, taste and smell, but do not lower TDS noticeably. A softener swaps hardness minerals for sodium, so it does not lower the number either.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: { ar: "هل ارتفاع TDS يسبب الكلس؟", en: "Does high TDS cause limescale?" },
        a: {
          ar: "الكلس سببه عسر الماء، أي الكالسيوم والمغنيسيوم، وهما جزء من TDS. تذكر منظمة الصحة العالمية أن العسر فوق نحو 200 ملغم لكل لتر قد يسبب ترسّبات في الأنابيب والخزانات. لذلك يُقاس العسر وحده عند اختيار السوفتنر.",
          en: "Limescale comes from hardness, meaning calcium and magnesium, which are part of TDS. WHO notes that hardness above about 200 mg/l may cause scale in pipes and tanks. That is why hardness is measured separately when choosing a softener.",
        },
      },
      {
        q: { ar: "كيف أعرف TDS في مياه بيتي؟", en: "How do I find the TDS of my water?" },
        a: {
          ar: "بجهاز قياس صغير أو ضمن فحص مياه كامل. تقدّم نقي الرابية فحصاً مجانياً لجودة المياه في عمّان ضمن الاستشارة.",
          en: "With a small meter, or as part of a full water test. Naqi Al Rabia offers a free water-quality test in Amman as part of the consultation.",
        },
      },
    ],
    sources: [
      {
        label: { ar: "منظمة الصحة العالمية: دليل جودة مياه الشرب، فصل القبول (بالإنجليزية)", en: "World Health Organization: Guidelines for drinking-water quality, acceptability aspects" },
        url: "https://cdn.who.int/media/docs/default-source/wash-documents/water-safety-and-quality/dwq-guidelines-4/gdwq_4ed_with_third-addenda_acceptability-aspects.pdf",
      },
    ],
    related: [
      { href: "/guides/reverse-osmosis-vs-filtration", label: { ar: "الفرق بين RO والفلترة العادية", en: "RO or ordinary filtration?" } },
      { href: "/guides/hard-water-and-water-softeners", label: { ar: "عسر المياه والسوفتنر", en: "Hard water and softeners" } },
      { href: "/consultation", label: { ar: "احجز فحصاً مجانياً", en: "Book a free test" } },
    ],
  },
  {
    slug: "ro-water-waste",
    image: "luxuryKitchen",
    datePublished: "2026-12-28",
    dateModified: "2026-12-28",
    title: {
      ar: "هل فلتر RO يهدر الماء؟ وكيف تقلل الهدر",
      en: "Does an RO Filter Waste Water, and How Can You Cut It?",
    },
    metaTitle: { ar: "هل فلتر RO يهدر الماء؟", en: "Does an RO Filter Waste Water?" },
    description: {
      ar: "نعم، يصرّف نظام RO جزءاً من الماء. الأنظمة المعتادة تصرّف نحو 5 لترات أو أكثر لكل لتر منقّى، والموفّرة 2.3 لتر أو أقل.",
      en: "Yes, an RO system drains some water. Typical units drain five litres or more per litre treated; efficient ones drain 2.3 litres or less.",
    },
    sections: [
      {
        heading: { ar: "لماذا يصرّف نظام RO الماء؟", en: "Why does an RO system drain water?" },
        body: [
          {
            ar: "يمرّ الماء في نظام RO عبر غشاء دقيق. يعبر جزء منه كماء شرب، ويحمل الجزء الباقي الأملاح إلى المجاري. هذا التصريف جزء من طريقة عمل النظام، لأنه يغسل الغشاء ويمنع انسداده.",
            en: "Water in an RO system meets a very fine membrane. Part of it passes through as drinking water, and the rest carries the salts to the drain. This is how the system works: the drained water rinses the membrane and keeps it from clogging.",
          },
        ],
      },
      {
        heading: { ar: "كم يهدر فعلاً؟", en: "How much does it really waste?" },
        body: [
          {
            ar: "تقول وكالة حماية البيئة الأمريكية (EPA) إن نظام RO المنزلي المعتاد يصرّف خمسة أضعاف كمية الماء المنقّى أو أكثر، وإن بعض الأنظمة الضعيفة تصل إلى عشرة أضعاف. أما الأنظمة الحاصلة على علامة WaterSense فتصرّف 2.3 لتر أو أقل لكل لتر منقّى.",
            en: "The US Environmental Protection Agency (EPA) says a typical home RO system drains five times the treated water or more, and some inefficient units reach ten times. Systems with its WaterSense label drain 2.3 litres or less for every litre treated.",
          },
        ],
      },
      {
        heading: { ar: "كيف تقلل الهدر؟", en: "How do you reduce the waste?" },
        body: [{ ar: "خطوات عملية تفرق في الاستهلاك:", en: "Practical steps that make a difference:" }],
        bullets: [
          { ar: "اسأل عن نسبة التصريف قبل الشراء، وقارن بين الأجهزة على أساسها.", en: "Ask for the drain ratio before you buy, and compare units by it." },
          { ar: "تأكد من ضغط الماء. الضغط الضعيف يزيد التصريف، وقد يحتاج النظام إلى مضخة.", en: "Check the water pressure. Low pressure increases drainage, and the system may need a pump." },
          { ar: "غيّر الشمعات والغشاء في وقتها.", en: "Change the cartridges and membrane on time." },
          { ar: "استخدم ماء RO للشرب والطبخ فقط، لا لغسيل الصحون.", en: "Use RO water for drinking and cooking only, not for washing dishes." },
          { ar: "افحص النظام إذا بقي صوت التصريف مستمراً، فقد يكون هناك عطل.", en: "Have the system checked if the drain never stops running, as that can mean a fault." },
        ],
      },
      {
        heading: { ar: "هل تحتاج إلى RO أصلاً؟", en: "Do you need RO at all?" },
        body: [
          {
            ar: "ليس كل بيت يحتاج إلى RO. إذا كانت مشكلتك الطعم أو الرواسب فقط، فقد يكفي فلتر شرب متعدد المراحل لا يصرّف ماء. وإذا أظهر الفحص أملاحاً مرتفعة، فنظام RO هو الأنسب عادةً.",
            en: "Not every home does. If your only problem is taste or sediment, a multi-stage drinking filter that drains no water may be enough. If a test shows high dissolved salts, RO is usually the better fit.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: { ar: "هل يمكن استخدام ماء التصريف؟", en: "Can the drained water be reused?" },
        a: {
          ar: "يمكن جمعه لأعمال مثل مسح الأرضيات أو غسل الساحات. لا تشربه، وانتبه إلى أن أملاحه أعلى، فقد لا يناسب بعض النباتات.",
          en: "You can collect it for jobs such as mopping floors or washing a yard. Do not drink it, and note that it holds more salt, so it may not suit some plants.",
        },
      },
    ],
    sources: [
      {
        label: { ar: "وكالة حماية البيئة الأمريكية: أنظمة RO المنزلية (بالإنجليزية)", en: "US EPA WaterSense: Point-of-use reverse osmosis systems" },
        url: "https://www.epa.gov/watersense/point-use-reverse-osmosis-systems",
      },
    ],
    related: [
      { href: "/products/category/drinking-water", label: { ar: "أنظمة مياه الشرب", en: "Drinking-water systems" } },
      { href: "/guides/tds-in-drinking-water", label: { ar: "ما هو TDS؟", en: "What is TDS?" } },
      { href: "/maintenance", label: { ar: "صيانة الفلاتر", en: "Filter maintenance" } },
    ],
  },
];

export function getAllGuides(): Guide[] {
  return guides;
}

export function getGuideBySlug(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

export const guideSlugs = guides.map((g) => g.slug);
