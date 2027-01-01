
import { Link } from 'react-router-dom';

function Hero() {
  return (
    <section className="container hero">

      {/* Left Content */}
      <div>
        <div className="eyebrow">
          <span className="pulse-dot"></span>
          Smarter Rental Management
        </div>

        <h1>
          Renting should
          <br />
          be <span className="gradient-text">simple.</span>
          <br />
          Not stressful.
        </h1>

        <p className="hero-copy">
          Manage properties, document damages and keep every
          rental agreement transparent with RentSure.
          Make renting easier for tenants and property owners.
        </p>

        <div className="hero-actions">
          <Link to="/signup" className="btn btn-primary">
            Get Started →
          </Link>

          <a href="#features" className="btn btn-secondary">
            Explore Features
          </a>
        </div>

        <div className="flex gap-8 mt-10">
          <div>
            <h3 className="text-2xl font-bold">100%</h3>
            <p className="text-gray-400 text-xs mt-1">
              Transparency
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold">AI</h3>
            <p className="text-gray-400 text-xs mt-1">
              Damage Insights
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold">Easy</h3>
            <p className="text-gray-400 text-xs mt-1">
              Management
            </p>
          </div>
        </div>
      </div>

      {/* Right Floating Preview */}
      <div className="preview-wrap">

        <div className="preview-glow"></div>

        <div className="preview-card">

          <div className="flex justify-between items-center mb-5">
            <div>
              <p className="text-gray-400 text-xs">
                PROPERTY OVERVIEW
              </p>

              <h2 className="text-xl font-semibold mt-2">
                Modern Apartment
              </h2>
            </div>

            <span className="status">● Active</span>
          </div>

          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900"
            alt="Modern apartment interior"
            className="property-image"
          />

          <div className="preview-grid">

            <div className="mini-panel">
              <p className="text-gray-400 text-xs">
                Monthly Rent
              </p>

              <h3 className="text-xl font-semibold mt-2">
                ₹18,000
              </h3>
            </div>

            <div className="mini-panel">
              <p className="text-gray-400 text-xs">
                Inspection
              </p>

              <h3 className="text-green-400 font-semibold mt-2">
                Completed
              </h3>
            </div>

          </div>

          <div className="ai-note">
            <div className="flex items-center gap-3">
              <div className="text-2xl text-blue-300">
                ✦
              </div>

              <div>
                <p className="font-semibold text-sm">
                  Property Report
                </p>

                <p className="text-gray-400 text-xs mt-1">
                  Your property records are organized.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Floating Status Card */}
        <div className="float-chip">
          <p className="text-gray-400 text-xs">
            PROPERTY STATUS
          </p>

          <p className="text-green-400 font-semibold mt-2 text-sm">
            ● Well Maintained
          </p>
        </div>

      </div>

    </section>
  );
}

export default Hero;
