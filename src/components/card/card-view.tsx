"use client";

import Image from "next/image";
import { useState } from "react";
import { Globe, Mail, MessageCircle, Phone, RotateCw, UserPlus } from "lucide-react";
import { WaterSurface } from "@/components/site/water-surface";
import type { BusinessCard } from "@/config/cards";
import styles from "./card.module.css";

/**
 * Digital business card. Opens with water rising through the screen, a drop
 * landing, and the logo surfacing; tapping turns the card to the contact side.
 * With reduced motion the finished front is shown at once.
 */
export function CardView({ card }: { card: BusinessCard }) {
  const [back, setBack] = useState(false);
  const wa = `https://wa.me/${card.phone.replace(/\D/g, "")}`;
  const rows = [
    { Icon: Phone, label: "اتصال", text: card.phoneLabel, href: `tel:${card.phone}` },
    { Icon: MessageCircle, label: "واتساب", text: card.phoneLabel, href: wa },
    { Icon: Globe, label: "الموقع", text: card.website, href: `https://${card.website}` },
    { Icon: Mail, label: "البريد", text: card.email, href: `mailto:${card.email}` },
  ];

  return (
    <main className={styles.stage}>
      <h1 className="sr-only">{`${card.name.ar}، ${card.title.ar}، ${card.company.ar}`}</h1>

      <div className={styles.flipper} data-back={back}>
        {/* Front: logo and QR */}
        <section className={styles.face} inert={back} aria-label="الوجه الأمامي">
          <div className={styles.water}>
            <WaterSurface
              className={styles.surface}
              colors={["var(--sky)", "var(--naqi-blue)", "#12507f"]}
            />
            <div className={styles.depth} />
          </div>
          <WaterSurface
            className={styles.tide}
            colors={["var(--sky)", "var(--naqi-blue)", "#155e96"]}
          />
          <span aria-hidden className={styles.drop} />
          <span aria-hidden className={styles.ripple} />
          <span aria-hidden className={`${styles.ripple} ${styles.rippleLate}`} />
          <div className={styles.front}>
            <Image
              src="/brand/logo-v-white.svg"
              alt="نقي الرابية"
              width={280}
              height={264}
              unoptimized
              priority
              className={styles.logo}
            />
            <div className={styles.qr}>
              <Image src={card.qr} alt="رمز QR لهذه البطاقة" width={132} height={132} unoptimized />
            </div>
          </div>
        </section>

        {/* Back: contact details */}
        <section className={`${styles.face} ${styles.back}`} inert={!back} aria-label="بيانات التواصل">
          <div className={styles.details}>
            <Image src="/brand/logo-h-color.svg" alt="" width={170} height={50} unoptimized />
            <p className="mt-8 text-3xl font-bold text-navy">{card.name.ar}</p>
            <p className="mt-2 text-lg font-medium text-naqi-blue">{card.title.ar}</p>
            <p className="text-charcoal">{card.company.ar}</p>
            <ul className="mt-6">
              {rows.map(({ Icon, label, text, href }) => (
                <li key={label}>
                  <a href={href} className={styles.row}>
                    <Icon className="size-5 shrink-0 text-naqi-blue" aria-hidden />
                    <span className="sr-only">{label}</span>
                    <bdi dir="ltr" className="min-w-0 break-all">
                      {text}
                    </bdi>
                  </a>
                </li>
              ))}
            </ul>
            <a href={`/card/${card.slug}/vcard`} className={styles.save}>
              <UserPlus className="size-5" aria-hidden />
              حفظ جهة الاتصال
            </a>
          </div>
          <WaterSurface
            className="absolute inset-x-0 bottom-0 h-16"
            colors={["var(--blue-100)", "var(--sky)", "var(--naqi-blue)"]}
          />
        </section>
      </div>

      <button type="button" className={styles.flip} onClick={() => setBack((b) => !b)}>
        <RotateCw className="size-5" aria-hidden />
        {back ? "الوجه الأمامي" : "بيانات التواصل"}
      </button>
    </main>
  );
}
