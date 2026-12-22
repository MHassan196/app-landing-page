import { useState } from "react";
import { useTranslation } from "react-i18next";
import { socialRedirectUrls, urls } from "../../constants/urls";
import languages from "../../i18n/languages";
import { cx } from "../shared/cx";
import { Icon, Logo } from "../shared/icons";
import Reveal from "../shared/reveal";
import Globe from "./globe";
import LiveFeed from "./live-feed";
import "./footer.css";

const LINK_COLUMNS = [
  {
    title: "footer.product",
    links: [
      { label: "footer.productLinks.features", href: "#features" },
      { label: "footer.productLinks.cards", href: "#toolkit" },
      { label: "footer.productLinks.links", href: "#platform" },
      { label: "footer.productLinks.insights", href: urls.placeholder, isNew: true },
    ],
  },
  {
    title: "footer.company",
    links: [
      { label: "footer.companyLinks.team", href: urls.placeholder },
      { label: "footer.companyLinks.partners", href: urls.placeholder },
      { label: "footer.companyLinks.careers", href: urls.placeholder },
      { label: "footer.companyLinks.blog", href: urls.placeholder },
    ],
  },
  {
    title: "footer.resources",
    links: [
      { label: "footer.resourceLinks.faq", href: "#faq" },
      { label: "footer.resourceLinks.help", href: urls.placeholder },
      { label: "footer.resourceLinks.pricing", href: urls.placeholder },
      { label: "footer.resourceLinks.security", href: urls.placeholder },
    ],
  },
];

// Language names stay in their own language in both locales.
const LANGUAGE_OPTIONS = [
  { code: languages.english, name: "English" },
  { code: languages.spanish, name: "Español" },
];

function SocialLinks() {
  return (
    <div className="social">
      <a href={socialRedirectUrls.twitter} aria-label="X" target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z" />
        </svg>
      </a>
      <a href={socialRedirectUrls.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r=".5" fill="currentColor" />
        </svg>
      </a>
      <a href={socialRedirectUrls.facebook} aria-label="Facebook" target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M14 8.5V6.8c0-.8.5-1 .9-1H17V2h-3c-3.3 0-4 2.4-4 4v2.5H8V12h2v10h4V12h2.8l.4-3.5H14Z" />
        </svg>
      </a>
      <a href={socialRedirectUrls.linkedIn} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M4.5 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM3 9h3v12H3V9Zm6 0h3v1.7c.5-.9 1.7-2 3.6-2 3.6 0 4.4 2.3 4.4 5.4V21h-3v-6c0-1.5 0-3.3-2-3.3s-2.3 1.5-2.3 3.2V21H9V9Z" />
        </svg>
      </a>
    </div>
  );
}

function Newsletter() {
  const { t } = useTranslation();
  const [subscribed, setSubscribed] = useState(false);
  return (
    <form
      className="news"
      onSubmit={(event) => {
        event.preventDefault();
        setSubscribed(true);
      }}
    >
      <input type="email" required placeholder={t("footer.emailPlaceholder")} aria-label={t("footer.emailPlaceholder")} />
      <button className="btn">{subscribed ? t("footer.subscribed") : t("footer.subscribe")}</button>
    </form>
  );
}

export default function Footer() {
  const { t, i18n } = useTranslation();

  return (
    <footer>
      <div className="wrap">
        <div className="globe-row">
          <Reveal className="globe-txt" index={0}>
            <span className="label">
              <Icon name="i-globe" />
              {t("footer.label")}
            </span>
            <h2>{t("footer.title")}</h2>
            <p className="sub">{t("footer.sub")}</p>
            <LiveFeed />
          </Reveal>
          <Reveal className="globe-box" index={1}>
            <Globe />
          </Reveal>
        </div>

        <div className="fcols">
          <div>
            <Logo label={t("brand")} />
            <p>{t("footer.about")}</p>
            <SocialLinks />
          </div>
          {LINK_COLUMNS.map((column) => (
            <div key={column.title}>
              <h5>{t(column.title)}</h5>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>
                      {t(link.label)}
                      {link.isNew && <span className="new">{t("footer.newTag")}</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h5>{t("footer.updates")}</h5>
            <Newsletter />
            <div className="contact">
              <span>
                <Icon name="i-pin" />
                {t("footer.address")}
              </span>
              <span>
                <Icon name="i-phone" />
                {t("footer.phone")}
              </span>
              <span>
                <Icon name="i-mail" />
                {t("footer.email")}
              </span>
            </div>
          </div>
        </div>

        <div className="fbot">
          <span>
            {t("footer.copyright")}{" "}
            <a href={urls.dijinx} target="_blank" rel="noopener noreferrer">
              {t("footer.poweredBy")}
            </a>
            .
          </span>
          <div className="mid">
            <a href={urls.placeholder}>{t("footer.privacy")}</a>
            <a href={urls.placeholder}>{t("footer.terms")}</a>
          </div>
          <div className="lang" role="group" aria-label={t("footer.language")}>
            {LANGUAGE_OPTIONS.map(({ code, name }) => (
              <button
                key={code}
                lang={code}
                className={cx(i18n.resolvedLanguage === code && "on")}
                aria-pressed={i18n.resolvedLanguage === code}
                onClick={() => i18n.changeLanguage(code)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
