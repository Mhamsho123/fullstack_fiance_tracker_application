import { useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  async function fetchUsers() {
    const response = await fetch("http://127.0.0.1:8000/users");
    const data = await response.json();

    setUsers(data);
  }

  async function createUser(event) {
    event.preventDefault();

    const response = await fetch("http://127.0.0.1:8000/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: name,
        email: email,
      }),
    });

    const data = await response.json();

    console.log("Created user:", data);

    // Clear inputs
    setName("");
    setEmail("");

    // Refresh users
    fetchUsers();
  }

  return (
    <div>
      <h1>Users</h1>

      <form onSubmit={createUser}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <button type="submit">
          Create User
        </button>
      </form>

      <button onClick={fetchUsers}>
        Get Users
      </button>

      {users.map((user) => (
        <div key={user.id}>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
}

export default App;