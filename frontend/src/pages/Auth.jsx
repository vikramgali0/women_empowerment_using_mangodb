import React, { useState } from "react";

function Auth() {
  const [mode, setMode] = useState("login"); // "login" or "register"
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const toggleMode = () => {
    setMode((m) => (m === "login" ? "register" : "login"));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const url =
        mode === "login"
          ? "http://localhost:5000/api/auth/login"
          : "http://localhost:5000/api/auth/register";

      const body =
        mode === "login"
          ? { email: form.email, password: form.password }
          : form;

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Something went wrong.");
      } else {
        alert(`${mode === "login" ? "Logged in" : "Registered"} successfully!`);
        if (data.token) {
          localStorage.setItem("sheriseai_token", data.token);
        }
      }
    } catch (err) {
      console.error(err);
      alert("Server error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page section">
      <h1>{mode === "login" ? "Login" : "Create Account"}</h1>
      <p className="section-subtitle">
        {mode === "login"
          ? "Welcome back! Access your personalised dashboard."
          : "Create an account to save your progress and recommendations."}
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        {mode === "register" && (
          <label>
            Name
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </label>
        )}

        <label>
          Email
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            name="password"
            placeholder="********"
            value={form.password}
            onChange={handleChange}
            required
          />
        </label>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading
            ? "Please wait..."
            : mode === "login"
            ? "Login"
            : "Register"}
        </button>
      </form>

      <p style={{ marginTop: "0.75rem", fontSize: "0.85rem" }}>
        {mode === "login" ? "New here?" : "Already have an account?"}{" "}
        <button
          type="button"
          onClick={toggleMode}
          style={{
            background: "none",
            border: "none",
            color: "#fb7185",
            cursor: "pointer",
            padding: 0,
          }}
        >
          {mode === "login" ? "Create an account" : "Login instead"}
        </button>
      </p>
    </section>
  );
}

export default Auth;
    