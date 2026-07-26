import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <div className="brand-name footer-brand">{t("siteName")}</div>
          <p className="footer-office">
            BEING OVERSEAS INTERNATIONAL
            <br />
            Via T. Aspetti, 31, 35132 Padova PD
          </p>
          <p className="footer-phone">
            <a href="tel:+393518412330">+39 351 841 2330</a>
          </p>
        </div>
        <div className="footer-links">
          <Link to="/properties">{t("navProperties")}</Link>
          <Link to="/services">{t("navServices")}</Link>
          <Link to="/about">{t("navAbout")}</Link>
          <Link to="/contact">{t("navContact")}</Link>
        </div>
        <div className="footer-meta">
          <p>
            © {new Date().getFullYear()} {t("siteName")}. {t("footerRights")}
          </p>
          <Link to="/admin/login" className="admin-link">
            {t("adminLink")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
