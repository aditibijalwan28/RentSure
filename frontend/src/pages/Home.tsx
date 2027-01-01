import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Card from '../components/Card';
import Footer from '../components/Footer';

function Home() {
  return (
    <div className="page-shell overflow-x-hidden">

      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Features Section */}
      <section id="features" className="section">

        <div className="container">

          <div className="section-heading">

            <p className="text-blue-400 text-xs font-bold tracking-widest">
              WHAT WE OFFER
            </p>

            <h2>
              Everything your rental needs.
            </h2>

            <p>
              One platform to make property management easier,
              safer and more transparent.
            </p>

          </div>

          <div className="feature-grid">

            <Card
              icon="⌂"
              title="Property Management"
              description="Manage property details and rental information in one place."
            />

            <Card
              icon="✦"
              title="AI Damage Detection"
              description="Identify visible property damage using AI-powered image analysis."
            />

            <Card
              icon="⚙"
              title="Maintenance Tracking"
              description="Track maintenance requests and monitor their progress."
            />

            <Card
              icon="◇"
              title="Deposit Records"
              description="Maintain transparent records for fair security deposit settlements."
            />

          </div>

        </div>

      </section>

      {/* About Section */}
      <section id="about" className="section">

        <div className="container">

          <div className="about-panel">

            <p className="text-blue-400 text-xs font-bold tracking-widest">
              ABOUT RENTSure
            </p>

            <h2 className="text-3xl font-bold mt-4">
              Better records. Better rental relationships.
            </h2>

            <p>
              RentSure brings tenants, landlords and property managers
              together through organized inspections, maintenance
              records and transparent property documentation.
            </p>

          </div>

        </div>

      </section>

      <Footer />

    </div>
  );
}

export default Home;
