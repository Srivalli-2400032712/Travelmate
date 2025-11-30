import { useEffect, useState } from "react";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [homesCount, setHomesCount] = useState(0);
  const [reviewsCount, setReviewsCount] = useState(0);

  useEffect(() => {
    setUsers(JSON.parse(localStorage.getItem("tm_users") || "[]"));
    setHomesCount(JSON.parse(localStorage.getItem("tm_homestays") || "[]").length);
    setReviewsCount(JSON.parse(localStorage.getItem("tm_reviews") || "[]").length);
  }, []);

  function changeRole(userId, newRole) {
    const all = JSON.parse(localStorage.getItem("tm_users") || "[]");
    const idx = all.findIndex(u => u.id === userId);
    if (idx >= 0) {
      all[idx].role = newRole;
      localStorage.setItem("tm_users", JSON.stringify(all));
      setUsers(all);
    }
  }

  function removeUser(id) {
    if (!confirm("Remove user?")) return;
    const all = JSON.parse(localStorage.getItem("tm_users") || "[]").filter(u => u.id !== id);
    localStorage.setItem("tm_users", JSON.stringify(all));
    setUsers(all);
  }

  return (
    <section>
      <h2>Admin Dashboard</h2>
      <p>Platform stats and user management.</p>

      <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
        <div className="card"><h3>{users.length}</h3><p>Users</p></div>
        <div className="card"><h3>{homesCount}</h3><p>Homestays</p></div>
        <div className="card"><h3>{reviewsCount}</h3><p>Reviews</p></div>
      </div>

      <div style={{ marginTop: "1rem" }} className="card">
        <h3>Users</h3>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ textAlign: "left" }}>
              <th>Name</th><th>Email</th><th>Role</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} style={{ borderTop: "1px solid #eef2f6" }}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>
                  <select defaultValue={u.role} onChange={(e) => changeRole(u.id, e.target.value)}>
                    <option value="tourist">Tourist</option>
                    <option value="host">Host</option>
                    <option value="guide">Guide</option>
                    <option value="admin">Admin</option>
                  </select>
                  <button onClick={() => removeUser(u.id)} style={{ marginLeft: ".5rem" }}>Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}