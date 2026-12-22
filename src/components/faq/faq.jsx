import { useState } from "react";
import { useTranslation } from "react-i18next";
import { urls } from "../../constants/urls";
import { cx } from "../shared/cx";
import { Icon } from "../shared/icons";
import Reveal from "../shared/reveal";
import "./faq.css";

export default function Faq() {
  const { t } = useTranslation();
  const items = t("faq.items", { returnObjects: true });
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section" id="faq" style={{ paddingTop: 0 }}>
      <div className="wrap faq">
        <Reveal index={0}>
          <span className="label">
            <Icon name="i-chat" />
            {t("faq.label")}
          </span>
          <h2>{t("faq.title")}</h2>
          <div className="help">
            <span className="ic">
              <Icon name="i-chat" />
            </span>
            <div>
              <b>{t("faq.helpTitle")}</b>
              <span>{t("faq.helpBody")}</span>
              <br />
              <a href={urls.support}>
                {t("faq.helpLink")} <Icon name="i-arrow" />
              </a>
            </div>
          </div>
        </Reveal>
        <Reveal index={1}>
          {items.map((item, i) => {
            const isOpen = i === openIndex;
            return (
              <div className={cx("qa", isOpen && "open")} key={item.q}>
                <button
                  id={`faq-q-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-a-${i}`}
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                >
                  {item.q}
                  <svg className="i chev" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
                <div className="body" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
