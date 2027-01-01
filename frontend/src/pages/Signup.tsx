
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Signup() {
  return (
    <div className="page-shell">

      <Navbar />

      <main className="form-area">

        <div className="form-card">

          <div className="form-heading">

            <div className="brand-mark mx-auto mb-5">
              R
            </div>

            <h1>Create Account</h1>

            <p>
              Join RentSure and make rental management easier.
            </p>

          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              alert('Signup page is ready. Backend connection is pending.');
            }}
          >

            <div className="field">
              <label>Full Name</label>

              <input
                type="text"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="field">
              <label>Email Address</label>

              <input
                type="email"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="field">
              <label>Account Type</label>

              <select required defaultValue="">
                <option value="" disabled>
                  Select account type
                </option>

                <option value="tenant">Tenant</option>
                <option value="landlord">Landlord</option>
                <option value="owner">Property Owner</option>
                <option value="manager">Property Manager</option>
              </select>
            </div>

            <div className="field">
              <label>Password</label>

              <input
                type="password"
                placeholder="Create a password"
                minLength={6}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary form-submit"
            >
              Create Account →
            </button>

          </form>

          <p className="form-bottom">
            Already have an account?{' '}

            <Link to="/login">
              Sign In
            </Link>
          </p>

        </div>

      </main>

      <Footer />

    </div>
  );
}

export default Signup;
