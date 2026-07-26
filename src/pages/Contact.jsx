import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";

export default function Contact() {
  const { t } = useLanguage();

  return (
    <div className="container page-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{t("contactPageTitle")}</p>
          <h1>{t("contactPageTitle")}</h1>
          <p className="section-copy">{t("contactPageIntro")}</p>
        </div>
      </div>

      <div className="feature-grid contact-layout">
        <article className="info-card wide">
          <h3>{t("contactCardTitle")}</h3>
          <p>{t("contactCardText")}</p>
          <div className="contact-points">
            <div>
              <strong>{t("visitOffice")}</strong>
              <p>{t("officeAddress")}</p>
            </div>
            <div>
              <strong>{t("callUs")}</strong>
              <p>+39 351 841 2330</p>
            </div>
            <div>
              <strong>{t("emailUs")}</strong>
              <p>info@buonacasa.it</p>
            </div>
          </div>
        </article>
        <aside className="info-card">
          <h3>{t("talkToUs")}</h3>
          <p>{t("ctaText")}</p>
          <Link to="/properties" className="btn-primary full-width">
            {t("contactButton")}
          </Link>
        </aside>
      </div>
    </div>
  );
}
