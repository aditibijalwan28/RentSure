
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Login() {
  return (
    <div className="page-shell">

      <Navbar />

      <main className="form-area">

        <div className="form-card">

          <div className="form-heading">

            <div className="brand-mark mx-auto mb-5">
              R
            </div>

            <h1>Welcome Back</h1>

            <p>
              Sign in to continue to your RentSure account.
            </p>

          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              alert('Login page is ready. Backend connection is pending.');
            }}
          >

            <div className="field">
              <label>Email Address</label>

              <input
                type="email"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="field">
              <label>Password</label>

              <input
                type="password"
                placeholder="Enter your password"
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary form-submit"
            >
              Sign In →
            </button>

          </form>

          <p className="form-bottom">
            Don't have an account?{' '}

            <Link to="/signup">
              Create Account
            </Link>
          </p>

        </div>

      </main>

      <Footer />

    </div>
  );
}

export default Login;
