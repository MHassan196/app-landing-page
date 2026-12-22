import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useTranslation } from "react-i18next";
import { assetImages } from "../../constants/assets";
import { colors, ease } from "../../theme/tokens";
import CountUp from "../shared/count-up";
import { Icon } from "../shared/icons";
import StoreButtons from "../shared/store-buttons";
import "./hero.css";

// Load sequence: copy rises in first, then the phone, then the UI cards.
const rise = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease, delay },
});

const slideIn = (fromX, delay) => ({
  initial: { opacity: 0, x: fromX },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 1, ease, delay },
});

const fadeIn = (delay) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.9, ease, delay },
});

const DECO = [
  { className: "deco d1", icon: "i-receipt", delay: 0.6 },
  { className: "deco d2", icon: "i-coin", delay: 0.7 },
  { className: "deco d3", icon: "i-shield", delay: 0.8 },
  { className: "deco d4", icon: "i-globe", delay: 0.9 },
];

// Connector paths from the UI cards to the phone. `reverse` dots travel phone -> card.
const WIRES = [
  { id: "hero-w1", d: "M350 150 C 430 150, 440 230, 515 240", dur: "3s", begin: "2s" },
  { id: "hero-w2", d: "M310 450 C 400 450, 430 380, 515 380", dur: "3.4s", begin: "2.4s" },
  { id: "hero-w3", d: "M830 160 C 760 160, 740 220, 690 230", dur: "3.2s", begin: "2.2s", reverse: true },
  { id: "hero-w4", d: "M860 350 C 780 350, 760 330, 690 330", dur: "3.6s", begin: "2.6s", reverse: true },
];

function Wires() {
  const reduceMotion = useReducedMotion();
  return (
    <svg className="wires" viewBox="0 0 1180 580" preserveAspectRatio="none" aria-hidden="true">
      {WIRES.map((w) => (
        <path key={w.id} id={w.id} d={w.d} />
      ))}
      {!reduceMotion &&
        WIRES.map((w) => (
          <circle key={w.id} r="4" fill={colors.coral}>
            <animateMotion
              dur={w.dur}
              begin={w.begin}
              repeatCount="indefinite"
              {...(w.reverse && { keyPoints: "1;0", keyTimes: "0;1", calcMode: "linear" })}
            >
              <mpath href={`#${w.id}`} />
            </animateMotion>
          </circle>
        ))}
    </svg>
  );
}

function Rings() {
  return (
    <svg className="rings" viewBox="0 0 1100 1100" aria-hidden="true">
      <circle cx="550" cy="550" r="250" />
      <circle cx="550" cy="550" r="360" />
      <circle cx="550" cy="550" r="470" />
      <g className="spin">
        <circle cx="550" cy="550" r="415" strokeDasharray="2 10" strokeWidth="2" />
        <circle cx="550" cy="135" r="6" fill="#fff" stroke="none" />
        <circle cx="965" cy="550" r="4" fill="#fff" stroke="none" />
        <circle cx="257" cy="843" r="5" fill="#fff" stroke="none" />
      </g>
    </svg>
  );
}

export default function Hero() {
  const { t } = useTranslation();
  const { scrollY } = useScroll();
  const stageScale = useTransform(scrollY, [0, 500], [0.96, 1]);
  const phoneLift = useTransform(scrollY, [0, 500], [0, 60]);

  return (
    <header className="hero" id="top">
      <svg className="hero-grid" aria-hidden="true">
        <defs>
          <pattern id="hero-grid" width="56" height="56" patternUnits="userSpaceOnUse">
            <path d="M56 0H0V56" fill="none" stroke="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-grid)" />
      </svg>
      {DECO.map((d) => (
        <motion.span key={d.icon} className={d.className} aria-hidden="true" {...fadeIn(d.delay)}>
          <Icon name={d.icon} />
        </motion.span>
      ))}

      <div className="wrap">
        <motion.a className="badge" href="#features" {...rise(0.05)}>
          <b>
            <Icon name="i-spark" />
            {t("hero.badgeTag")}
          </b>
          {t("hero.badge")}
          <Icon name="i-arrow" />
        </motion.a>
        <motion.h1 {...rise(0.12)}>
          {t("hero.title")}{" "}
          <span className="mark">
            {t("hero.titleMark")}
            <svg viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true">
              <path d="M3 12 C 70 3, 160 3, 297 9" />
            </svg>
          </span>
        </motion.h1>
        <motion.p className="sub" {...rise(0.2)}>
          {t("hero.sub")}
        </motion.p>
        <motion.div className="ctas" {...rise(0.28)}>
          <StoreButtons />
        </motion.div>
        <motion.div className="trust" {...rise(0.36)}>
          <span>
            <span className="avatars">
              <img src={assetImages.user1} alt="" />
              <img src={assetImages.user2} alt="" />
              <img src={assetImages.user3} alt="" />
            </span>
            {t("hero.rating")}
          </span>
          <span>
            <Icon name="i-shield" />
            {t("hero.security")}
          </span>
          <span>
            <Icon name="i-lock" />
            {t("hero.encryption")}
          </span>
        </motion.div>

        <motion.div className="stage-wrap" {...rise(0.4)}>
          <motion.div className="stage" style={{ scale: stageScale }}>
            <Rings />
            <Wires />
            <motion.img
              className="phone"
              src={assetImages.appHero}
              alt={t("hero.phoneAlt")}
              style={{ x: "-44%", marginBottom: phoneLift }}
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.3, ease, delay: 0.5 }}
            />

            <motion.div className="ui left" {...slideIn(-30, 1)}>
              <div className="top">
                <div className="t">{t("hero.balance")}</div>
                <span className="tag">
                  <Icon name="i-wallet" />
                </span>
              </div>
              <CountUp className="v" value={48290} prefix="$" delay={1100} immediate />
              <div className="delta">
                <Icon name="i-up" />
                {t("hero.balanceDelta")}
              </div>
              <svg className="chart" viewBox="0 0 240 64" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="hero-chart-fill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor={colors.coral} stopOpacity=".2" />
                    <stop offset="1" stopColor={colors.coral} stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path className="ar" fill="url(#hero-chart-fill)" d="M0 52 C30 48 45 30 70 36 S110 56 140 34 S200 10 240 8 V64 H0Z" />
                <path className="ln" d="M0 52 C30 48 45 30 70 36 S110 56 140 34 S200 10 240 8" />
              </svg>
            </motion.div>

            <motion.div className="ui left2" {...slideIn(-30, 1.2)}>
              <div className="donut">
                <svg viewBox="0 0 64 64" aria-hidden="true">
                  <circle cx="32" cy="32" r="25" stroke="#f0efed" />
                  <circle className="seg" cx="32" cy="32" r="25" stroke={colors.coral} />
                </svg>
                <div>
                  <div className="t">{t("hero.budget")}</div>
                  <div className="used">{t("hero.budgetUsed")}</div>
                </div>
              </div>
            </motion.div>

            <motion.div className="ui right" {...slideIn(30, 1.1)}>
              <div className="row">
                <img src={assetImages.user2} alt="" />
                <div className="grow">
                  <div className="name">{t("hero.paymentFrom")}</div>
                  <div className="t">{t("hero.paymentReceived")}</div>
                </div>
                <div className="amt plus">+$560</div>
              </div>
            </motion.div>

            <motion.div className="ui right2" {...slideIn(30, 1.3)}>
              <div className="row">
                <span className="tag">
                  <Icon name="i-receipt" />
                </span>
                <div className="grow">
                  <div className="name">{t("hero.invoice")}</div>
                  <div className="t">{t("hero.invoiceDue")}</div>
                </div>
                <span className="pill">
                  <Icon name="i-tick" />
                  {t("hero.paid")}
                </span>
              </div>
              <div className="progress">
                <motion.i
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1.4, ease, delay: 1.8 }}
                />
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </header>
  );
}
