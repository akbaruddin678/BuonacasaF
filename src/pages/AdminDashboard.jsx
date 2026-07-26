import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { useAdminAuth } from "../lib/AdminAuthContext";
import { api, imageUrl } from "../lib/api";
import { formatPrice } from "../components/PropertyCard";

export default function AdminDashboard() {
  const { t } = useLanguage();
  const { logout } = useAdminAuth();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  function load() {
    setLoading(true);
    api
      .adminGetProperties()
      .then(setProperties)
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    load();
  }, []);

  async function handleDelete(id) {
    if (!window.confirm(t("confirmDelete"))) return;
    await api.adminDeleteProperty(id);
    load();
  }

  return (
    <div className="container admin-page">
      <div className="admin-header">
        <h1>{t("dashboardTitle")}</h1>
        <div className="admin-header-actions">
          <Link to="/" className="btn-link">
            {t("viewSite")}
          </Link>
          <Link to="/admin/nuovo" className="btn-primary">
            + {t("addProperty")}
          </Link>
          <button className="btn-secondary" onClick={logout}>
            {t("logout")}
          </button>
        </div>
      </div>

      {loading ? (
        <p className="loading-text">{t("loading")}</p>
      ) : properties.length === 0 ? (
        <p className="loading-text">{t("noPropertiesAdmin")}</p>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th></th>
              <th>{t("titleIt")}</th>
              <th>{t("city")}</th>
              <th>{t("price")}</th>
              <th>{t("published")}</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {properties.map((p) => (
              <tr key={p.id}>
                <td className="thumb-cell">
                  {p.images && p.images[0] ? (
                    <img src={imageUrl(p.images[0])} alt="" />
                  ) : (
                    <div className="thumb-placeholder" />
                  )}
                </td>
                <td>{p.titleIt}</td>
                <td>{p.city}</td>
                <td>{formatPrice(p.price, t)}</td>
                <td>
                  <span className={`status-pill ${p.published ? "on" : "off"}`}>
                    {p.published ? t("published") : t("draft")}
                  </span>
                </td>
                <td className="row-actions">
                  <Link to={`/admin/modifica/${p.id}`}>{t("edit")}</Link>
                  <button onClick={() => handleDelete(p.id)}>{t("delete")}</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
