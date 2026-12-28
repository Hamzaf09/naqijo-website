import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { GoogleLocalLinks } from "@/components/site/google-local-links";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { requireLocale } from "@/i18n/routing";
import { Container, Section } from "@/ui/container";
import { Display, Lead } from "@/ui/typography";
import { Eyebrow } from "@/components/site/eyebrow";
import { RequestFlow } from "@/components/site/request-flow";
import { Reveal } from "@/components/motion/reveal";
import { getSettings } from "@/data/settings";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: requestedLocale } = await params;
  const locale = requireLocale(requestedLocale);
  const meta = {
    ar: {
      title: "تواصل معنا — استشارة مجانية",
      description:
        "تواصل مع نقي الرابية للمياه والطاقة أو احجز استشارة مجانية لحلول فلترة وتنقية المياه في عمّان والأردن. هاتف: +962 79 290 0008.",
    },
    en: {
      title: "Contact Us — Free Consultation",
      description:
        "Contact Naqi Al Rabia Water & Energy or book a free consultation for water filtration and purification solutions in Amman and Jordan. Phone: +962 79 290 0008.",
    },
  }[locale];
  return pageMetadata({ locale, path: "/contact", title: meta.title, description: meta.description });
}

const dicts = {
  ar: {
    eyebrow: "تواصل معنا",
    title: "لنبدأ رحلة بيتك.",
    lead: "أخبرنا بما تحتاجه، وسيتواصل معك فريقنا الهندسي مباشرةً عبر واتساب أو البريد — دون التزام.",
    detailsTitle: "معلومات التواصل",
    addressLabel: "العنوان",
    phoneLabel: "الهاتف",
    consultationLabel: "رقم الاستشارة",
    officeLabel: "رقم المكتب",
    emailLabel: "البريد",
    hoursLabel: "أوقات الخدمة",
    flow: {
      steps: ["نوع الطلب", "معلومات العقار", "معلوماتك"],
      intentLabel: "ما الذي تحتاجه؟",
      intents: [
        { value: "purchase", t: "شراء وتركيب", d: "نظام مياه أو طاقة أو تشطيب جديد." },
        { value: "maintenance", t: "صيانة", d: "صيانة أو دعم لنظامٍ قائم." },
        { value: "consultation", t: "استشارة هندسية", d: "رأيٌ هندسي قبل القرار." },
      ],
      propTypeLabel: "نوع العقار",
      propTypes: [
        { value: "villa", label: "فيلا" },
        { value: "apartment", label: "شقة" },
        { value: "commercial", label: "مبنى تجاري" },
        { value: "restaurant", label: "مطعم" },
        { value: "office", label: "مكتب" },
      ],
      cityLabel: "المدينة / المنطقة",
      cityPlaceholder: "عمّان، خلدا…",
      notesLabel: "تفاصيل إضافية",
      notesPlaceholder: "أخبرنا عن احتياجك…",
      nameLabel: "الاسم الكامل",
      namePlaceholder: "مثال: أحمد الخطيب",
      phoneLabel: "رقم الهاتف",
      emailLabel: "البريد الإلكتروني",
      emailOptional: "(اختياري)",
      back: "رجوع",
      next: "التالي",
      finishTitle: "جاهز للإرسال؟",
      finishHint: "أرسل طلبك وسيصل فريقنا مباشرةً، أو تابع عبر واتساب أو البريد.",
      whatsapp: "المتابعة عبر واتساب",
      email: "المتابعة عبر البريد",
      required: "هذا الحقل مطلوب",
      invalidEmail: "يرجى إدخال بريد إلكتروني صحيح",
      successTitle: "تم استلام طلب استشارتك",
      successBody: "سيتواصل معك أحد مهندسينا في أقرب وقت.",
      continueWhatsapp: "المتابعة إلى واتساب",
      returnHome: "العودة إلى الرئيسية",
      send: "إرسال الطلب",
      sending: "جارٍ الإرسال…",
      sendFailed: "لم يصل طلبك. حاول مرة أخرى أو تابع عبر واتساب.",
      tooMany: "أرسلت عدة طلبات خلال وقت قصير. حاول بعد قليل أو تابع عبر واتساب.",
    },
  },
  en: {
    eyebrow: "Contact us",
    title: "Let's begin your home's journey.",
    lead: "Tell us what you need, and our engineering team will follow up directly via WhatsApp or email — with no obligation.",
    detailsTitle: "Contact details",
    addressLabel: "Address",
    phoneLabel: "Phone",
    consultationLabel: "Primary consultation",
    officeLabel: "Secondary office",
    emailLabel: "Email",
    hoursLabel: "Service hours",
    flow: {
      steps: ["Request type", "Property info", "Your details"],
      intentLabel: "What do you need?",
      intents: [
        { value: "purchase", t: "Purchase & install", d: "A new water, energy or finishing system." },
        { value: "maintenance", t: "Maintenance", d: "Service or support for an existing system." },
        { value: "consultation", t: "Consultation", d: "Engineering advice before you decide." },
      ],
      propTypeLabel: "Property type",
      propTypes: [
        { value: "villa", label: "Villa" },
        { value: "apartment", label: "Apartment" },
        { value: "commercial", label: "Commercial building" },
        { value: "restaurant", label: "Restaurant" },
        { value: "office", label: "Office" },
      ],
      cityLabel: "City / area",
      cityPlaceholder: "Amman, Khalda…",
      notesLabel: "Additional details",
      notesPlaceholder: "Tell us about your need…",
      nameLabel: "Full name",
      namePlaceholder: "e.g. Ahmad Al-Khatib",
      phoneLabel: "Phone number",
      emailLabel: "Email",
      emailOptional: "(optional)",
      back: "Back",
      next: "Next",
      finishTitle: "Ready to send?",
      finishHint: "Send your request straight to our team, or continue via WhatsApp or email.",
      whatsapp: "Continue via WhatsApp",
      email: "Continue via Email",
      required: "This field is required",
      invalidEmail: "Please enter a valid email",
      successTitle: "Your consultation request has been received",
      successBody: "One of our engineers will contact you shortly.",
      continueWhatsapp: "Continue to WhatsApp",
      returnHome: "Return to Homepage",
      send: "Send request",
      sending: "Sending…",
      sendFailed: "Your request was not sent. Try again or continue via WhatsApp.",
      tooMany: "You have sent several requests in a short time. Try again shortly or continue via WhatsApp.",
    },
  },
};

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: requestedLocale } = await params;
  const locale = requireLocale(requestedLocale);
  setRequestLocale(locale);
  const d = dicts[locale];
  const settings = await getSettings();

  return (
    <Section className="pt-16 sm:pt-20">
      <Container>
        <div className="max-w-3xl">
          <Reveal>
            <Eyebrow>{d.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <Display className="mt-7">{d.title}</Display>
          </Reveal>
          <Reveal delay={0.1}>
            <Lead className="mt-8 max-w-[54ch]">{d.lead}</Lead>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          {/* Details */}
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
                {d.detailsTitle}
              </h2>
              {/* Phone/email values stay dir="ltr" so the digit groups keep their
                  order; rtl:text-right lines them up with the Arabic labels. */}
              <dl className="mt-8 space-y-8">
                <div>
                  <dt className="text-sm text-fg-subtle">{d.addressLabel}</dt>
                  <dd className="mt-2 leading-relaxed text-fg">{settings.address[locale]}</dd>
                </div>
                <div>
                  <dt className="text-sm text-fg-subtle">{d.consultationLabel}</dt>
                  <dd className="mt-2 rtl:text-right" dir="ltr">
                    <a href={`tel:${settings.phones[0]}`} className="text-fg hover:text-primary">
                      {settings.phones[0]?.replace("+962", "+962 ")}
                    </a>
                  </dd>
                </div>
                {settings.phones[1] ? (
                  <div>
                    <dt className="text-sm text-fg-subtle">{d.officeLabel}</dt>
                    <dd className="mt-2 rtl:text-right" dir="ltr">
                      <a href={`tel:${settings.phones[1]}`} className="text-fg hover:text-primary">
                        {settings.phones[1].replace("+962", "+962 ")}
                      </a>
                    </dd>
                  </div>
                ) : null}
                <div>
                  <dt className="text-sm text-fg-subtle">{d.emailLabel}</dt>
                  <dd className="mt-2 rtl:text-right" dir="ltr">
                    <a href={`mailto:${settings.email}`} className="text-fg hover:text-primary">
                      {settings.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-fg-subtle">{d.hoursLabel}</dt>
                  <dd className="mt-2 text-fg">{settings.workingHours[locale]}</dd>
                </div>
              </dl>
              <ul className="mt-8 flex flex-col gap-2 text-[1.02rem]">
                <li>
                  <Link href="/water-filters-amman" className="font-medium text-primary hover:text-[var(--primary-hover)]">
                    {locale === "ar" ? "فلاتر ومعالجة المياه في عمّان ←" : "Water filters & treatment in Amman →"}
                  </Link>
                </li>
                <li>
                  <Link href="/consultation" className="font-medium text-primary hover:text-[var(--primary-hover)]">
                    {locale === "ar" ? "احجز استشارة هندسية مجانية ←" : "Book a free engineering consultation →"}
                  </Link>
                </li>
                <li>
                  <Link href="/services/water" className="font-medium text-primary hover:text-[var(--primary-hover)]">
                    {locale === "ar" ? "تصفّح حلول المياه ←" : "Explore our water solutions →"}
                  </Link>
                </li>
              </ul>
              {/* Renders only if a verified Google Maps/review link is configured. */}
              <GoogleLocalLinks locale={locale} className="mt-6" />
            </div>
          </Reveal>

          {/* Flow */}
          <Reveal delay={0.05}>
            <RequestFlow
              dict={d.flow}
              locale={locale}
              contact={{
                whatsapp: settings.whatsapp,
                email: settings.email,
                brandName: settings.siteName[locale],
              }}
            />
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
