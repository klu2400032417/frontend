import { useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import "../styles/recipient.css";
import axios from "../api/axios";


export default function Recipient() {
  const context = useOutletContext();
  const section = context?.section || "home";

  const user = JSON.parse(localStorage.getItem("user"));

  const [requests, setRequests] = useState([]);

  const [formData, setFormData] = useState({
    itemName: "",
    itemDescription: "",
    quantity: "",
    emergencyType: "",
    urgencyLevel: "",
  });

  const [feedback, setFeedback] = useState({
    rating: "",
    feedback: "",
  });

  // LOAD REQUESTS
  const fetchRequests = async () => {
    try {
      const res = await axios.get(`/recipient/requests/${user?.recipientId}`);
      setRequests(res.data);
    } catch {
      console.log("Error fetching requests");
    }
  };

  useEffect(() => {
    if (user) fetchRequests();
  }, []);

  // REQUEST ITEM
  const requestItem = async () => {
    try {
      const payload = {
        ...formData,
        recipientId: user.recipientId,
      };

      await axios.post("/recipient/request", payload);
      alert("Request Submitted ✅");

      fetchRequests();

      setFormData({
        itemName: "",
        itemDescription: "",
        quantity: "",
        emergencyType: "",
        urgencyLevel: "",
      });
    } catch {
      alert("Error ❌");
    }
  };

  // STATUS
  const checkStatus = async () => {
    const res = await axios.get(`/recipient/status/${user.recipientId}`);
    alert("Status: " + res.data);
  };

  // DELIVERY DATE
  const checkDelivery = async () => {
    const res = await axios.get(`/recipient/delivery/${user.recipientId}`);
    alert("Delivery Date: " + res.data);
  };

  // FEEDBACK
  const submitFeedback = async () => {
    try {
      await axios.post(
        `/recipient/feedback?id=${user.recipientId}&rating=${feedback.rating}&feedback=${feedback.feedback}`,
      );

      alert("Feedback submitted ✅");

      setFeedback({
        rating: "",
        feedback: "",
      });
    } catch {
      alert("Feedback failed ❌");
    }
  };

  return (
    <div className="recipient-layout">
      {/* HOME */}
      {section === "home" && <h1>Welcome Recipient 👋</h1>}

      {/* REQUEST ITEM */}
      {section === "request" && (
        <>
          <h2>Request Item</h2>

          <div className="recipient-form">
            <input
              placeholder="Item Name"
              onChange={(e) =>
                setFormData({ ...formData, itemName: e.target.value })
              }
            />

            <input
              placeholder="Description"
              onChange={(e) =>
                setFormData({ ...formData, itemDescription: e.target.value })
              }
            />

            <input
              type="number"
              placeholder="Quantity"
              onChange={(e) =>
                setFormData({ ...formData, quantity: e.target.value })
              }
            />

            <input
              placeholder="Emergency Type"
              onChange={(e) =>
                setFormData({ ...formData, emergencyType: e.target.value })
              }
            />

            <input
              placeholder="Urgency Level"
              onChange={(e) =>
                setFormData({ ...formData, urgencyLevel: e.target.value })
              }
            />

            <button onClick={requestItem}>Submit</button>
          </div>
        </>
      )}

      {/* MY REQUESTS */}
      {section === "view" && (
        <>
          <h2>My Requests</h2>

          {requests.length === 0 ? (
            <p>No requests yet</p>
          ) : (
            <table className="recipient-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Item</th>
                  <th>Qty</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {requests.map((r) => (
                  <tr key={r.recipientId}>
                    <td>{r.recipientId}</td>
                    <td>{r.itemName}</td>
                    <td>{r.quantity}</td>
                    <td>{r.requestStatus || "Pending"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}

      {/* STATUS */}
      {section === "status" && (
        <>
          <h2>Status & Delivery</h2>
          <button onClick={checkStatus}>Check Status</button>
          <button onClick={checkDelivery}>Delivery Date</button>
        </>
      )}

      {/* FEEDBACK */}
      {section === "feedback" && (
        <>
          <h2>Feedback</h2>

          <div className="recipient-form">
            <input
              type="number"
              placeholder="Rating (1-5)"
              onChange={(e) =>
                setFeedback({ ...feedback, rating: e.target.value })
              }
            />

            <input
              placeholder="Feedback"
              onChange={(e) =>
                setFeedback({ ...feedback, feedback: e.target.value })
              }
            />

            <button onClick={submitFeedback}>Submit</button>
          </div>
        </>
      )}
    </div>
  );
}