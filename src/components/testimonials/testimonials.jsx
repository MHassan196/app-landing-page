import { useTranslation } from "react-i18next";
import { assetImages } from "../../constants/assets";
import { Icon } from "../shared/icons";
import Reveal from "../shared/reveal";
import "./testimonials.css";

// Avatars in the same order as `testimonials.items` in the i18n files.
const AVATARS = [assetImages.user1, assetImages.user2, assetImages.user3];
const STARS = [1, 2, 3, 4, 5];

export default function Testimonials() {
  const { t } = useTranslation();
  const reviews = t("testimonials.items", { returnObjects: true });

  return (
    <section className="section">
      <div className="wrap">
        <Reveal className="head">
          <span className="label">
            <Icon name="i-users" />
            {t("testimonials.label")}
          </span>
          <h2>{t("testimonials.title")}</h2>
        </Reveal>
        <div className="quotes">
          {reviews.map((review, i) => (
            <Reveal as="figure" className="q" index={i} key={review.name}>
              <svg className="qm" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
                <path d="M8 34c0-9 4-16 12-20l2 3c-5 3-7 7-7 11h7v12H8v-6Zm20 0c0-9 4-16 12-20l2 3c-5 3-7 7-7 11h7v12H28v-6Z" />
              </svg>
              <div className="stars" role="img" aria-label="5/5">
                {STARS.map((n) => (
                  <Icon key={n} name="i-star" className="" />
                ))}
              </div>
              <blockquote>
                <p>“{review.quote}”</p>
              </blockquote>
              <figcaption className="who">
                <img src={AVATARS[i]} alt="" />
                <div>
                  {review.name}
                  <small>{review.role}</small>
                </div>
                <span className="ver">
                  <Icon name="i-check" />
                  {t("testimonials.verified")}
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
