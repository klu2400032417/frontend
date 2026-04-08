import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import axios from "../api/axios";
import "../styles/logistics.css";

export default function Logistics() {
  const context = useOutletContext();
  const section = context?.section || "home";

  const [donors, setDonors] = useState([]);
  const [recipients, setRecipients] = useState([]);

  const loadData = async () => {
    try {
      const d = await axios.get("/logisticsapi/viewdonors");
      const r = await axios.get("/logisticsapi/viewrecipients");

      setDonors(d.data);
      setRecipients(r.data);
    } catch (err) {
      console.log("Error loading data ❌");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="logistics-container">
      {/* HOME */}
      {section === "home" && <h1>Welcome Logistics 👋</h1>}

      {/* ---------------- DONORS ---------------- */}
      {section === "donors" && (
        <>
          <h2>Donors</h2>

          {donors.length === 0 ? (
            <p>No donors available</p>
          ) : (
            <table className="logistics-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Item</th>
                  <th>Address</th>
                </tr>
              </thead>

              <tbody>
                {donors.map((d) => (
                  <tr key={d.donorId}>
                    <td>{d.donorId}</td>
                    <td>{d.name}</td>
                    <td>{d.email}</td>
                    <td>{d.itemName}</td>
                    <td>{d.address}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}

      {/* ---------------- RECIPIENTS ---------------- */}
      {section === "recipients" && (
        <>
          <h2>Recipients</h2>

          {recipients.length === 0 ? (
            <p>No recipients available</p>
          ) : (
            <table className="logistics-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Item</th>
                  <th>Location</th>
                </tr>
              </thead>

              <tbody>
                {recipients.map((r) => (
                  <tr key={r.recipientId}>
                    <td>{r.recipientId}</td>
                    <td>{r.name}</td>
                    <td>{r.email}</td>
                    <td>{r.itemName}</td>
                    <td>{r.location}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}

      {/* ---------------- TASKS ---------------- */}
      {section === "tasks" && (
        <>
          <h2>Logistics Tasks</h2>

          {donors.length === 0 ? (
            <p>No data available for tasks</p>
          ) : (
            <p>Select actions from logistics cards (next step)</p>
          )}
        </>
      )}
    </div>
  );
}