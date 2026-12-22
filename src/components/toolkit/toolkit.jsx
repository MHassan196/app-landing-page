import { useReducedMotion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { assetImages } from "../../constants/assets";
import { colors } from "../../theme/tokens";
import CountUp from "../shared/count-up";
import { Icon } from "../shared/icons";
import Reveal from "../shared/reveal";
import "./toolkit.css";

function TileHead({ icon, title, body }) {
  return (
    <>
      <div className="ic">
        <Icon name={icon} />
      </div>
      <h4>{title}</h4>
      <p>{body}</p>
    </>
  );
}

function CardStack() {
  return (
    <div className="cards" aria-hidden="true">
      <div className="cc">
        <div className="top"><b>FinFast</b></div>
        <span>•••• 4021</span>
      </div>
      <div className="cc">
        <div className="top"><b>FinFast</b></div>
        <span>•••• 7718</span>
      </div>
      <div className="cc">
        <svg className="wave" viewBox="0 0 200 120">
          <g fill="none" stroke="#fff">
            <path d="M0 100 Q50 40 100 80 T200 50" />
            <path d="M0 115 Q50 55 100 95 T200 65" />
            <path d="M0 85 Q50 25 100 65 T200 35" />
          </g>
        </svg>
        <div className="top">
          <b>FinFast</b>
          <svg className="chipsvg" viewBox="0 0 34 26">
            <rect x=".5" y=".5" width="33" height="25" rx="5" fill="#d9b56b" stroke="#b8933f" />
            <path d="M0 9h11M0 17h11M23 9h11M23 17h11M11 0v26M23 0v26" stroke="#b8933f" fill="none" />
          </svg>
        </div>
        <div className="top">
          <span>•••• 3333</span>
          <svg width="38" height="24" viewBox="0 0 38 24">
            <circle cx="13" cy="12" r="10" fill={colors.coral} />
            <circle cx="25" cy="12" r="10" fill={colors.amber} fillOpacity=".9" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function InsightsChart({ labels }) {
  return (
    <svg className="spark" viewBox="0 0 320 130" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="toolkit-spark-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={colors.coral} stopOpacity=".18" />
          <stop offset="1" stopColor={colors.coral} stopOpacity="0" />
        </linearGradient>
      </defs>
      <g className="grid">
        <line x1="0" x2="320" y1="20" y2="20" />
        <line x1="0" x2="320" y1="60" y2="60" />
        <line x1="0" x2="320" y1="100" y2="100" />
        <line x1="220" x2="220" y1="0" y2="112" />
      </g>
      <path className="ar" fill="url(#toolkit-spark-fill)" d="M0 100 C40 92 70 60 110 70 S180 96 220 58 V112 H0Z" />
      <path className="ln draw" d="M0 100 C40 92 70 60 110 70 S180 96 220 58" />
      <path className="fc" d="M220 58 C250 34 280 28 320 18" />
      <circle className="dot" cx="220" cy="58" r="5" fill="#fff" stroke={colors.coral} strokeWidth="2.5" />
      <text x="0" y="128">{labels.may}</text>
      <text x="200" y="128">{labels.today}</text>
      <text x="276" y="128">{labels.forecast}</text>
    </svg>
  );
}

const ROUTE = "M70 55 C 150 -5, 210 115, 290 55";

function WithdrawRoute() {
  const reduceMotion = useReducedMotion();
  return (
    <svg className="route" viewBox="0 0 360 110" aria-hidden="true">
      <path id="toolkit-route" className="path" d={ROUTE} />
      <path className="path2" d={ROUTE} />
      <g transform={reduceMotion ? "translate(180 55)" : undefined}>
        <circle r="11" fill={colors.coral} />
        <text className="coin-label" x="-4" y="4">$</text>
        {!reduceMotion && (
          <animateMotion dur="2.6s" repeatCount="indefinite" rotate="0">
            <mpath href="#toolkit-route" />
          </animateMotion>
        )}
      </g>
      <g className="endpoint">
        <rect x="2" y="33" width="68" height="44" rx="12" />
        <use href="#i-wallet" x="24" y="43" width="20" height="20" style={{ fill: "none", stroke: colors.ink, strokeWidth: 1.8 }} />
      </g>
      <g className="endpoint">
        <rect x="290" y="33" width="68" height="44" rx="12" />
        <path d="M304 52 324 43 344 52M306 54v12M314 54v12M324 54v12M334 54v12M342 54v12M303 69h42" fill="none" stroke={colors.ink} strokeWidth="1.8" strokeLinecap="round" />
      </g>
    </svg>
  );
}

const PAYMENT_AVATARS = [assetImages.user1, assetImages.user3, assetImages.user4];

export default function Toolkit() {
  const { t } = useTranslation();
  const payments = t("toolkit.payments.rows", { returnObjects: true });

  return (
    <section className="section" id="toolkit">
      <div className="wrap">
        <Reveal className="head">
          <span className="label">
            <Icon name="i-wallet" />
            {t("toolkit.label")}
          </span>
          <h2>{t("toolkit.title")}</h2>
          <p className="sub">{t("toolkit.sub")}</p>
        </Reveal>
        <div className="bento">
          <Reveal className="tile w7" index={0}>
            <TileHead icon="i-card" title={t("toolkit.cards.title")} body={t("toolkit.cards.body")} />
            <CardStack />
          </Reveal>

          <Reveal className="tile w5" index={1}>
            <TileHead icon="i-chart" title={t("toolkit.insights.title")} body={t("toolkit.insights.body")} />
            <div className="demo">
              <InsightsChart labels={t("toolkit.insights", { returnObjects: true })} />
            </div>
          </Reveal>

          <Reveal className="tile w5" index={2}>
            <TileHead icon="i-down" title={t("toolkit.withdraw.title")} body={t("toolkit.withdraw.body")} />
            <div className="demo">
              <div className="withdraw-label">{t("toolkit.withdraw.amountLabel")}</div>
              <CountUp className="withdraw-amount" value={2400} prefix="$" />
              <WithdrawRoute />
              <div className="fee">
                <span>{t("toolkit.withdraw.from")}</span>
                <span>{t("toolkit.withdraw.fee")}</span>
                <span>{t("toolkit.withdraw.to")}</span>
              </div>
            </div>
          </Reveal>

          <Reveal className="tile w7" index={3}>
            <TileHead icon="i-swap" title={t("toolkit.payments.title")} body={t("toolkit.payments.body")} />
            <div className="demo paylist">
              {payments.map((row, i) => (
                <div className="row" key={row.name}>
                  <img src={PAYMENT_AVATARS[i]} alt="" />
                  <div className="grow">
                    <div className="name">{row.name}</div>
                    <div className="note">{row.note}</div>
                  </div>
                  <div className={row.amount.startsWith("+") ? "amt plus" : "amt"}>{row.amount}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
