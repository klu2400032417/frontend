import { useState, useEffect } from "react";
import "../styles/login.css";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [role, setRole] = useState("");
  const [captcha, setCaptcha] = useState("");
  const [userCaptcha, setUserCaptcha] = useState("");

  const navigate = useNavigate();

  // 🔥 Generate CAPTCHA
  const generateCaptcha = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let cap = "";
    for (let i = 0; i < 5; i++) {
      cap += chars[Math.floor(Math.random() * chars.length)];
    }
    setCaptcha(cap);
  };

  // 🔥 Load CAPTCHA
  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleLogin = () => {
    // 🔥 CAPTCHA VALIDATION
    if (userCaptcha !== captcha) {
      alert("Invalid Captcha ❌");
      generateCaptcha();
      return;
    }

    // ✅ ADMIN LOGIN
    if (role === "admin") {
      localStorage.setItem(
        "user",
        JSON.stringify({ username: "admin", role: "admin" }),
      );
      navigate("/dashboard/admin");
      return;
    }

    // other roles (temporary)
    localStorage.setItem("user", JSON.stringify({ role }));
    navigate(`/dashboard/${role}`);
  };

  return (
    <>
      <Header />

      <div className="login-container">
        <div className="login-card">
          <h2>Login</h2>

          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />

          <select onChange={(e) => setRole(e.target.value)}>
            <option value="">Select Role</option>
            <option value="donor">Donor</option>
            <option value="recipient">Recipient</option>
            <option value="admin">Admin</option>
            <option value="logistics">Logistics</option>
          </select>

          {/* 🔥 CAPTCHA UI */}
          <div style={{ marginTop: "10px", textAlign: "center" }}>
            <div
              style={{
                background: "#ffc0cb", // 🎀 baby pink
                color: "#c2185b", // 💗 dark pink
                padding: "10px",
                letterSpacing: "4px",
                fontWeight: "bold",
                marginBottom: "10px",
                borderRadius: "5px",
              }}
            >
              {captcha}
            </div>

            <input
              placeholder="Enter Captcha"
              value={userCaptcha}
              onChange={(e) => setUserCaptcha(e.target.value)}
            />

            <button
              type="button"
              onClick={generateCaptcha}
              style={{ marginTop: "5px" }}
            >
              Refresh
            </button>
          </div>

          {/* 🔥 LOGIN BUTTON (INSIDE CARD) */}
          <button className="login-btn" onClick={handleLogin}>
            Login
          </button>
        </div>
      </div>
    </>
  );
}