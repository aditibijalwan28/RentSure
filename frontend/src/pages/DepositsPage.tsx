import { useState } from "react";
import { apiRequest } from "../services/api";

export default function DepositsPage() {
  const [records, setRecords] = useState([
    { id: 1, tenant: "Riya Sharma", deposit: 50000, deduction: 2500, settled: false },
  ]);
  const [tenant, setTenant] = useState("");
  const [deposit, setDeposit] = useState("");
  const [deduction, setDeduction] = useState("");

  function addRecord(e) {
    e.preventDefault();
    if (!tenant.trim()) return;
    const item = {
      id: Date.now(),
      tenant: tenant.trim(),
      deposit: Number(deposit) || 0,
      deduction: Number(deduction) || 0,
      settled: false,
    };
    setRecords((prev) => [item, ...prev]);
    setTenant("");
    setDeposit("");
    setDeduction("");
    apiRequest("/api/deposits", {
      method: "POST",
      body: JSON.stringify(item),
    }).catch(() => {});
  }

  function markSettled(id) {
    setRecords((prev) =>
      prev.map((r) => (r.id === id ? { ...r, settled: true } : r))
    );
    apiRequest(`/api/deposits/${id}/settle`, { method: "POST" }).catch(() => {});
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Deposit Records</h2>

      <form onSubmit={addRecord} className="space-y-2 p-3 rounded-xl border">
        <input
          className="w-full p-2 rounded border bg-transparent"
          placeholder="Tenant name"
          value={tenant}
          onChange={(e) => setTenant(e.target.value)}
        />
        <input
          type="number"
          className="w-full p-2 rounded border bg-transparent"
          placeholder="Security deposit (₹)"
          value={deposit}
          onChange={(e) => setDeposit(e.target.value)}
        />
        <input
          type="number"
          className="w-full p-2 rounded border bg-transparent"
          placeholder="Damage deduction (₹)"
          value={deduction}
          onChange={(e) => setDeduction(e.target.value)}
        />
        <button className="w-full py-2 rounded bg-blue-600 text-white font-medium">
          Save Record
        </button>
      </form>

      <div className="space-y-2">
        {records.map((r) => {
          const refundable = Math.max(r.deposit - r.deduction, 0);
          return (
            <div key={r.id} className="p-3 rounded-xl border space-y-1">
              <div className="font-medium">{r.tenant}</div>
              <div className="text-xs opacity-80">
                Deposit: ₹{r.deposit} • Deduction: ₹{r.deduction} • Refund: ₹{refundable}
              </div>
              <button
                type="button"
                disabled={r.settled}
                onClick={() => markSettled(r.id)}
                className="text-xs px-2.5 py-1 rounded border disabled:opacity-60"
              >
                {r.settled ? "Settled" : "Mark Settled"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
