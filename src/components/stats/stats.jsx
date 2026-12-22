import { useTranslation } from "react-i18next";
import CountUp from "../shared/count-up";
import { Icon } from "../shared/icons";
import Reveal from "../shared/reveal";
import "./stats.css";

// Placeholder figures. Labels live in the i18n files under `stats`.
const STATS = [
  { key: "businesses", icon: "i-users", value: 3000, suffix: "+" },
  { key: "rating", icon: "i-star", value: 4.9, decimals: 1 },
  { key: "processed", icon: "i-coin", value: 12, prefix: "$", suffix: "M" },
  { key: "currencies", icon: "i-globe", value: 40, suffix: "+" },
];

export default function Stats() {
  const { t } = useTranslation();
  return (
    <div className="stats-band">
      <div className="wrap stats">
        {STATS.map(({ key, icon, ...count }, index) => (
          <Reveal key={key} className="stat" index={index}>
            <div className="ic">
              <Icon name={icon} />
            </div>
            <CountUp className="n" {...count} />
            <div className="l">{t(`stats.${key}`)}</div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
