
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import styles from "./siteFooter.module.css";

const facebookUrl =
  process.env.NEXT_PUBLIC_FACEBOOK_GROUP_URL || "";

const privateClubUrl =
  process.env.NEXT_PUBLIC_PRIVATE_CLUB_URL || "";

function ArrowUpRight() {
  return (
    <svg
      className={styles.arrowIcon}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 19L19 5M8 5H19V16"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export async function SiteFooter() {
  const t = await getTranslations("Footer");
  const header = await getTranslations("Header");
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.main}>
          {/* BRAND */}
          <div className={styles.brand}>
            <Link
              href="/"
              className={styles.logoLink}
              aria-label={header("homeLabel")}
            >
              <Image
                src="/logo-club.png"
                alt=""
                width={84}
                height={84}
                className={styles.logo}
              />

              <span className={styles.divider} />

              <Image
                src="/Brooklyn.png"
                alt="Brooklyn Business Club Networking"
                width={260}
                height={80}
                priority
                className={styles.networkLogo}
              />
            </Link>

            <p className={styles.description}>
              {t("description")}
            </p>
          </div>

          {/* NAVIGATION */}
          <div className={styles.column}>
            <h3 className={styles.heading}>
              {t("navigation")}
            </h3>

            <Link href="/">
              {header("home")}
            </Link>

            <Link href="/about">
              {header("about")}
            </Link>

            <Link href="/join">
              {header("join")}
            </Link>

            <Link href="/contact">
              {header("contact")}
            </Link>
          </div>

          {/* COMMUNITY */}
         
{/* COMMUNITY */}
<div className={styles.column}>
  <h3 className={styles.heading}>
    {t("community")}
  </h3>

  <p>{t("tagline")}</p>

  <a
    href={facebookUrl}
    target="_blank"
    rel="noopener noreferrer"
    className={styles.facebook}
  >
    Public Facebook Group
    <ArrowUpRight />
  </a>

  {privateClubUrl && (
    <a
      href={privateClubUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.facebook}
    >
      Private Business Club
      <ArrowUpRight />
    </a>
  )}
</div>


         <div className={`${styles.column} ${styles.legalColumn}`}>
  <h3 className={styles.heading}>
    {t("legal")}
  </h3>

  <div className={styles.legalLinks}>
    <Link href="/terms-and-conditions">
      {t("terms")}
    </Link>

    <Link href="/privacy-policy">
      {t("privacyPolicy")}
    </Link>

    <Link href="/cookie-policy">
      {t("cookiePolicy")}
    </Link>

    <Link href="/community-guidelines">
      {t("communityGuidelines")}
    </Link>
  </div>
</div>
        </div>

        {/* BOTTOM */}
        <div className={styles.bottom}>
          <span>
            © {currentYear} Brooklyn Business Club.{" "}
            {t("copyright")}
          </span>

          <span className={styles.tagline}>
            {t("bottomTagline")}
          </span>
        </div>
      </div>
    </footer>
  );
}
