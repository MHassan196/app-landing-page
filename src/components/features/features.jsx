import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useTranslation } from "react-i18next";
import { assetImages } from "../../constants/assets";
import { cx } from "../shared/cx";
import { Icon } from "../shared/icons";
import Reveal from "../shared/reveal";
import "./features.css";

// Visuals per step, in the same order as `features.steps` in the i18n files.
const STEP_VISUALS = [
  { icon: "i-receipt", image: assetImages.about2 },
  { icon: "i-send", image: assetImages.about3 },
  { icon: "i-chart", image: assetImages.subHero },
];

export default function Features() {
  const { t } = useTranslation();
  const steps = t("features.steps", { returnObjects: true });
  const stepsRef = useRef(null);
  const stepRefs = useRef([]);
  const [active, setActive] = useState(0);

  // The progress line fills as the steps column passes the viewport middle.
  const { scrollY, scrollYProgress } = useScroll({ target: stepsRef, offset: ["start center", "end center"] });
  const fillHeight = useTransform(scrollYProgress, (p) => `${p * 100}%`);

  // The active step is the last one whose top has crossed the viewport middle.
  const updateActive = useCallback(() => {
    const middle = window.innerHeight * 0.5;
    let next = 0;
    stepRefs.current.forEach((el, i) => {
      if (el && el.getBoundingClientRect().top < middle) next = i;
    });
    setActive(next);
  }, []);

  useMotionValueEvent(scrollY, "change", updateActive);
  useEffect(updateActive, [updateActive]);

  return (
    <section className="section" id="features" style={{ background: "var(--bg-2)" }}>
      <div className="wrap">
        <Reveal className="head">
          <span className="label">
            <Icon name="i-spark" />
            {t("features.label")}
          </span>
          <h2>{t("features.title")}</h2>
          <p className="sub">{t("features.sub")}</p>
        </Reveal>
        <div className="feat">
          <div className="steps" ref={stepsRef}>
            <div className="track" />
            <motion.div className="fill" style={{ height: fillHeight }} />
            {steps.map((step, i) => (
              <div key={step.kicker} className={cx("step", i === active && "active")} ref={(el) => (stepRefs.current[i] = el)}>
                <span className="node">
                  <Icon name={STEP_VISUALS[i].icon} />
                </span>
                <img className="step-img" src={STEP_VISUALS[i].image} alt="" />
                <div className="k">{step.kicker}</div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <ul>
                  {step.points.map((point) => (
                    <li key={point}>
                      <Icon name="i-check" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="panel-col">
            <div className="panel">
              <svg className="dots" aria-hidden="true">
                <defs>
                  <pattern id="features-dots" width="22" height="22" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1.3" fill="currentColor" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#features-dots)" />
              </svg>
              {STEP_VISUALS.map((visual, i) => (
                <div key={visual.image} className={cx("shot", i === active && "show")}>
                  <img src={visual.image} alt="" />
                </div>
              ))}
              <span className="caption">
                <i />
                <span>{steps[active].caption}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
