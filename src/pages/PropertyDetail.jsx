import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { api, imageUrl } from "../lib/api";
import { formatPrice } from "../components/PropertyCard";

export default function PropertyDetail() {
  const { id } = useParams();
  const { lang, t } = useLanguage();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(false);
    api
      .getProperty(id)
      .then((data) => {
        if (!cancelled) {
          setProperty(data);
          setActiveImage(0);
        }
      })
      .catch(() => {
        if (!cancelled) setError(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return <div className="container page-loading">{t("loading")}</div>;
  }

  if (error || !property) {
    return (
      <div className="container empty-state">
        <h2>{t("notFound")}</h2>
        <Link to="/" className="btn-link">
          {t("backToListings")}
        </Link>
      </div>
    );
  }

  const title = lang === "en" && property.titleEn ? property.titleEn : property.titleIt;
  const description =
    lang === "en" && property.descriptionEn
      ? property.descriptionEn
      : property.descriptionIt;
  const images = property.images || [];

  const specs = [
    property.size_sqm || property.sizeSqm
      ? { label: t("size"), value: `${property.sizeSqm} ${t("sqm")}` }
      : null,
    property.rooms ? { label: t("rooms"), value: property.rooms } : null,
    property.bathrooms ? { label: t("bathrooms"), value: property.bathrooms } : null,
    property.floor ? { label: t("floor"), value: property.floor } : null,
    property.yearBuilt ? { label: t("yearBuilt"), value: property.yearBuilt } : null,
    property.energyClass ? { label: t("energyClass"), value: property.energyClass } : null,
  ].filter(Boolean);

  return (
    <div className="container detail-page">
      <Link to="/" className="back-link">
        &larr; {t("backToListings")}
      </Link>

      <div className="gallery">
        <div className="gallery-main">
          {images.length ? (
            <img src={imageUrl(images[activeImage])} alt={title} />
          ) : (
            <div className="no-image large">{t("siteName")}</div>
          )}
        </div>
        {images.length > 1 && (
          <div className="gallery-thumbs">
            {images.map((img, i) => (
              <button
                key={img}
                className={i === activeImage ? "active" : ""}
                onClick={() => setActiveImage(i)}
              >
                <img src={imageUrl(img)} alt={`${title} ${i + 1}`} />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="detail-grid">
        <div className="detail-main">
          <span className="badge badge-inline">
            {property.listingType === "rent" ? t("forRent") : t("forSale")}
          </span>
          <h1>{title}</h1>
          <p className="property-location">
            {[property.zone, property.city].filter(Boolean).join(", ")}
          </p>
          <div className="detail-price">{formatPrice(property.price, t)}</div>

          {specs.length > 0 && (
            <div className="specs-grid">
              {specs.map((s) => (
                <div key={s.label} className="spec-item">
                  <span className="spec-label">{s.label}</span>
                  <span className="spec-value">{s.value}</span>
                </div>
              ))}
            </div>
          )}

          {description && (
            <div className="description-block">
              <h2>{t("description")}</h2>
              <p>{description}</p>
            </div>
          )}
        </div>

        <aside className="detail-sidebar">
          <div className="contact-card">
            <h3>{t("contactUs")}</h3>
            <p className="contact-agency-name">Buonacasa</p>
            <p className="contact-line">{t("office")}: BEING OVERSEAS INTERNATIONAL, Via T. Aspetti, 31, 35132 Padova PD</p>
            <p className="contact-line">
              {t("phone")}:{" "}
              <a href="tel:+393518412330">+39 351 841 2330</a>
            </p>
            <a href="tel:+393518412330" className="btn-primary full-width">
              {t("phone")}
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
