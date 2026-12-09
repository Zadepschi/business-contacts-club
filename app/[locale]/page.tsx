
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import styles from "./page.module.css";

// FACEBOOK LINKS — ENV
const businessGroupUrl =
  process.env.NEXT_PUBLIC_FACEBOOK_GROUP_URL || "";

const brooklynClubUrl =
  process.env.NEXT_PUBLIC_PRIVATE_CLUB_URL || "";

type PageProps = {
  params: Promise<{ locale: string }>;
};

// SEO METADATA
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "en" | "ru")) {
    notFound();
  }

  const t = await getTranslations({
    locale,
    namespace: "Metadata",
  });

  const title = t("home.title");
  const description = t("home.description");
  const canonical = locale === "en" ? "/" : "/ru";

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: "/",
        ru: "/ru",
      },
    },
    openGraph: {
      type: "website",
      siteName: "Brooklyn Business Club",
      title,
      description,
      locale: locale === "ru" ? "ru_RU" : "en_US",
      url: canonical,
      images: [
        {
          url: "/BBCbot.jpg",
          width: 1200,
          height: 630,
          alt: "Brooklyn Business Club",
        },
      ],
    },
  };
}

// ARROW UP RIGHT
function ArrowUpRight() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 19L19 5M8 5H19V16"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// COMMUNITY ICON
function CommunityIcon() {
  return (
    <svg
      viewBox="0 0 80 70"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="40" cy="16" r="10" />
      <circle cx="14" cy="24" r="8" />
      <circle cx="66" cy="24" r="8" />
      <path d="M20 61V55C20 44 29 36 40 36C51 36 60 44 60 55V61" />
      <path d="M2 58V52C2 43 8 36 17 35" />
      <path d="M78 58V52C78 43 72 36 63 35" />
    </svg>
  );
}

// DIAMOND ICON
function DiamondIcon() {
  return (
    <svg
      viewBox="0 0 80 70"
      fill="none"
      aria-hidden="true"
    >
      <path d="M15 8H65L77 25L40 65L3 25L15 8Z" />
      <path d="M3 25H77M15 8L26 25L40 65L54 25L65 8" />
    </svg>
  );
}

// LOCK ICON
function LockIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
    >
      <rect x="3" y="8" width="12" height="9" rx="1.5" />
      <path d="M5.5 8V5.5A3.5 3.5 0 0 1 12.5 5.5V8" />
      <circle cx="9" cy="12" r="1" />
    </svg>
  );
}

// HOME PAGE
export default async function HomePage() {
  const t = await getTranslations("Home");

  return (
    <>
      {/* HERO + COMMUNITIES */}

      <section className={styles.hero}>
        <div className={styles.heroBackground} />
        <div className={styles.heroOverlay} />

        <div className={`container ${styles.heroContainer}`}>

          {/* HERO INTRO */}

          <div className={styles.heroIntro}>
            <p className={styles.eyebrow}>
              {t("eyebrow")}
            </p>

            <h1>
              {t("title")}
              <span>{t("subtitle")}</span>
            </h1>

            <p className={styles.heroLead}>
              {t("lead")}
            </p>

            <div className={styles.heroAccent} />
          </div>

          {/* COMMUNITY CARDS */}

          <div
            className={styles.communityGrid}
            id="communities"
          >

            {/* PUBLIC FACEBOOK GROUP */}

            <article className={styles.communityCard}>
              <div className={styles.cardBackgroundOpen} />

              <div className={styles.cardContent}>

                <div className={styles.cardHeader}>
                  <div className={styles.cardIcon}>
                    <CommunityIcon />
                  </div>

                  <div className={styles.cardHeading}>
                    <h2>
                      {t("communities.open.title")}
                    </h2>

                    <span className={styles.cardBadge}>
                      {t("communities.open.subtitle")}
                    </span>
                  </div>
                </div>

                <div className={styles.cardDescription}>
                  <p>
                    {t("communities.open.text")}
                  </p>

                  <p>
                    {t("communities.open.details")}
                  </p>
                </div>

                {businessGroupUrl ? (
                  <a
                    href={businessGroupUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.cardButton}
                  >
                    <span>
                      {t("communities.open.button")}
                    </span>

                    <ArrowUpRight />
                  </a>
                ) : (
                  <span
                    className={styles.cardButton}
                    aria-disabled="true"
                  >
                    <span>
                      {t("communities.open.button")}
                    </span>

                    <ArrowUpRight />
                  </span>
                )}

              </div>
            </article>

            {/* PRIVATE BUSINESS CLUB */}

            <article
              className={`${styles.communityCard} ${styles.privateCard}`}
            >
              <div className={styles.cardBackgroundClub} />

              <div className={styles.cardContent}>

                <div className={styles.cardHeader}>
                  <div className={styles.cardIcon}>
                    <DiamondIcon />
                  </div>

                  <div className={styles.cardHeading}>
                    <h2>
                      {t("communities.club.title")}
                    </h2>

                    <span className={styles.cardBadge}>
                      <LockIcon />
                      {t("communities.club.subtitle")}
                    </span>
                  </div>
                </div>

                <div className={styles.cardDescription}>
                  <p>
                    {t("communities.club.text")}
                  </p>

                  <p>
                    {t("communities.club.details")}
                  </p>
                </div>

                {brooklynClubUrl ? (
                  <a
                    href={brooklynClubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.cardButton}
                  >
                    <span>
                      {t("communities.club.button")}
                    </span>

                    <ArrowUpRight />
                  </a>
                ) : (
                  <span
                    className={styles.cardButton}
                    aria-disabled="true"
                  >
                    <span>
                      {t("communities.club.button")}
                    </span>

                    <ArrowUpRight />
                  </span>
                )}

              </div>
            </article>

          </div>

          {/* HERO BOTTOM */}

          <div className={styles.heroBottom}>
            <span />

            <p>
              {t("heroNote")}
            </p>

            <span />
          </div>

        </div>
      </section>

      {/* BENEFITS */}

      <section className={styles.benefits}>
        <div className="container">

          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>
              {t("benefits.eyebrow")}
            </p>

            <h2>
              {t("benefits.title")}
            </h2>
          </div>

          <div className={styles.benefitsGrid}>

            {/* CONNECTIONS */}

            <article className={styles.feature}>
              <span className={styles.featureIcon}>
                <svg
                  className={styles.featureArrowSvg}
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M5 19L19 5M8 5H19V16"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>

              <h3>
                {t("benefits.connections.title")}
              </h3>

              <p>
                {t("benefits.connections.text")}
              </p>
            </article>

            {/* EXPERIENCE */}

            <article className={styles.feature}>
              <span className={styles.featureIcon}>
                ◇
              </span>

              <h3>
                {t("benefits.experience.title")}
              </h3>

              <p>
                {t("benefits.experience.text")}
              </p>
            </article>

            {/* OPPORTUNITIES */}

            <article className={styles.feature}>
              <span className={styles.featureIcon}>
                ∞
              </span>

              <h3>
                {t("benefits.opportunities.title")}
              </h3>

              <p>
                {t("benefits.opportunities.text")}
              </p>
            </article>

          </div>
        </div>
      </section>

      {/* FINAL SECTION */}

      <section className={styles.finalSection}>
        <div className={`container ${styles.finalContent}`}>

          <p className={styles.eyebrow}>
            {t("final.eyebrow")}
          </p>

          <h2>
            {t("final.title")}
          </h2>

          <p>
            {t("final.text")}
          </p>

          <p className={styles.finalLead}>
            {t("final.lead")}
          </p>

          {/* FINAL ACTIONS */}

          <div className={styles.actions}>

            {businessGroupUrl ? (
              <a
                href={businessGroupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.cardButton}
              >
                {t("communities.open.button")}
                <ArrowUpRight />
              </a>
            ) : (
              <span
                className={styles.cardButton}
                aria-disabled="true"
              >
                {t("communities.open.button")}
                <ArrowUpRight />
              </span>
            )}

            {brooklynClubUrl ? (
              <a
                href={brooklynClubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.secondaryButton}
              >
                {t("final.clubButton")}
                <ArrowUpRight />
              </a>
            ) : (
              <span
                className={styles.secondaryButton}
                aria-disabled="true"
              >
                {t("final.clubButton")}
                <ArrowUpRight />
              </span>
            )}

          </div>
        </div>
      </section>
    </>
  );
}
