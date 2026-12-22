import { useTranslation } from "react-i18next";
import { urls } from "../../constants/urls";
import { Icon } from "./icons";

export default function StoreButtons() {
  const { t } = useTranslation();
  return (
    <>
      <a className="btn store" href={urls.appStore}>
        <Icon name="apple" className="" />
        <span>
          <small>{t("store.appleSmall")}</small>
          <b>{t("store.apple")}</b>
        </span>
      </a>
      <a className="btn store" href={urls.playStore}>
        <Icon name="play" className="" />
        <span>
          <small>{t("store.googleSmall")}</small>
          <b>{t("store.google")}</b>
        </span>
      </a>
    </>
  );
}
