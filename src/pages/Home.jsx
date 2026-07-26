import { useEffect, useState } from "react";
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

  return (
    <>
      <section className="hero-band">
        <div className="container">
          <h1>{t("siteName")}</h1>
          <p>{t("tagline")}</p>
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

      <section className="container listings-section">
        {loading ? (
          <p className="loading-text">{t("loading")}</p>
        ) : properties.length === 0 ? (
          <div className="empty-state">
            <h2>{t("noListingsTitle")}</h2>
            <p>{t("noListingsBody")}</p>
          </div>
        ) : (
          <div className="property-grid">
            {properties.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
