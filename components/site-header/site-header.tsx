
"use client";

import { useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import styles from "./site-header.module.css";

export function SiteHeader() {
  const pathname = usePathname();
  const locale = useLocale();
  const t = useTranslations("Header");

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const nextLocale = locale === "en" ? "ru" : "en";
  const languageLabel = locale === "en" ? "RU" : "EN";

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const languageSwitcher = (
    <Link
      href={pathname}
      locale={nextLocale}
      className={styles.languageToggle}
      aria-label={
        locale === "en"
          ? "Switch to Russian"
          : "Switch to English"
      }
    >
      {languageLabel}
    </Link>
  );

  // Home убран: переход на главную выполняется через логотип.

  const navigationItems = [
  
    {
      href: "/business-in-america" as const,
      label: t("businessInAmerica"),
      active: pathname === "/business-in-america",
    },
      {
      href: "/about" as const,
      label: t("about"),
      active: pathname === "/about",
    },
    {
      href: "/join" as const,
      label: t("join"),
      active: pathname === "/join",
    },
    {
      href: "/contact" as const,
      label: t("contact"),
      active: pathname === "/contact",
    },
  ];

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        {/* BRAND */}

        <div className={styles.brandRow}>
          <Link
            className={styles.brand}
            href="/"
            aria-label={t("homeLabel")}
            onClick={closeMenu}
          >
            <Image
              src="/logo-club.png"
              alt=""
              width={130}
              height={90}
              priority
              className={styles.logo}
            />

            <span className={styles.divider} />

            <Image
              src="/Brooklyn.png"
              alt="Brooklyn Bridge Business Networking Club"
              width={260}
              height={80}
              priority
              className={styles.networkLogo}
            />
          </Link>

          {/* MOBILE CONTROLS */}

          <div className={styles.mobileControls}>
            <div className={styles.mobileLanguageSwitcher}>
              {languageSwitcher}
            </div>

            <button
              type="button"
              className={`${styles.menuToggle} ${
                isMenuOpen ? styles.menuToggleOpen : ""
              }`}
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label={
                isMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={isMenuOpen}
              aria-controls="main-navigation"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        {/* NAVIGATION */}

        <nav
          id="main-navigation"
          className={`${styles.nav} ${
            isMenuOpen ? styles.navOpen : ""
          }`}
          aria-label={t("navigationLabel")}
        >
          {navigationItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={item.active ? styles.active : ""}
              aria-current={item.active ? "page" : undefined}
              onClick={closeMenu}
            >
              <span>{item.label}</span>
            </Link>
          ))}

          <div className={styles.desktopLanguageSwitcher}>
            {languageSwitcher}
          </div>
        </nav>
      </div>
    </header>
  );
}
