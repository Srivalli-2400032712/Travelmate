import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "", role: "tourist" });
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.password) {
      setError("All fields are required.");
      return;
    }
    if (!form.email.includes("@")) {
      setError("Enter a valid email.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password should be at least 6 characters.");
      return;
    }

    try {
      const user = register(form.name, form.email, form.password, form.role);

      // route by role
      if (user.role === "admin") navigate("/dashboard/admin");
      else if (user.role === "guide") navigate("/dashboard/guide");
      else if (user.role === "host") navigate("/dashboard/host");
      else navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section style={{ maxWidth: 480, margin: "2rem auto" }}>
      <h2>Create Account</h2>
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: ".6rem" }}>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Full name" required />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" type="email" required />
        <input name="password" value={form.password} onChange={handleChange} placeholder="Password" type="password" required />
        <select name="role" value={form.role} onChange={handleChange}>
          <option value="tourist">Tourist</option>
          <option value="host">Homestay Host</option>
          <option value="guide">Local Guide</option>
          <option value="admin">Admin</option>
        </select>

        {error && <div style={{ color: "red" }}>{error}</div>}
        <button type="submit">Register</button>
      </form>
    </section>
  );
}