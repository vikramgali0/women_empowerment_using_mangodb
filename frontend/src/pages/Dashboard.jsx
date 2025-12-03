import React, { useEffect, useState } from "react";

function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      window.location.href = "/login";
      return;
    }

    fetch("http://localhost:5000/api/profile/me", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setUser(data.user))
      .catch(() => window.location.href = "/login");
  }, []);

  if (!user) return <h2>Loading...</h2>;

  return (
    <section className="page section">
      <h1>Welcome, {user.name} 🎉</h1>
      <p>Your email: {user.email}</p>
      <button onClick={() => {
        localStorage.removeItem("token");
        window.location.href = "/login";
      }} className="btn btn-primary">
        Logout
      </button>
    </section>
  );
}

export default Dashboard;
