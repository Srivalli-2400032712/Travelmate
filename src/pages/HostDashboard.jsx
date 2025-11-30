// src/pages/HostDashboard.jsx
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

export default function HostDashboard() {
  const { user } = useAuth();

  const KEY_HOMES = "tm_homestays";
  const KEY_BOOKINGS = "tm_bookings";

  const [myHomes, setMyHomes] = useState([]);
  const [myBookings, setMyBookings] = useState([]);

  const [form, setForm] = useState({
    name: "",
    location: "",
    price: "",
    facilities: "",
    image: "",
  });

  const [editingId, setEditingId] = useState(null);

  // Load data
  useEffect(() => {
    const homes = JSON.parse(localStorage.getItem(KEY_HOMES) || "[]");
    const bookings = JSON.parse(localStorage.getItem(KEY_BOOKINGS) || "[]");

    setMyHomes(homes.filter((h) => h.ownerId === user.id));
    setMyBookings(bookings.filter((b) => b.hostId === user.id));
  }, [user]);

  function persistHomes(updated) {
    const all = JSON.parse(localStorage.getItem(KEY_HOMES) || "[]");
    const others = all.filter((h) => h.ownerId !== user.id);
    const merged = [...others, ...updated];
    localStorage.setItem(KEY_HOMES, JSON.stringify(merged));
    setMyHomes(updated);
  }

  function persistBookings(updated) {
    const all = JSON.parse(localStorage.getItem(KEY_BOOKINGS) || "[]");
    const others = all.filter((b) => b.hostId !== user.id);
    const merged = [...others, ...updated];
    localStorage.setItem(KEY_BOOKINGS, JSON.stringify(merged));
    setMyBookings(updated);
  }

  // Add or edit homestay
  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name || !form.location || !form.price) {
      alert("Name, location and price are required.");
      return;
    }

    const updatedList = [...myHomes];

    if (editingId) {
      // edit mode
      const idx = updatedList.findIndex((h) => h.id === editingId);
      updatedList[idx] = {
        ...updatedList[idx],
        ...form,
        price: Number(form.price),
      };
      persistHomes(updatedList);
      setEditingId(null);
      alert("Updated successfully!");
    } else {
      // add new
      const newHome = {
        id: Date.now(),
        ownerId: user.id,
        ...form,
        price: Number(form.price),
      };
      updatedList.push(newHome);
      persistHomes(updatedList);
      alert("Homestay added!");
    }

    setForm({
      name: "",
      location: "",
      price: "",
      facilities: "",
      image: "",
    });
  }

  // Delete homestay
  function deleteHome(id) {
    if (!confirm("Delete this homestay?")) return;

    const updated = myHomes.filter((h) => h.id !== id);
    persistHomes(updated);

    // remove bookings for this homestay
    const allB = JSON.parse(localStorage.getItem(KEY_BOOKINGS) || "[]").filter(
      (b) => !(b.hostId === user.id && b.itemId === id)
    );
    localStorage.setItem(KEY_BOOKINGS, JSON.stringify(allB));
    setMyBookings(allB.filter((b) => b.hostId === user.id));
  }

  // Edit button
  function editHome(h) {
    setEditingId(h.id);
    setForm({
      name: h.name,
      location: h.location,
      price: h.price,
      facilities: h.facilities,
      image: h.image,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Booking actions
  function updateBooking(id, status) {
    const updated = myBookings.map((b) =>
      b.id === id ? { ...b, status } : b
    );
    persistBookings(updated);
  }

  // earnings
  const earnings = myBookings
    .filter((b) => b.status === "confirmed")
    .reduce((sum, b) => sum + (b.amount || 0), 0);

  return (
    <section style={{ maxWidth: "1100px", margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Homestay Host Dashboard</h1>
      <p style={{ color: "#64748b" }}>Manage your homestays & bookings.</p>

      {/* profile */}
      <div className="card" style={{ marginTop: "1.2rem", display: "flex", justifyContent: "space-between" }}>
        <div>
          <h2>{user.name}</h2>
          <p style={{ color: "#64748b" }}>{user.email}</p>
          <p style={{ marginTop: 6, fontSize: 13, color: "#94a3b8" }}>
            Role: Homestay Host
          </p>
        </div>
        <img
          src="https://cdn-icons-png.flaticon.com/512/1047/1047711.png"
          style={{ width: 70 }}
        />
      </div>

      {/* stats */}
      <div style={{ display: "grid", gap: "1rem", marginTop: "1rem", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
        <StatCard title="Total Homestays" value={myHomes.length} />
        <StatCard title="Bookings" value={myBookings.length} />
        <StatCard title="Confirmed" value={myBookings.filter(b => b.status === "confirmed").length} />
        <StatCard title="Earnings" value={`₹${earnings}`} />
      </div>

      {/* add / edit homestay */}
      <div className="card" style={{ marginTop: "1.5rem" }}>
        <h2>{editingId ? "Edit Homestay" : "Add New Homestay"}</h2>

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))" }}>
          <label>
            Name
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </label>

          <label>
            Location
            <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          </label>

          <label>
            Price per night (₹)
            <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          </label>

          <label>
            Facilities
            <input value={form.facilities} onChange={(e) => setForm({ ...form, facilities: e.target.value })} />
          </label>

          <label>
            Image URL
            <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
          </label>

          <div style={{ gridColumn: "1/-1" }}>
            <button type="submit">
              {editingId ? "Update Homestay" : "Add Homestay"}
            </button>
          </div>
        </form>
      </div>

      {/* my homestays */}
      <div className="card" style={{ marginTop: "1.5rem" }}>
        <h2>My Homestays</h2>

        {myHomes.length === 0 ? (
          <p style={{ color: "#64748b" }}>No homestays added yet.</p>
        ) : (
          myHomes.map((h) => (
            <div
              key={h.id}
              style={{
                padding: "1rem",
                borderRadius: 8,
                marginBottom: "1rem",
                background: "#f8fafc",
                borderLeft: "4px solid #2563eb",
                display: "flex",
                gap: "1rem",
              }}
            >
              <img
                src={h.image || "https://placehold.co/200x140?text=No+Image"}
                style={{ width: 200, height: 140, objectFit: "cover", borderRadius: 6 }}
              />

              <div style={{ flex: 1 }}>
                <h3>{h.name}</h3>
                <p>{h.location}</p>
                <p>₹{h.price} / night</p>
                <p style={{ color: "#6b7280" }}>{h.facilities}</p>

                <div style={{ marginTop: 6, display: "flex", gap: 8 }}>
                  <button className="btn-sm" onClick={() => editHome(h)}>Edit</button>
                  <button className="btn-danger btn-sm" onClick={() => deleteHome(h.id)}>Delete</button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* bookings */}
      <div className="card" style={{ marginTop: "1.5rem" }}>
        <h2>Homestay Bookings</h2>

        {myBookings.length === 0 ? (
          <p style={{ color: "#64748b" }}>No bookings yet.</p>
        ) : (
          myBookings.map((b) => (
            <div
              key={b.id}
              style={{
                padding: "1rem",
                borderRadius: 8,
                marginBottom: "1rem",
                border: "1px solid #e2e8f0",
              }}
            >
              <strong>{b.homestayName}</strong>
              <p>Guest: {b.userName}</p>
              <p>Amount: ₹{b.amount}</p>
              <p>Status: {b.status}</p>

              <div style={{ marginTop: 6, display: "flex", gap: 8 }}>
                {b.status === "pending" && (
                  <>
                    <button className="btn-primary btn-sm" onClick={() => updateBooking(b.id, "confirmed")}>Confirm</button>
                    <button className="btn-danger btn-sm" onClick={() => updateBooking(b.id, "cancelled")}>Cancel</button>
                  </>
                )}

                <button
                  className="btn-sm"
                  onClick={() => {
                    const all = JSON.parse(localStorage.getItem(KEY_BOOKINGS) || "[]").filter((x) => x.id !== b.id);
                    localStorage.setItem(KEY_BOOKINGS, JSON.stringify(all));
                    setMyBookings(all.filter((x) => x.hostId === user.id));
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* tasks */}
      <div className="card" style={{ marginTop: "1.5rem" }}>
        <h2>Today's Tasks</h2>
        <ul>
          <li>🏡 Update homestay photos</li>
          <li>📩 Respond to guest messages</li>
          <li>💵 Review pricing for weekend bookings</li>
        </ul>
      </div>
    </section>
  );
}

// stat card
function StatCard({ title, value }) {
  return (
    <div className="card" style={{ textAlign: "center", padding: "1rem" }}>
      <p style={{ color: "#64748b" }}>{title}</p>
      <p style={{ fontSize: 22, fontWeight: 700 }}>{value}</p>
    </div>
  );
}