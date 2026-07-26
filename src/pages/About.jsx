import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="container page-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{t("aboutTitle")}</p>
          <h1>{t("aboutTitle")}</h1>
          <p className="section-copy">{t("aboutIntro")}</p>
        </div>
      </div>

      <div className="feature-grid about-layout">
        <article className="info-card wide">
          <h3>{t("aboutTitle")}</h3>
          <p>{t("aboutBody")}</p>
          <p>{t("aboutHighlight")}</p>
        </article>
        <article className="info-card">
          <h3>{t("aboutValuesTitle")}</h3>
          <ul className="value-list">
            <li>
              <strong>{t("aboutValue1Title")}</strong>
              <span>{t("aboutValue1Text")}</span>
            </li>
            <li>
              <strong>{t("aboutValue2Title")}</strong>
              <span>{t("aboutValue2Text")}</span>
            </li>
            <li>
              <strong>{t("aboutValue3Title")}</strong>
              <span>{t("aboutValue3Text")}</span>
            </li>
          </ul>
        </article>
      </div>

      <div className="page-cta">
        <Link to="/contact" className="btn-primary">
          {t("contactButton")}
        </Link>
      </div>
    </div>
  );
}
