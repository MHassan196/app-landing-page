import { useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { useTranslation } from "react-i18next";
import { urls } from "../../constants/urls";
import { cx } from "../shared/cx";
import { Logo } from "../shared/icons";
import "./nav.css";

const SECTIONS = ["features", "toolkit", "platform", "faq"];

export default function Nav() {
  const { t } = useTranslation();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 10));

  return (
    <nav className={cx(scrolled && "scrolled", open && "open")}>
      <div className="wrap">
        <Logo label={t("brand")} />
        <ul id="nav-menu">
          {SECTIONS.map((id) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)}>
                {t(`nav.${id}`)}
              </a>
            </li>
          ))}
        </ul>
        <div className="right">
          <a className="login" href={urls.login}>
            {t("nav.login")}
          </a>
          <a className="btn" href="#cta">
            {t("nav.cta")}
          </a>
          <button
            className="menu-btn"
            aria-label={t("nav.openMenu")}
            aria-expanded={open}
            aria-controls="nav-menu"
            onClick={() => setOpen((isOpen) => !isOpen)}
          >
            <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
