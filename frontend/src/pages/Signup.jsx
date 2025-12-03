import React, { useState } from "react";

function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Signup failed");
      } else {
        alert("Account created 🎉 Login now.");
        window.location.href = "/login";
      }
    } catch (err) {
      alert("Server error. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page section">
      <h1>Signup</h1>
      <form onSubmit={handleSubmit} className="contact-form">
        <label>Name</label>
        <input name="name" required value={form.name} onChange={handleChange} />

        <label>Email</label>
        <input type="email" name="email" required value={form.email} onChange={handleChange} />

        <label>Password</label>
        <input type="password" name="password" required value={form.password} onChange={handleChange} />

        <button type="submit" disabled={loading} className="btn btn-primary">
          {loading ? "Creating..." : "Create Account"}
        </button>
      </form>
    </section>
  );
}

export default Signup;
