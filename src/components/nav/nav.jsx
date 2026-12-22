import { useEffect, useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { useTranslation } from "react-i18next";
import { urls } from "../../constants/urls";
import { cx } from "../shared/cx";
import { Icon, Logo } from "../shared/icons";
import "./nav.css";

const SECTIONS = ["features", "toolkit", "platform", "faq"];
// Keep in sync with the breakpoint in nav.css.
const DESKTOP_QUERY = "(min-width: 861px)";

export default function Nav() {
  const { t } = useTranslation();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 10));

  useEffect(() => {
    if (!open) return;

    const close = () => setOpen(false);
    const onKey = (e) => e.key === "Escape" && close();
    const desktop = window.matchMedia(DESKTOP_QUERY);

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <nav className={cx(scrolled && "scrolled", open && "open")}>
      <div className="wrap">
        <Logo label={t("brand")} />
        <ul className="links">
          {SECTIONS.map((id) => (
            <li key={id}>
              <a href={`#${id}`}>{t(`nav.${id}`)}</a>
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
            aria-label={t(open ? "nav.closeMenu" : "nav.openMenu")}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((isOpen) => !isOpen)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="mobile-menu" aria-hidden={!open} inert={open ? undefined : ""}>
        <ul>
          {SECTIONS.map((id, index) => (
            <li key={id} style={{ "--i": index }}>
              <a href={`#${id}`} onClick={close}>
                <span className="num">{String(index + 1).padStart(2, "0")}</span>
                {t(`nav.${id}`)}
                <Icon name="i-arrow" />
              </a>
            </li>
          ))}
        </ul>
        <div className="actions" style={{ "--i": SECTIONS.length }}>
          <a className="btn ghost" href={urls.login} onClick={close}>
            {t("nav.login")}
          </a>
          <a className="btn" href="#cta" onClick={close}>
            {t("nav.cta")}
          </a>
        </div>
      </div>
    </nav>
  );
}
