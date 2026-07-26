const API_BASE = import.meta.env.VITE_API_URL || "https://testing.alsdnk.com";

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    credentials: "include",
    ...options,
  });
  if (!res.ok) {
    let message = `Errore ${res.status}`;
    try {
      const data = await res.json();
      message = data.error || message;
    } catch {
      // ignore
    }
    const err = new Error(message);
    err.status = res.status;
    throw err;
  }
  if (res.status === 204) return null;
  return res.json();
}

export const api = {
  getProperties: () => request("/api/properties"),
  getProperty: (id) => request(`/api/properties/${id}`),

  adminMe: () => request("/api/admin/me"),
  adminLogin: (username, password) =>
    request("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    }),
  adminLogout: () => request("/api/admin/logout", { method: "POST" }),

  adminGetProperties: () => request("/api/admin/properties"),
  adminCreateProperty: (formData) =>
    request("/api/admin/properties", { method: "POST", body: formData }),
  adminUpdateProperty: (id, formData) =>
    request(`/api/admin/properties/${id}`, { method: "PUT", body: formData }),
  adminDeleteProperty: (id) =>
    request(`/api/admin/properties/${id}`, { method: "DELETE" }),
};

export function imageUrl(pathOrUrl) {
  if (!pathOrUrl) return "";
  if (pathOrUrl.startsWith("http")) return pathOrUrl;
  return `${API_BASE}${pathOrUrl}`;
}
