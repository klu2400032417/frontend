import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import API from "../api/axios";
import "../styles/admin.css";

export default function Admin() {
  const context = useOutletContext();
  const section = context?.section || "home";

  const [donors, setDonors] = useState([]);
  const [recipients, setRecipients] = useState([]);
  const [coordinators, setCoordinators] = useState([]);

  const [newCoord, setNewCoord] = useState({
    name: "",
    email: "",
    phoneNumber: "",
  });

  const loadData = async () => {
    const d = await API.get("/adminapi/viewalldonor");
    const r = await API.get("/adminapi/viewallrecipient");
    const c = await API.get("/adminapi/viewalllogisticscoordinator");

    setDonors(d.data);
    setRecipients(r.data);
    setCoordinators(c.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const addCoordinator = async () => {
    await API.post("/adminapi/addlogisticcoordinator", newCoord);
    loadData();
  };

  const deleteCoordinator = async (id) => {
    await API.delete(`/adminapi/deletelogisticscoordinator/${id}`);
    loadData();
  };

  return (
    <div className="admin-container">
      {/* HOME */}
      {section === "home" && <h1>Welcome Admin 👋</h1>}

      {/* ---------------- DONORS ---------------- */}
      {section === "donors" && (
        <>
          <h2>Donors</h2>

          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Item</th>
                <th>Quantity</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {donors.map((d) => (
                <tr key={d.donorId}>
                  <td>{d.donorId}</td>
                  <td>{d.name}</td>
                  <td>{d.email}</td>
                  <td>{d.itemName}</td>
                  <td>{d.quantity}</td>
                  <td
                    className={
                      d.deliveryStatus === "Delivered"
                        ? "green-text"
                        : "red-text"
                    }
                  >
                    {d.deliveryStatus || "Pending"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {/* ---------------- RECIPIENTS ---------------- */}
      {section === "recipients" && (
        <>
          <h2>Recipients</h2>

          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Item</th>
                <th>Quantity</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recipients.map((r) => (
                <tr key={r.recipientId}>
                  <td>{r.recipientId}</td>
                  <td>{r.name}</td>
                  <td>{r.itemName}</td>
                  <td>{r.quantity}</td>
                  <td
                    className={
                      r.requestStatus === "Approved" ? "green-text" : "red-text"
                    }
                  >
                    {r.requestStatus || "Pending"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {/* ---------------- COORDINATORS ---------------- */}
      {section === "coordinators" && (
        <>
          <h2>Coordinators</h2>

          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Transport</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {coordinators.map((c) => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>{c.name}</td>
                  <td>{c.email}</td>
                  <td>{c.phoneNumber}</td>
                  <td>{c.transportType || "Not Assigned"}</td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => deleteCoordinator(c.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {/* ---------------- ADD ---------------- */}
      {section === "add" && (
        <>
          <h2>Add Coordinator</h2>

          <div className="form-box">
            <input
              placeholder="Name"
              onChange={(e) =>
                setNewCoord({ ...newCoord, name: e.target.value })
              }
            />
            <input
              placeholder="Email"
              onChange={(e) =>
                setNewCoord({ ...newCoord, email: e.target.value })
              }
            />
            <input
              placeholder="Phone"
              onChange={(e) =>
                setNewCoord({ ...newCoord, phoneNumber: e.target.value })
              }
            />

            <button onClick={addCoordinator}>Add Coordinator</button>
          </div>
        </>
      )}
    </div>
  );
}