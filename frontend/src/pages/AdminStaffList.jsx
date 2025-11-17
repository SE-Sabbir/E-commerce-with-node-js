import axios from 'axios';
import React, { useEffect, useState } from 'react'

const AdminStaffList = () => {
  const [users, setUsers] = useState([]);

  // Fetch Users
  const fetchUsers = async () => {
    const response = await axios.get("http://localhost:8000/auth/all-staff-list");
    setUsers(response.data);
  };

  // Delete Staff
  const deleteStaff = async (id, userRole) => {
    if (userRole === "Admin") {
      alert("Admin cannot be deleted");
      return;
    }
    console.log('click hossa')
    await axios.delete(`http://localhost:8000/auth/delete-staff/${id}`);
    fetchUsers(); // refresh
  };
console.log(users)
  useEffect(() => {
    fetchUsers();
  }, []);
  return (
    <div className="bg-white shadow-sm border border-gray-200 rounded-lg p-5">
      <h2 className="text-xl font-semibold mb-4">Admin & Staff List</h2>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="py-3 px-4 text-sm font-medium text-gray-600">
                Name
              </th>
              <th className="py-3 px-4 text-sm font-medium text-gray-600">
                Email
              </th>
              <th className="py-3 px-4 text-sm font-medium text-gray-600">
                Role
              </th>
              <th className="py-3 px-4 text-sm font-medium text-gray-600">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user._id} className="border-b hover:bg-gray-50">
                <td className="py-3 px-4">{user.userName}</td>
                <td className="py-3 px-4">{user.email}</td>
                <td className="py-3 px-4">
                  <span
                    className={`px-2 py-1 rounded text-md font-medium ${
                      user.userRole === "Admin"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {user.userRole}
                  </span>
                </td>
                <td className="py-3 px-4">
                  {user.userRole !== "Admin" ? (
                    <button
                      onClick={() => deleteStaff(user._id, user.userRole)}
                      className="px-3 py-1 text-sm bg-red-100 text-red-600 rounded hover:bg-red-200"
                    >
                      Delete
                    </button>
                  ) : (
                    <span className="text-gray-400">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminStaffList