import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="logo">
        <span className="logo-mark">✦</span>
        EventPulse
      </div>

      <div className="nav-links">
        <Link
          to="/"
          className={location.pathname === "/" ? "active" : ""}
        >
          Submit Feedback
        </Link>

        <Link
          to="/feedback"
          className={location.pathname === "/feedback" ? "active" : ""}
        >
          View Feedback
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;