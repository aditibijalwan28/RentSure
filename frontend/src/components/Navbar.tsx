
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <header className="w-full px-5 pt-5">
      <nav className="navbar">

        {/* Logo */}
        <Link to="/" className="brand flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">
            R
          </div>

          <span>
            Rent<span>Sure</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="nav-links">
          <Link to="/">Home</Link>
          <a href="/#features">Features</a>
          <a href="/#about">About</a>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-sm text-gray-300 hover:text-white">
            Login
          </Link>

          <Link to="/signup" className="btn btn-primary">
            Get Started →
          </Link>
        </div>

      </nav>
    </header>
  );
}

export default Navbar;
