import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";

export default function PropertiesPage() {
  const [properties, setProperties] = useState([
    { id: 1, name: "Indiranagar 2BHK", tenant: "Riya Sharma", rent: 28000 },
  ]);
  const [form, setForm] = useState({ name: "", tenant: "", rent: "" });
  const [status, setStatus] = useState("");

  useEffect(() => {
    apiRequest("/api/properties")
      .then((data) => {
        if (Array.isArray(data)) setProperties(data);
      })
      .catch(() => {});
  }, []);

  async function handleAdd(e) {
    e.preventDefault();
    if (!form.name.trim()) return;

    const payload = {
      name: form.name.trim(),
      tenant: form.tenant.trim() || "Vacant",
      rent: Number(form.rent) || 0,
    };

    try {
      const created = await apiRequest("/api/properties", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setProperties((prev) => [created, ...prev]);
      setStatus("Property saved.");
    } catch {
      setProperties((prev) => [{ id: Date.now(), ...payload }, ...prev]);
      setStatus("Saved locally (backend offline).");
    }
    setForm({ name: "", tenant: "", rent: "" });
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Property Management</h2>

      <form onSubmit={handleAdd} className="space-y-2 p-3 rounded-xl border">
        <input
          className="w-full p-2 rounded border bg-transparent"
          placeholder="Property name (e.g. Gomti Nagar 1BHK)"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="w-full p-2 rounded border bg-transparent"
          placeholder="Tenant name"
          value={form.tenant}
          onChange={(e) => setForm({ ...form, tenant: e.target.value })}
        />
        <input
          type="number"
          className="w-full p-2 rounded border bg-transparent"
          placeholder="Monthly rent (₹)"
          value={form.rent}
          onChange={(e) => setForm({ ...form, rent: e.target.value })}
        />
        <button className="w-full py-2 rounded bg-blue-600 text-white font-medium">
          Add Property
        </button>
        {status && <p className="text-xs opacity-80">{status}</p>}
      </form>

      <div className="space-y-2">
        {properties.map((p) => (
          <div key={p.id} className="p-3 rounded-xl border">
            <div className="font-medium">{p.name}</div>
            <div className="text-xs opacity-80">
              Tenant: {p.tenant} • Rent: ₹{p.rent}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}