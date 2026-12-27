import { useEffect, useMemo, useState } from "react";

const API_BASE = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export default function App() {
  const [roomLabel, setRoomLabel] = useState("Bedroom Wall");
  const [moveIn, setMoveIn] = useState(null);
  const [moveOut, setMoveOut] = useState(null);
  const [split, setSplit] = useState(50);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const inUrl = useMemo(() => (moveIn ? URL.createObjectURL(moveIn) : ""), [moveIn]);
  const outUrl = useMemo(() => (moveOut ? URL.createObjectURL(moveOut) : ""), [moveOut]);

  useEffect(() => {
    return () => {
      if (inUrl) URL.revokeObjectURL(inUrl);
    };
  }, [inUrl]);

  useEffect(() => {
    return () => {
      if (outUrl) URL.revokeObjectURL(outUrl);
    };
  }, [outUrl]);

  async function handleCompare(e) {
    e.preventDefault();
    if (!moveIn || !moveOut) {
      setError("Move-in aur move-out dono photos select karo.");
      return;
    }

    setError("");
    setResult(null);
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("room_label", roomLabel.trim() || "Room");
      formData.append("move_in", moveIn);
      formData.append("move_out", moveOut);

      const res = await fetch(`${API_BASE}/api/compare`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(data?.detail || `Request failed (${res.status})`);
      }
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ maxWidth: 860, margin: "2rem auto", padding: "0 1rem", fontFamily: "system-ui, sans-serif" }}>
      <h1 style={{ marginBottom: 4 }}>RentSure</h1>
      <p style={{ marginTop: 0, color: "#555" }}>
        Move-in (before) vs move-out (after) inspection for security deposit review.
      </p>

      <form onSubmit={handleCompare} style={{ display: "grid", gap: 12, padding: 16, border: "1px solid #ddd", borderRadius: 10 }}>
        <label style={{ display: "grid", gap: 4 }}>
          <span>Room / Area</span>
          <input
            type="text"
            value={roomLabel}
            onChange={(e) => setRoomLabel(e.target.value)}
            placeholder="e.g. Bedroom Wall, Kitchen Sink"
            style={{ padding: 8, borderRadius: 6, border: "1px solid #bbb" }}
          />
        </label>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <label style={{ display: "grid", gap: 4 }}>
            <span>Move-in Photo (Before)</span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setMoveIn(e.target.files?.[0] || null)}
            />
          </label>

          <label style={{ display: "grid", gap: 4 }}>
            <span>Move-out Photo (After)</span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setMoveOut(e.target.files?.[0] || null)}
            />
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{ padding: "10px 16px", borderRadius: 8, border: 0, background: "#111", color: "#fff", cursor: "pointer" }}
        >
          {loading ? "Comparing..." : "Compare Photos"}
        </button>
      </form>

      {error && (
        <div style={{ marginTop: 16, padding: 12, borderRadius: 8, background: "#fee2e2", color: "#991b1b" }}>
          {error}
        </div>
      )}

      {inUrl && outUrl && (
        <section style={{ marginTop: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, marginBottom: 6 }}>
            <strong>Before (Move-in)</strong>
            <strong>After (Move-out)</strong>
          </div>
          <div style={{ position: "relative", overflow: "hidden", borderRadius: 10, border: "1px solid #ddd" }}>
            <img src={outUrl} alt="Move out" style={{ width: "100%", display: "block" }} />
            <img
              src={inUrl}
              alt="Move in"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                clipPath: `inset(0 ${100 - split}% 0 0)`,
              }}
            />
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={split}
            onChange={(e) => setSplit(Number(e.target.value))}
            style={{ width: "100%", marginTop: 10 }}
          />
        </section>
      )}

      {result && (
        <section style={{ marginTop: 24, padding: 18, border: "1px solid #ddd", borderRadius: 10 }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
            <h2 style={{ margin: 0, fontSize: 20 }}>{result.room}</h2>
            <span style={{ padding: "3px 10px", borderRadius: 999, background: "#eef2ff", fontSize: 13 }}>
              {result.classification}
            </span>
            <span style={{ fontSize: 13, color: "#666" }}>Confidence: {result.confidence}</span>
          </div>

          <p style={{ marginTop: 12, lineHeight: 1.5 }}>{result.summary}</p>

          {Array.isArray(result.flagged_issues) && result.flagged_issues.length > 0 && (
            <div>
              <strong>Flagged issues:</strong>
              <ul style={{ marginTop: 6 }}>
                {result.flagged_issues.map((issue, idx) => (
                  <li key={idx}>{issue}</li>
                ))}
              </ul>
            </div>
          )}

          {result.estimated_cost_inr && (
            <p style={{ marginBottom: 0, fontWeight: 600 }}>
              Estimated repair cost: ₹{result.estimated_cost_inr.min} – ₹{result.estimated_cost_inr.max}
            </p>
          )}
        </section>
      )}
    </main>
  );
}