import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Layout from "./components/Layout";

import Admin from "./pages/Admin";
import Donor from "./pages/Donor";
import Recipient from "./pages/Recipient";
import Logistics from "./pages/Logistics";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />

      <Route path="/login" element={<Login />} />

      {/* Layout Wrapper */}
      <Route path="/dashboard" element={<Layout />}>
        <Route path="admin" element={<Admin />} />
        <Route path="donor" element={<Donor />} />
        <Route path="recipient" element={<Recipient />} />
        <Route path="logistics" element={<Logistics />} />
      </Route>
    </Routes>
  );
}
