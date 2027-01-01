import { useState } from "react";
import { apiRequest } from "../services/api";

export default function DamageDetectionPage() {
  const [moveInFile, setMoveInFile] = useState(null);
  const [moveOutFile, setMoveOutFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState(null);
  const [error, setError] = useState("");

  async function handleCompare(e) {
    e.preventDefault();
    if (!moveInFile || !moveOutFile) {
      setError("Both move-in and move-out photos are required.");
      return;
    }

    setError("");
    setLoading(true);

    const formData = new FormData();
    formData.append("move_in", moveInFile);
    formData.append("move_out", moveOutFile);

    try {
      const result = await apiRequest("/api/damage/compare", {
        method: "POST",
        body: formData,
      });
      setReport(result);
    } catch {
      setReport({
        damage_score: "Moderate",
        issues: ["Wall scuff near entrance", "Minor paint chip on door frame"],
        estimated_deduction: 2500,
        note: "Mock preview shown because backend endpoint did not respond.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">AI Damage Detection</h2>

      <form onSubmit={handleCompare} className="space-y-3 p-3 rounded-xl border">
        <div>
          <label className="block text-xs mb-1">Move-in Photo</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setMoveInFile(e.target.files?.[0] || null)}
          />
        </div>
        <div>
          <label className="block text-xs mb-1">Move-out Photo</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setMoveOutFile(e.target.files?.[0] || null)}
          />
        </div>
        <button
          disabled={loading}
          className="w-full py-2 rounded bg-blue-600 text-white font-medium disabled:opacity-50"
        >
          {loading ? "Analyzing..." : "Compare Photos"}
        </button>
        {error && <p className="text-xs text-red-400">{error}</p>}
      </form>

      {report && (
        <div className="p-3 rounded-xl border space-y-2">
          <div className="text-sm font-semibold">
            Severity: {report.damage_score}
          </div>
          <ul className="list-disc pl-5 text-sm space-y-1">
            {(report.issues || []).map((issue, idx) => (
              <li key={idx}>{issue}</li>
            ))}
          </ul>
          <div className="text-sm">
            Estimated Deduction: ₹{report.estimated_deduction ?? 0}
          </div>
          {report.note && <p className="text-xs opacity-75">{report.note}</p>}
        </div>
      )}
    </div>
  );
}