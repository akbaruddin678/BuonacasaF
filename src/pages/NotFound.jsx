import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <div className="container empty-state">
      <h2>404</h2>
      <Link to="/" className="btn-link">
        {t("backToListings")}
      </Link>
    </div>
  );
}
