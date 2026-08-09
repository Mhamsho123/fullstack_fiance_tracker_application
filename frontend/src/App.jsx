import { useState } from "react";

function App() {
  const [users, setUsers] = useState([]);

  async function fetchUsers() {
    const response = await fetch("http://127.0.0.1:8000/users");

    console.log("Response:", response);

    const data = await response.json();

    console.log("Data:", data);

    setUsers(data);
  }

  return (
    <div>
      <h1>Users</h1>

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