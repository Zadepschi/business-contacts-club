
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  Newspaper,
  Megaphone,
  Handshake,
  MessagesSquare,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import styles from "./page.module.css";

type Props = {
  params: Promise<{ locale: string }>;
};

const facebookGroupUrl =
  "https://www.facebook.com/groups/businesspartnersusa";

type Benefit = {
  icon: "news" | "megaphone" | "handshake" | "message";
  title: string;
  text: string;
};

const benefitIcons: Record<Benefit["icon"], LucideIcon> = {
  news: Newspaper,
  megaphone: Megaphone,
  handshake: Handshake,
  message: MessagesSquare,
};

function BenefitIcon({ name }: { name: Benefit["icon"] }) {
  const Icon = benefitIcons[name];

  return (
    <Icon
      size={34}
      strokeWidth={1.7}
      aria-hidden="true"
      className={styles.benefitIconSvg}
    />
  );
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "BusinessInAmerica",
  });

  const canonical =
    locale === "ru"
      ? "/ru/business-in-america"
      : "/business-in-america";

  return {
    title: t("metadataTitle"),
    description: t("metadataDescription"),
    alternates: {
      canonical,
      languages: {
        en: "/business-in-america",
        ru: "/ru/business-in-america",
      },
    },
    openGraph: {
      title: t("metadataTitle"),
      description: t("metadataDescription"),
      url: canonical,
      type: "website",
    },
  };
}

export default async function BusinessInAmericaPage({
  params,
}: Props) {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "BusinessInAmerica",
  });

  const benefits = t.raw("benefits") as Benefit[];
  const audienceItems = t.raw("audienceItems") as string[];

  return (
    <main className={styles.pageShell}>
      <header className={`container ${styles.pageHeading}`}>
        <p className={styles.eyebrow}>{t("eyebrow")}</p>
        <h1>{t("title")}</h1>
        <p className={styles.pageLead}>{t("lead")}</p>
      </header>

      <section className={`container ${styles.introSection}`}>
        <div className={styles.introContent}>
          <p className={styles.sectionEyebrow}>
            {t("introEyebrow")}
          </p>
          <h2>{t("introTitle")}</h2>
          <p>{t("introText")}</p>
        </div>
      </section>

      <section className={`container ${styles.benefitsSection}`}>
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.sectionEyebrow}>
              {t("benefitsEyebrow")}
            </p>
            <h2>{t("benefitsTitle")}</h2>
          </div>
          <p>{t("benefitsLead")}</p>
        </div>

        <div className={styles.benefitsGrid}>
          {benefits.map((benefit) => (
            <article
              className={styles.benefitCard}
              key={benefit.icon}
            >
              <span className={styles.benefitIcon}>
                <BenefitIcon name={benefit.icon} />
              </span>

              <div>
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.audienceBand}>
        <div className={`container ${styles.audienceInner}`}>
          <div>
            <p className={styles.sectionEyebrow}>
              {t("audienceEyebrow")}
            </p>
            <h2>{t("audienceTitle")}</h2>
            <p className={styles.audienceText}>
              {t("audienceText")}
            </p>
          </div>

          <ul className={styles.audienceList}>
            {audienceItems.map((item) => (
  <li key={item}>
    <span className={styles.audienceArrow} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M5 19L19 5M8 5H19V16"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
    {item}
  </li>
))}
          </ul>
        </div>
      </section>

      <section className={styles.noteBand}>
        <div className={`container ${styles.noteBandInner}`}>
          <span className={styles.noteMark} aria-hidden="true">
            “
          </span>
          <p>
            {t("quote")}
            <span
              className={styles.closingQuote}
              aria-hidden="true"
            >
              ”
            </span>
          </p>
        </div>
      </section>

      <section className={`container ${styles.ctaSection}`}>
        <div className={styles.ctaContent}>
          <p className={styles.sectionEyebrow}>
            {t("ctaEyebrow")}
          </p>
          <h2>{t("ctaTitle")}</h2>
          <p>{t("ctaText")}</p>
        </div>

        <a
          className={styles.joinButton}
          href={facebookGroupUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{t("ctaButton")}</span>

          <svg
            className={styles.arrowIcon}
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 19L19 5M8 5H19V16"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>

        <Link className={styles.backLink} href="/about">
          {t("backLabel")}{" "}
          <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  );
}
