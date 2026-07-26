import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";

export default function Services() {
  const { t } = useLanguage();

  const services = [
    { title: t("service1Title"), text: t("service1Text") },
    { title: t("service2Title"), text: t("service2Text") },
    { title: t("service3Title"), text: t("service3Text") },
    { title: t("service4Title"), text: t("service4Text") },
  ];

  return (
    <div className="container page-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{t("servicesPageTitle")}</p>
          <h1>{t("servicesPageTitle")}</h1>
          <p className="section-copy">{t("servicesPageIntro")}</p>
        </div>
      </div>

      <div className="service-grid">
        {services.map((service) => (
          <article key={service.title} className="info-card">
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </article>
        ))}
      </div>

      <div className="page-cta">
        <Link to="/properties" className="btn-primary">
          {t("featuredLink")}
        </Link>
      </div>
    </div>
  );
}
