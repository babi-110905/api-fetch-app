import React, { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        if (!response.ok) throw new Error("Failed to fetch data");
        return response.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <h3>Loading data...</h3>;
  if (error) return <h3 style={{ color: "red" }}>Error: {error}</h3>;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🌐 User Data from API</h1>
      {users.map((user) => (
        <div
          key={user.id}
          style={{
            margin: "10px 0",
            padding: "10px",
            background: "#f2f2f2",
            borderRadius: "10px",
          }}
        >
          <h3>{user.name}</h3>
          <p>📧 {user.email}</p>
          <p>🏙️ {user.address.city}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
