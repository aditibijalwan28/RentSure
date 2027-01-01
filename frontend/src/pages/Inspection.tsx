
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Inspection() {
  return (
    <div className="page-shell">

      <Navbar />

      <main className="container">

        <div className="dashboard-head">

          <div className="eyebrow">
            <span className="pulse-dot"></span>
            AI PROPERTY ANALYSIS
          </div>

          <h1 className="mt-5">
            Property Inspection
          </h1>

          <p>
            Upload property images to check visible damages
            and maintain inspection records.
          </p>

        </div>

        <div className="content-panel">

          <h2>Upload Property Image</h2>

          <p className="text-gray-400 mt-3 mb-6">
            Select an image of your room, wall, floor or any
            other property area.
          </p>

          <input
            type="file"
            accept="image/*"
            className="w-full mb-6"
          />

          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              alert('AI inspection connection is coming soon.');
            }}
          >
            Analyse Property →
          </button>

        </div>

        <div className="content-panel mb-16">

          <h2>Inspection Information</h2>

          <div className="activity-row">
            <span>Image Analysis</span>
            <span>AI Powered</span>
          </div>

          <div className="activity-row">
            <span>Damage Identification</span>
            <span>Coming Soon</span>
          </div>

          <div className="activity-row">
            <span>Inspection Report</span>
            <span>Coming Soon</span>
          </div>

        </div>

      </main>

      <Footer />

    </div>
  );
}

export default Inspection;
