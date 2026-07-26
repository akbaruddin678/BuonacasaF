import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";

export default function Header() {
  const { lang, setLang, t } = useLanguage();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          <span className="brand-mark">B</span>
          <span className="brand-name">{t("siteName")}</span>
        </Link>
        <nav className="main-nav">
          <Link to="/">{t("navHome")}</Link>
          <Link to="/properties">{t("navProperties")}</Link>
          <Link to="/services">{t("navServices")}</Link>
          <Link to="/about">{t("navAbout")}</Link>
          <Link to="/contact">{t("navContact")}</Link>
        </nav>
        <div className="header-actions">
          <a className="header-phone" href="tel:+393518412330">
            +39 351 841 2330
          </a>
          <div className="lang-switch">
            <button
              className={lang === "it" ? "active" : ""}
              onClick={() => setLang("it")}
            >
              IT
            </button>
            <span className="lang-sep">/</span>
            <button
              className={lang === "en" ? "active" : ""}
              onClick={() => setLang("en")}
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
