import { Fragment, useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { useTranslation } from "react-i18next";
import { colors } from "../../theme/tokens";
import { cx } from "../shared/cx";
import { Icon } from "../shared/icons";
import Reveal from "../shared/reveal";
import "./platform.css";

const TYPE_MS = 45;
const PAY_DELAY_MS = 1200;
const RESTART_MS = 3500;

// Demo phases: the link is being typed, the customer is paying, the money arrived.
const TYPING = 0;
const PAYING = 1;
const PAID = 2;

const STEP_ICONS = ["i-link", "i-user", "i-wallet"];
const MODES = [
  { id: "link", icon: "i-link" },
  { id: "store", icon: "i-store" },
];

// Types the payment URL, then flips Waiting -> Paid, then starts over.
// Runs only while the request box is on screen.
function usePaymentDemo(url, isRunning) {
  const [typed, setTyped] = useState(0);
  const [phase, setPhase] = useState(TYPING);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (!isRunning) return;
    let timer;
    let count = 0;
    setTyped(0);
    setPhase(TYPING);

    const type = () => {
      count += 1;
      setTyped(count);
      if (count < url.length) {
        timer = setTimeout(type, TYPE_MS);
        return;
      }
      setPhase(PAYING);
      timer = setTimeout(() => {
        setPhase(PAID);
        timer = setTimeout(() => setCycle((c) => c + 1), RESTART_MS);
      }, PAY_DELAY_MS);
    };
    type();
    return () => clearTimeout(timer);
  }, [url, isRunning, cycle]);

  return { typedText: url.slice(0, typed), phase };
}

function MethodIcons() {
  return (
    <b className="methods">
      <svg width="30" height="20" viewBox="0 0 30 20" aria-hidden="true">
        <rect width="30" height="20" rx="4" fill={colors.darkLine2} />
        <circle cx="12" cy="10" r="5" fill={colors.coral} />
        <circle cx="18" cy="10" r="5" fill={colors.amber} fillOpacity=".9" />
      </svg>
      <svg width="30" height="20" viewBox="0 0 30 20" aria-hidden="true">
        <rect width="30" height="20" rx="4" fill={colors.darkLine2} />
        <path d="M8 13 10.5 7h2L10 13H8Zm5 0 2-6h2l-2 6h-2Zm4.5 0L20 7h2l-2.5 6h-2Z" fill="#fff" />
      </svg>
      <svg width="30" height="20" viewBox="0 0 30 20" aria-hidden="true">
        <rect width="30" height="20" rx="4" fill={colors.darkLine2} />
        <path d="M8 7h14M8 10h10M8 13h6" stroke={colors.darkMuted} strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </b>
  );
}

export default function Platform() {
  const { t } = useTranslation();
  const [mode, setMode] = useState("link");
  const boxRef = useRef(null);
  const boxInView = useInView(boxRef, { amount: 0.4 });
  const demo = t(`platform.demo.${mode}`, { returnObjects: true });
  const { typedText, phase } = usePaymentDemo(demo.url, boxInView);
  const steps = t("platform.steps", { returnObjects: true });
  const isPaid = phase === PAID;

  return (
    <section className="section dark" id="platform">
      <svg className="bgwaves" viewBox="0 0 1440 800" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-50 600 C 300 450, 600 750, 900 560 S 1300 380, 1500 480" />
        <path d="M-50 630 C 300 480, 600 780, 900 590 S 1300 410, 1500 510" />
        <path d="M-50 660 C 300 510, 600 810, 900 620 S 1300 440, 1500 540" />
        <path d="M-50 690 C 300 540, 600 840, 900 650 S 1300 470, 1500 570" />
      </svg>
      <div className="wrap plat">
        <Reveal index={0}>
          <span className="label">
            <Icon name="i-link" />
            {t("platform.label")}
          </span>
          <h2>{t("platform.title")}</h2>
          <p className="sub">{t("platform.sub")}</p>
          <div className="how">
            {steps.map((label, i) => (
              <Fragment key={label}>
                {i > 0 && (
                  <svg className="link" aria-hidden="true">
                    <line x1="0" y1="1" x2="100%" y2="1" />
                  </svg>
                )}
                <div className={cx("st", i <= phase && "on")}>
                  <span>
                    <Icon name={STEP_ICONS[i]} />
                  </span>
                  {label}
                </div>
              </Fragment>
            ))}
          </div>
          <div className="tabs">
            {MODES.map(({ id, icon }) => (
              <button key={id} className={cx(mode === id && "on")} aria-pressed={mode === id} onClick={() => setMode(id)}>
                <Icon name={icon} />
                {t(`platform.tabs.${id}`)}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal className="box" index={1} ref={boxRef}>
          <div className="head2">
            <span className="av">
              <Icon name="i-receipt" />
            </span>
            <div>
              <b>{demo.who}</b>
              <small>{t("platform.request")}</small>
            </div>
          </div>
          <div className="r">
            <span>{t("platform.amount")}</span>
            <b>$560.00</b>
          </div>
          <div className="r">
            <span>{t("platform.methods")}</span>
            <MethodIcons />
          </div>
          <div className="url">
            <Icon name="i-link" />
            <span>{typedText}</span>
            <span className="caret" />
          </div>
          <div className="status">
            <span className={cx("chip", isPaid && "paid")} aria-live="polite">
              <i />
              {isPaid ? t("platform.paid") : t("platform.waiting")}
            </span>
            <span className="secure">
              <Icon name="i-lock" />
              {t("platform.secure")}
            </span>
          </div>
          <svg className={cx("confetti", isPaid && "go")} viewBox="0 0 60 60" aria-hidden="true">
            <circle cx="30" cy="30" r="4" />
          </svg>
        </Reveal>
      </div>
    </section>
  );
}
