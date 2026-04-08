import { useState } from "react";
import "../styles/layout.css";

export default function Header({ role, setSection }) {
  const [showMenu, setShowMenu] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="navbar">
      {/* ================= LEFT LOGO ================= */}
      <div className="logo-container">
        <img src="/logo.png" className="app-logo" alt="logo" />

        <h2 className="app-title">
          <span className="need">Need</span>
          <span className="bridge">Bridge</span>
        </h2>
      </div>

      {/* ================= NAV BUTTONS ================= */}

      {/* ADMIN */}
      {role === "admin" && (
        <div className="nav-links">
          <button onClick={() => setSection("home")}>Home</button>
          <button onClick={() => setSection("donors")}>Donors</button>
          <button onClick={() => setSection("recipients")}>Recipients</button>
          <button onClick={() => setSection("coordinators")}>
            Coordinators
          </button>
          <button onClick={() => setSection("add")}>Add</button>
        </div>
      )}

      {/* DONOR */}
      {role === "donor" && (
        <div className="nav-links">
          <button onClick={() => setSection("home")}>Home</button>
          <button onClick={() => setSection("add")}>Add Donation</button>
          <button onClick={() => setSection("view")}>My Donations</button>
          <button onClick={() => setSection("status")}>Status</button>
        </div>
      )}

      {/* RECIPIENT */}
      {role === "recipient" && (
        <div className="nav-links">
          <button onClick={() => setSection("home")}>Home</button>
          <button onClick={() => setSection("request")}>Request Item</button>
          <button onClick={() => setSection("view")}>My Requests</button>
          <button onClick={() => setSection("status")}>Status</button>
          <button onClick={() => setSection("feedback")}>Feedback</button>
        </div>
      )}

      {/* LOGISTICS */}
      {role === "logistics" && (
        <div className="nav-links">
          <button onClick={() => setSection("home")}>Home</button>
          <button onClick={() => setSection("donors")}>Donors</button>
          <button onClick={() => setSection("recipients")}>Recipients</button>
          <button onClick={() => setSection("tasks")}>Tasks</button>
        </div>
      )}

      {/* ================= PROFILE ================= */}
      <div className="profile" onClick={() => setShowMenu(!showMenu)}>
        <div className="avatar">{user?.name?.charAt(0) || "A"}</div>

        {showMenu && (
          <div className="dropdown">
            <p>Profile</p>
            <p
              onClick={() => {
                localStorage.clear();
                window.location.href = "/login";
              }}
            >
              Logout
            </p>
          </div>
        )}
      </div>
    </div>
  );
}