import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { imageUrl } from "../lib/api";

function formatPrice(price, t) {
  if (!price) return t("priceOnRequest");
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(price);
}

export default function PropertyCard({ property }) {
  const { lang, t } = useLanguage();
  const title =
    lang === "en" && property.titleEn ? property.titleEn : property.titleIt;
  const cover = property.images && property.images[0];

  return (
    <Link to={`/immobile/${property.id}`} className="property-card">
      <div className="property-card-image">
        {cover ? (
          <img src={imageUrl(cover)} alt={title} loading="lazy" />
        ) : (
          <div className="no-image">{t("siteName")}</div>
        )}
        <span className="badge">
          {property.listingType === "rent" ? t("forRent") : t("forSale")}
        </span>
      </div>
      <div className="property-card-body">
        <div className="property-price">{formatPrice(property.price, t)}</div>
        <h3 className="property-title">{title}</h3>
        <p className="property-location">
          {[property.zone, property.city].filter(Boolean).join(", ")}
        </p>
        <div className="property-specs">
          {property.sizeSqm ? <span>{property.sizeSqm} {t("sqm")}</span> : null}
          {property.rooms ? <span>{property.rooms} {t("rooms")}</span> : null}
          {property.bathrooms ? (
            <span>
              {property.bathrooms} {t("bathrooms")}
            </span>
          ) : null}
        </div>
      </div>
    </Link>
  );
}

export { formatPrice };
