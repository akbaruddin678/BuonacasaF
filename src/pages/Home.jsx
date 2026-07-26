import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { CITIES } from "../i18n/translations";
import { api } from "../lib/api";
import PropertyCard from "../components/PropertyCard";

export default function Home() {
  const { t } = useLanguage();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    api
      .getProperties()
      .then((data) => {
        if (!cancelled) setProperties(data);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const featuredProperties = properties.slice(0, 3);

  return (
    <>
      <section className="hero-band">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{t("heroEyebrow")}</p>
            <h1>{t("siteName")}</h1>
            <p>{t("tagline")}</p>
            <div className="hero-actions">
              <Link to="/properties" className="btn-primary">
                {t("heroCtaPrimary")}
              </Link>
              <Link to="/about" className="btn-secondary light">
                {t("heroCtaSecondary")}
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat-card">
                <strong>+20</strong>
                <span>{t("statsExperience")}</span>
              </div>
              <div className="stat-card">
                <strong>100+</strong>
                <span>{t("statsCoverage")}</span>
              </div>
              <div className="stat-card">
                <strong>95%</strong>
                <span>{t("statsClients")}</span>
              </div>
            </div>
          </div>
          <div className="hero-highlight">
            <div className="highlight-card">
              <h3>{t("homeIntroTitle")}</h3>
              <p>{t("homeIntroText")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container cities-section">
        <h2 className="cities-title">{t("citiesTitle")}</h2>
        <p className="cities-subtitle">{t("citiesSubtitle")}</p>
        <div className="cities-list">
          {CITIES.map((city) => (
            <span key={city} className="city-chip">
              {city}
            </span>
          ))}
        </div>
      </section>

      <section className="container feature-grid">
        <article className="info-card">
          <h3>{t("servicesTitle")}</h3>
          <p>{t("servicesIntro")}</p>
          <Link to="/services" className="btn-link">
            {t("learnMore")}
          </Link>
        </article>
        <article className="info-card">
          <h3>{t("whyTitle")}</h3>
          <p>{t("whyIntro")}</p>
          <Link to="/about" className="btn-link">
            {t("learnMore")}
          </Link>
        </article>
      </section>

      <section className="container listings-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t("featuredTitle")}</p>
            <h2>{t("featuredTitle")}</h2>
          </div>
          <Link to="/properties" className="btn-secondary">
            {t("featuredLink")}
          </Link>
        </div>

        {loading ? (
          <p className="loading-text">{t("loading")}</p>
        ) : featuredProperties.length === 0 ? (
          <div className="empty-state">
            <h2>{t("noListingsTitle")}</h2>
            <p>{t("noListingsBody")}</p>
          </div>
        ) : (
          <div className="property-grid">
            {featuredProperties.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        )}
      </section>

      <section className="container cta-band">
        <div>
          <p className="eyebrow">{t("ctaTitle")}</p>
          <h2>{t("ctaTitle")}</h2>
          <p>{t("ctaText")}</p>
        </div>
        <Link to="/contact" className="btn-primary">
          {t("ctaButton")}
        </Link>
      </section>
    </>
  );
}
