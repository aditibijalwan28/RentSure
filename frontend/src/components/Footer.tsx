
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">

      <div className="container">

        <div className="flex flex-col md:flex-row justify-between items-center gap-5">

          {/* Logo */}
          <Link to="/" className="brand">
            Rent<span>Sure</span>
          </Link>

          {/* Description */}
          <p className="text-gray-400 text-sm text-center">
            Making rental management simple and transparent.
          </p>

          {/* Copyright */}
          <p className="text-gray-500 text-xs">
            © 2026 RentSure. All Rights Reserved.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
