import { useCallback, useEffect, useMemo, useRef } from "react";
import { motion, useMotionValue, useMotionValueEvent, useScroll } from "framer-motion";
import { useTranslation } from "react-i18next";
import { assetImages } from "../../constants/assets";
import { colors } from "../../theme/tokens";
import Reveal from "../shared/reveal";
import StoreButtons from "../shared/store-buttons";
import "./cta.css";

const QR_SIZE = 25;
const RISE_PX = 120;

// Decorative QR-like pattern from a fixed seed. It is a placeholder: the real
// code should encode the store link once that exists.
function usePlaceholderQr() {
  return useMemo(() => {
    let seed = 7;
    const random = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const inFinder = (x, y) => (x < 8 && y < 8) || (x > 16 && y < 8) || (x < 8 && y > 16);
    const modules = [];
    for (let y = 0; y < QR_SIZE; y++) {
      for (let x = 0; x < QR_SIZE; x++) {
        if (!inFinder(x, y) && random() > 0.52) modules.push(`M${x} ${y}h1v1h-1z`);
      }
    }
    return modules.join("");
  }, []);
}

function Finder({ x, y }) {
  return (
    <>
      <rect x={x} y={y} width="7" height="7" fill={colors.ink} />
      <rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" />
      <rect x={x + 2} y={y + 2} width="3" height="3" fill={colors.ink} />
    </>
  );
}

export default function Cta() {
  const { t } = useTranslation();
  const qrPath = usePlaceholderQr();
  const phonesRef = useRef(null);
  const phonesY = useMotionValue(RISE_PX);
  const { scrollY } = useScroll();

  // Phones rise into place over the first 80% of the viewport after their
  // (already offset) top enters it, the same formula as the approved mockup.
  const updatePhones = useCallback(() => {
    const top = phonesRef.current.getBoundingClientRect().top;
    const viewport = window.innerHeight;
    const progress = Math.min(Math.max((viewport - top) / (viewport * 0.8), 0), 1);
    phonesY.set((1 - progress) * RISE_PX);
  }, [phonesY]);

  useMotionValueEvent(scrollY, "change", updatePhones);
  useEffect(updatePhones, [updatePhones]);

  return (
    <section id="cta">
      <div className="wrap">
        <Reveal className="cta">
          <svg className="rings" viewBox="0 0 900 900" aria-hidden="true">
            <circle cx="450" cy="450" r="180" />
            <circle cx="450" cy="450" r="270" />
            <circle cx="450" cy="450" r="360" />
            <circle cx="450" cy="450" r="440" />
          </svg>
          <div className="txt">
            <h2>{t("cta.title")}</h2>
            <p>{t("cta.sub")}</p>
            <div className="ctas">
              <StoreButtons />
            </div>
            <div className="qr">
              <svg viewBox="0 0 25 25" shapeRendering="crispEdges" aria-hidden="true">
                <path d={qrPath} fill={colors.ink} />
                <Finder x={0} y={0} />
                <Finder x={18} y={0} />
                <Finder x={0} y={18} />
              </svg>
              <span>
                {t("cta.qrLine1")}
                <br />
                {t("cta.qrLine2")}
              </span>
            </div>
          </div>
          <motion.img ref={phonesRef} className="phones" src={assetImages.bottomCta} alt="" style={{ y: phonesY }} />
        </Reveal>
      </div>
    </section>
  );
}
