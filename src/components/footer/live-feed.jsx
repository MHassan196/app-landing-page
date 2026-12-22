import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "../shared/icons";
import { AMOUNTS, CITIES, ROUTES } from "./payment-routes";

const VISIBLE = 3;
const INTERVAL_MS = 2600;

// Newest payment first. Each entry is a running counter; route and amount
// cycle through payment-routes.js.
const initialFeed = () => Array.from({ length: VISIBLE }, (_, i) => VISIBLE - 1 - i);

export default function LiveFeed() {
  const { t } = useTranslation();
  const [entries, setEntries] = useState(initialFeed);

  useEffect(() => {
    const timer = setInterval(() => {
      setEntries((current) => [current[0] + 1, ...current.slice(0, VISIBLE - 1)]);
    }, INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="feed">
      {entries.map((n) => {
        const [from, to] = ROUTES[n % ROUTES.length];
        return (
          <div className="tx" key={n}>
            <span className="flag">
              <Icon name="i-send" />
            </span>
            <div className="grow">
              <b>
                {t(`footer.cities.${CITIES[from].id}`)} → {t(`footer.cities.${CITIES[to].id}`)}
              </b>
              <small>{t("footer.feedNote")}</small>
            </div>
            <div className="end">
              <b>{AMOUNTS[n % AMOUNTS.length]}</b>
              <br />
              <span className="ok">
                <Icon name="i-tick" />
                {t("footer.settled")}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
