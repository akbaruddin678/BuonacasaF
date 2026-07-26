import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PropertyCard from "../components/PropertyCard";
import { useLanguage } from "../i18n/LanguageContext";
import { api } from "../lib/api";
import { PROPERTY_TYPES } from "../i18n/translations";

export default function Properties() {
  const { t, lang } = useLanguage();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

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

  const filteredProperties = useMemo(() => {
    if (filter === "all") return properties;
    return properties.filter((property) => property.propertyType === filter);
  }, [filter, properties]);

  return (
    <div className="container page-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{t("featuredTitle")}</p>
          <h1>{t("propertiesTitle")}</h1>
          <p className="section-copy">{t("propertiesIntro")}</p>
        </div>
      </div>

      <div className="filter-bar">
        <label htmlFor="property-filter">{t("propertiesFilters")}</label>
        <select id="property-filter" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">{t("allListings")}</option>
          {PROPERTY_TYPES.map((type) => (
            <option key={type} value={type}>
              {t(type)}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="loading-text">{t("loading")}</p>
      ) : filteredProperties.length === 0 ? (
        <div className="empty-state">
          <h2>{t("noListingsTitle")}</h2>
          <p>{t("noListingsBody")}</p>
        </div>
      ) : (
        <div className="property-grid">
          {filteredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      )}

      <div className="page-cta">
        <Link to="/contact" className="btn-primary">
          {t("talkToUs")}
        </Link>
      </div>
    </div>
  );
}
