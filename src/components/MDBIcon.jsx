import { Link, useNavigate } from "react-router-dom";

function MDBIcon() {
  const navigate = useNavigate();

  const handleClick = (e) => {
    e.preventDefault();
    // Navigate to home and clear any state
    navigate("/", { replace: true, state: {} });
  };

  return (
    <Link
      to="/"
      onClick={handleClick}
      className="flex items-center px-6 py-2 hover:opacity-80 transition-opacity"
      aria-label="MDB Home - Return to popular movies"
    >
      <svg
        width="70"
        height="48"
        viewBox="0 0 100 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Rectangular background with padding space */}
        <rect
          x="6"
          y="6"
          width="88"
          height="60"
          rx="6"
          fill="#484149"
          stroke="#9BB29E"
          strokeWidth="3"
        />

        {/* MDB text - centered with padding on left and right (20px padding on each side) */}
        <text
          x="50"
          y="44"
          fontSize="24"
          fontWeight="900"
          fill="#9BB29E"
          textAnchor="middle"
          fontFamily="Helvetica, Arial, sans-serif"
          letterSpacing="3"
        >
          MDB
        </text>
      </svg>
    </Link>
  );
}

export default MDBIcon;
