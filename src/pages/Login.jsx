import { useState, useEffect } from "react";
import "../styles/login.css";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function Login() {
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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

  const handleLogin = async () => {
    if (!email.trim() || !password || !role) {
      alert("Please fill Email, Password and Role.");
      return;
    }

    // 🔥 CAPTCHA VALIDATION
    if (userCaptcha !== captcha) {
      alert("Invalid Captcha ❌");
      generateCaptcha();
      return;
    }

    try {
      let res;

      if (role === "admin") {
        res = await API.post("/adminapi/login", { username: email, password });
        localStorage.setItem(
          "user",
          JSON.stringify({
            role: "admin",
            id: res.data?.username,
            username: res.data?.username,
            email,
            raw: res.data,
          }),
        );
        navigate("/admin/dashboard");
        return;
      }

      if (role === "logistics") {
        res = await API.post("/logisticsapi/login", { email, password });
        localStorage.setItem(
          "user",
          JSON.stringify({
            role: "logistics",
            id: res.data?.id,
            name: res.data?.name,
            email: res.data?.email,
            raw: res.data,
          }),
        );
        navigate("/logistics/dashboard");
        return;
      }

      if (role === "donor") {
        res = await API.post("/donorapi/login", { email, password });
        localStorage.setItem(
          "user",
          JSON.stringify({
            role: "donor",
            donorId: res.data?.donorId,
            name: res.data?.name,
            email: res.data?.email,
            raw: res.data,
          }),
        );
        navigate("/donor/dashboard");
        return;
      }

      // recipient
      res = await API.post("/recipient/login", { email, password });
      localStorage.setItem(
        "user",
        JSON.stringify({
          role: "recipient",
          recipientId: res.data?.recipientId,
          name: res.data?.name,
          email: res.data?.email,
          raw: res.data,
        }),
      );
      navigate("/recipient/dashboard");
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.response?.data ||
        "Unable to login. Check credentials / backend.";
      alert(message);
    }
  };

  return (
    <>
      <Header />

      <div className="login-container">
        <div className="login-card">
          <h2>Login</h2>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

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

          {/* Sign Up Link */}
          <p style={{ marginTop: "20px", color: "#666", fontSize: "14px" }}>
            Don't have an account?{" "}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigate("/signup");
              }}
              style={{
                color: "#0e64bb",
                textDecoration: "none",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Sign up
            </a>
          </p>
        </div>
      </div>
    </>
  );
}