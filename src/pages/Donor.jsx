import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import axios from "../api/axios";
import "../styles/donor.css";

export default function Donor() {
  const context = useOutletContext();
  const section = context?.section || "home";

  const user = JSON.parse(localStorage.getItem("user"));

  const [donations, setDonations] = useState([]);

  const [formData, setFormData] = useState({
    donationCategory: "",
    itemName: "",
    itemDescription: "",
    quantity: "",
    itemCondition: "",
    availabilityDate: "",
    expiryDate: "",
  });

  // LOAD DONATIONS
  const fetchDonations = async () => {
    try {
      const res = await axios.get(`/donorapi/myDonations/${user?.donorId}`);
      setDonations(res.data);
    } catch {
      console.log("Error loading donations");
    }
  };

  useEffect(() => {
    if (user) fetchDonations();
  }, []);

  // ADD DONATION
  const addDonation = async () => {
    try {
      const payload = {
        ...formData,
        donor: {
          donorId: user.donorId,
        },
      };

      await axios.post("/donorapi/addDonation", payload);
      alert("Donation Added ✅");

      fetchDonations();

      setFormData({
        donationCategory: "",
        itemName: "",
        itemDescription: "",
        quantity: "",
        itemCondition: "",
        availabilityDate: "",
        expiryDate: "",
      });
    } catch {
      alert("Error ❌");
    }
  };

  // STATUS
  const checkStatus = async () => {
    const res = await axios.get(`/donorapi/status/${user.donorId}`);
    alert(res.data);
  };

  return (
    <div className="donor-layout">
      {/* HOME */}
      {section === "home" && <h1>Welcome Donor 👋</h1>}

      {/* ADD DONATION */}
      {section === "add" && (
        <>
          <h2>Add Donation</h2>

          <div className="donor-form">
            <input
              name="donationCategory"
              placeholder="Category"
              value={formData.donationCategory}
              onChange={(e) =>
                setFormData({ ...formData, donationCategory: e.target.value })
              }
            />

            <input
              name="itemName"
              placeholder="Item Name"
              value={formData.itemName}
              onChange={(e) =>
                setFormData({ ...formData, itemName: e.target.value })
              }
            />

            <input
              name="itemDescription"
              placeholder="Description"
              value={formData.itemDescription}
              onChange={(e) =>
                setFormData({ ...formData, itemDescription: e.target.value })
              }
            />

            <input
              type="number"
              name="quantity"
              placeholder="Quantity"
              value={formData.quantity}
              onChange={(e) =>
                setFormData({ ...formData, quantity: e.target.value })
              }
            />

            <input
              name="itemCondition"
              placeholder="Condition"
              value={formData.itemCondition}
              onChange={(e) =>
                setFormData({ ...formData, itemCondition: e.target.value })
              }
            />

            <input
              type="date"
              value={formData.availabilityDate}
              onChange={(e) =>
                setFormData({ ...formData, availabilityDate: e.target.value })
              }
            />

            <input
              type="date"
              value={formData.expiryDate}
              onChange={(e) =>
                setFormData({ ...formData, expiryDate: e.target.value })
              }
            />

            <button onClick={addDonation}>Add</button>
          </div>
        </>
      )}

      {/* VIEW DONATIONS */}
      {section === "view" && (
        <>
          <h2>My Donations</h2>

          {donations.length === 0 ? (
            <p>No donations yet</p>
          ) : (
            <table className="donor-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Item</th>
                  <th>Category</th>
                  <th>Qty</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {donations.map((d) => (
                  <tr key={d.donationId}>
                    <td>{d.donationId}</td>
                    <td>{d.itemName}</td>
                    <td>{d.donationCategory}</td>
                    <td>{d.quantity}</td>
                    <td>{d.deliveryStatus || "Pending"}</td>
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
          <h2>Check Delivery Status</h2>
          <button onClick={checkStatus}>Check Status</button>
        </>
      )}
    </div>
  );
}