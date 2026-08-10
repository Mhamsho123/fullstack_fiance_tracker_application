import { useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // GET USERS
  async function fetchUsers() {
    try {
      const response = await fetch("http://127.0.0.1:8000/users");

      if (!response.ok) {
        throw new Error(`GET failed: ${response.status}`);
      }

      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  }

  // CREATE USER
  async function createUser(event) {
    event.preventDefault();

    try {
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

      if (!response.ok) {
        console.error("Create failed:", data);
        return;
      }

      console.log("Created user:", data);

      setName("");
      setEmail("");

      fetchUsers();
    } catch (error) {
      console.error("Error creating user:", error);
    }
  }

  // UPDATE USER
  async function updateUser(user) {
    const newName = prompt("Enter new name:", user.name);
    const newEmail = prompt("Enter new email:", user.email);

    if (newName === null || newEmail === null) {
      return;
    }

    if (!newName.trim() || !newEmail.trim()) {
      alert("Name and email cannot be empty.");
      return;
    }

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/users/${user.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: newName,
            email: newEmail,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        console.error("Update failed:", data);
        alert(data.detail || "Failed to update user.");
        return;
      }

      console.log("Updated user:", data);

      fetchUsers();
    } catch (error) {
      console.error("Error updating user:", error);
    }
  }

  // DELETE USER
  async function deleteUser(id) {
    try {
      const response = await fetch(
        `http://127.0.0.1:8000/users/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        const data = await response.json();
        console.error("Delete failed:", data);
        return;
      }

      console.log("User deleted");

      fetchUsers();
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  }

  return (
    <div>
      <h1>Users</h1>

      {/* CREATE */}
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

      <br />

      {/* GET */}
      <button onClick={fetchUsers}>
        Get Users
      </button>

      {/* USERS */}
      {users.map((user) => (
        <div key={user.id}>
          <h2>{user.name}</h2>
          <p>{user.email}</p>

          {/* PATCH */}
          <button onClick={() => updateUser(user)}>
            Update
          </button>

          {/* DELETE */}
          <button onClick={() => deleteUser(user.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;