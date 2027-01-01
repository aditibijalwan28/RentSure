import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="space-y-3 p-4 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-2">RentSure Dashboard</h1>

      <button
        type="button"
        onClick={() => navigate('/properties')}
        className="w-full text-left p-4 rounded-xl border hover:border-blue-500 transition"
      >
        <div className="font-semibold">Property Management</div>
        <div className="text-sm opacity-80">
          Manage property details and rental information in one place.
        </div>
      </button>

      <button
        type="button"
        onClick={() => navigate('/damage-detection')}
        className="w-full text-left p-4 rounded-xl border hover:border-blue-500 transition"
      >
        <div className="font-semibold">AI Damage Detection</div>
        <div className="text-sm opacity-80">
          Identify visible property damage using AI-powered image analysis.
        </div>
      </button>

      <button
        type="button"
        onClick={() => navigate('/maintenance')}
        className="w-full text-left p-4 rounded-xl border hover:border-blue-500 transition"
      >
        <div className="font-semibold">Maintenance Tracking</div>
        <div className="text-sm opacity-80">
          Track maintenance requests and monitor their progress.
        </div>
      </button>

      <button
        type="button"
        onClick={() => navigate('/deposits')}
        className="w-full text-left p-4 rounded-xl border hover:border-blue-500 transition"
      >
        <div className="font-semibold">Deposit Records</div>
        <div className="text-sm opacity-80">
          Maintain transparent records for fair security deposit settlements.
        </div>
      </button>
    </div>
  );
}