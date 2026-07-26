import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { PROPERTY_TYPES } from "../i18n/translations";
import { api, imageUrl } from "../lib/api";

const emptyForm = {
  listingType: "sale",
  propertyType: "apartment",
  titleIt: "",
  titleEn: "",
  descriptionIt: "",
  descriptionEn: "",
  price: "",
  city: "",
  zone: "",
  address: "",
  sizeSqm: "",
  rooms: "",
  bathrooms: "",
  floor: "",
  yearBuilt: "",
  energyClass: "",
  published: true,
};

export default function AdminForm() {
  const { t } = useLanguage();
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [existingImages, setExistingImages] = useState([]);
  const [keepImages, setKeepImages] = useState([]);
  const [newFiles, setNewFiles] = useState([]);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isEdit) return;
    api
      .adminGetProperties()
      .then((list) => {
        const p = list.find((x) => x.id === id);
        if (!p) return;
        setForm({
          listingType: p.listingType,
          propertyType: p.propertyType,
          titleIt: p.titleIt || "",
          titleEn: p.titleEn || "",
          descriptionIt: p.descriptionIt || "",
          descriptionEn: p.descriptionEn || "",
          price: p.price ?? "",
          city: p.city || "",
          zone: p.zone || "",
          address: p.address || "",
          sizeSqm: p.sizeSqm ?? "",
          rooms: p.rooms ?? "",
          bathrooms: p.bathrooms ?? "",
          floor: p.floor || "",
          yearBuilt: p.yearBuilt || "",
          energyClass: p.energyClass || "",
          published: p.published,
        });
        setExistingImages(p.images || []);
        setKeepImages(p.images || []);
      })
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function toggleKeepImage(img) {
    setKeepImages((prev) =>
      prev.includes(img) ? prev.filter((i) => i !== img) : [...prev, img]
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        fd.append(key, value === true ? "true" : value === false ? "false" : value);
      });
      keepImages.forEach((img) => fd.append("keepImages", img));
      newFiles.forEach((file) => fd.append("images", file));

      if (isEdit) {
        await api.adminUpdateProperty(id, fd);
      } else {
        await api.adminCreateProperty(fd);
      }
      navigate("/admin");
    } catch (err) {
      setError(err.message || "Errore");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <div className="container page-loading">{t("loading")}</div>;
  }

  return (
    <div className="container admin-page">
      <Link to="/admin" className="back-link">
        &larr; {t("backToDashboard")}
      </Link>
      <h1>{isEdit ? t("editProperty") : t("newProperty")}</h1>

      <form className="property-form" onSubmit={handleSubmit}>
        {error && <p className="form-error">{error}</p>}

        <div className="form-row">
          <label>
            {t("listingType")}
            <select
              value={form.listingType}
              onChange={(e) => update("listingType", e.target.value)}
            >
              <option value="sale">{t("forSale")}</option>
              <option value="rent">{t("forRent")}</option>
            </select>
          </label>
          <label>
            {t("propertyType")}
            <select
              value={form.propertyType}
              onChange={(e) => update("propertyType", e.target.value)}
            >
              {PROPERTY_TYPES.map((pt) => (
                <option key={pt} value={pt}>
                  {t(pt)}
                </option>
              ))}
            </select>
          </label>
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => update("published", e.target.checked)}
            />
            {t("published")}
          </label>
        </div>

        <div className="form-row">
          <label>
            {t("titleIt")}
            <input
              type="text"
              required
              value={form.titleIt}
              onChange={(e) => update("titleIt", e.target.value)}
            />
          </label>
          <label>
            {t("titleEn")}
            <input
              type="text"
              value={form.titleEn}
              onChange={(e) => update("titleEn", e.target.value)}
            />
          </label>
        </div>

        <div className="form-row">
          <label>
            {t("descriptionIt")}
            <textarea
              rows={4}
              value={form.descriptionIt}
              onChange={(e) => update("descriptionIt", e.target.value)}
            />
          </label>
          <label>
            {t("descriptionEn")}
            <textarea
              rows={4}
              value={form.descriptionEn}
              onChange={(e) => update("descriptionEn", e.target.value)}
            />
          </label>
        </div>

        <div className="form-row">
          <label>
            {t("price")}
            <input
              type="number"
              min="0"
              value={form.price}
              onChange={(e) => update("price", e.target.value)}
            />
          </label>
          <label>
            {t("size")} (m²)
            <input
              type="number"
              min="0"
              value={form.sizeSqm}
              onChange={(e) => update("sizeSqm", e.target.value)}
            />
          </label>
          <label>
            {t("rooms")}
            <input
              type="number"
              min="0"
              value={form.rooms}
              onChange={(e) => update("rooms", e.target.value)}
            />
          </label>
          <label>
            {t("bathrooms")}
            <input
              type="number"
              min="0"
              value={form.bathrooms}
              onChange={(e) => update("bathrooms", e.target.value)}
            />
          </label>
        </div>

        <div className="form-row">
          <label>
            {t("city")}
            <input
              type="text"
              value={form.city}
              onChange={(e) => update("city", e.target.value)}
            />
          </label>
          <label>
            {t("zone")}
            <input
              type="text"
              value={form.zone}
              onChange={(e) => update("zone", e.target.value)}
            />
          </label>
          <label>
            {t("address")}
            <input
              type="text"
              value={form.address}
              onChange={(e) => update("address", e.target.value)}
            />
          </label>
        </div>

        <div className="form-row">
          <label>
            {t("floor")}
            <input
              type="text"
              value={form.floor}
              onChange={(e) => update("floor", e.target.value)}
            />
          </label>
          <label>
            {t("yearBuilt")}
            <input
              type="text"
              value={form.yearBuilt}
              onChange={(e) => update("yearBuilt", e.target.value)}
            />
          </label>
          <label>
            {t("energyClass")}
            <input
              type="text"
              value={form.energyClass}
              onChange={(e) => update("energyClass", e.target.value)}
            />
          </label>
        </div>

        {isEdit && existingImages.length > 0 && (
          <div className="existing-images">
            <p className="field-label">{t("existingImages")}</p>
            <div className="existing-images-grid">
              {existingImages.map((img) => (
                <label
                  key={img}
                  className={`existing-image-item${
                    keepImages.includes(img) ? "" : " marked-for-removal"
                  }`}
                >
                  <img src={imageUrl(img)} alt="" />
                  <span>
                    <input
                      type="checkbox"
                      checked={!keepImages.includes(img)}
                      onChange={() => toggleKeepImage(img)}
                    />
                    {t("delete")}
                  </span>
                </label>
              ))}
            </div>
          </div>
        )}

        <label>
          {t("uploadImages")}
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => setNewFiles(Array.from(e.target.files || []))}
          />
        </label>

        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={saving}>
            {t("save")}
          </button>
          <Link to="/admin" className="btn-secondary">
            {t("cancel")}
          </Link>
        </div>
      </form>
    </div>
  );
}
