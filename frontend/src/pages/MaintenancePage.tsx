import { useState } from "react";
import { apiRequest } from "../services/api";

const STATUSES = ["Open", "In Progress", "Resolved"];

export default function MaintenancePage() {
  const [tickets, setTickets] = useState([
    { id: 1, title: "Kitchen sink leakage", status: "Open" },
  ]);
  const [title, setTitle] = useState("");

  function addTicket(e) {
    e.preventDefault();
    if (!title.trim()) return;
    const item = { id: Date.now(), title: title.trim(), status: "Open" };
    setTickets((prev) => [item, ...prev]);
    setTitle("");
    apiRequest("/api/maintenance", {
      method: "POST",
      body: JSON.stringify(item),
    }).catch(() => {});
  }

  function cycleStatus(id) {
    setTickets((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const nextStatus =
          STATUSES[(STATUSES.indexOf(t.status) + 1) % STATUSES.length];
        apiRequest(`/api/maintenance/${id}`, {
          method: "PATCH",
          body: JSON.stringify({ status: nextStatus }),
        }).catch(() => {});
        return { ...t, status: nextStatus };
      })
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Maintenance Tracking</h2>

      <form onSubmit={addTicket} className="flex gap-2">
        <input
          className="flex-1 p-2 rounded border bg-transparent"
          placeholder="New request (e.g. AC servicing)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button className="px-4 rounded bg-blue-600 text-white">Add</button>
      </form>

      <div className="space-y-2">
        {tickets.map((t) => (
          <div
            key={t.id}
            className="p-3 rounded-xl border flex items-center justify-between gap-2"
          >
            <span className="text-sm">{t.title}</span>
            <button
              type="button"
              onClick={() => cycleStatus(t.id)}
              className="text-xs px-2.5 py-1 rounded border"
            >
              {t.status}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}