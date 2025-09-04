import React, { useEffect, useState } from "react"
import { useContext } from "react";
import { AuthContext } from "./AutherContext";
export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const {login}=useContext(AuthContext);
  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await res.json();
        setUsers(data);
      } catch (error) {
        console.error("Failed to fetch users:", error);
      }
    }

    fetchUsers();
  }, []);

  return (
    <div className="admin-users">
      {login?(
        <div>
        <div>
        <h1>Welcome to the Dashboard!!</h1>
        </div>
      <h2>👤 Registered Users</h2>
      <table className="user-table">
        <thead>
          <tr>
            <th>#ID</th>
            <th>Full Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => (
            <tr key={index}>
              <td>{user?.id}</td>
              <td>{user?.name}</td>
              <td>{user?.email}</td>
              <td>{user?.role || "Customer"}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
      ):(
    <div>
    <p>Access should be denied</p>  
    </div>
)}
</div>
  );
}
