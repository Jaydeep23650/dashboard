'use client';
import { useState } from "react";

export default function Table() {
  const [users, setUsers] = useState([
    { id: 1, name: "Jaydeep Saroj", email: "jaydeep@example.com", role: "Admin" },
    { id: 2, name: "Aarav Patel", email: "aarav.patel@example.com", role: "Manager" },
    { id: 3, name: "Priya Sharma", email: "priya.sharma@example.com", role: "User" },
    { id: 4, name: "Ravi Kumar", email: "ravi.kumar@example.com", role: "Editor" },
    { id: 5, name: "Deepanshu Verma", email: "deepanshu.verma@example.com", role: "Viewer" },
    { id: 6, name: "Neha Singh", email: "neha.singh@example.com", role: "Admin" },
    { id: 7, name: "Ankit Yadav", email: "ankit.yadav@example.com", role: "Manager" },
    { id: 8, name: "Simran Kaur", email: "simran.kaur@example.com", role: "User" },
    { id: 9, name: "Vikas Gupta", email: "vikas.gupta@example.com", role: "Editor" },
    { id: 10, name: "Sneha Reddy", email: "sneha.reddy@example.com", role: "Viewer" },
    { id: 11, name: "Aditya Mehta", email: "aditya.mehta@example.com", role: "Admin" },
    { id: 12, name: "Rohit Sharma", email: "rohit.sharma@example.com", role: "Manager" },
    { id: 13, name: "Kavya Nair", email: "kavya.nair@example.com", role: "User" },
    { id: 14, name: "Manoj Das", email: "manoj.das@example.com", role: "Editor" },
    { id: 15, name: "Isha Bhatia", email: "isha.bhatia@example.com", role: "Viewer" },
    { id: 16, name: "Tanya Verma", email: "tanya.verma@example.com", role: "Admin" },
    { id: 17, name: "Harsh Chauhan", email: "harsh.chauhan@example.com", role: "Manager" },
    { id: 18, name: "Rahul Sinha", email: "rahul.sinha@example.com", role: "User" },
    { id: 19, name: "Muskan Joshi", email: "muskan.joshi@example.com", role: "Editor" },
    { id: 20, name: "Pooja Raj", email: "pooja.raj@example.com", role: "Viewer" },
  ]);

  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 5;

  const formatValue = (value :string) =>
    value.length > 20 ? value.slice(0, 20) + "..." : value;

  const handleEdit = (id:string) => alert(`Edit user with ID: ${id}`);
  const handleDelete = (id:string) => {
    if (confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((user) => user.id !== id as unknown as number));
    }
  };

  // Pagination Logic
  const totalPages = Math.ceil(users.length / recordsPerPage);
  const startIndex = (currentPage - 1) * recordsPerPage;
  const currentUsers = users.slice(startIndex, startIndex + recordsPerPage);

  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold text-gray-700 mb-3">User Table</h2>

      <div className="border border-amber-400 rounded-lg shadow-md overflow-hidden">
        {/* Header */}
        <div className="bg-amber-100 border-b border-amber-400">
          <table className="min-w-full">
            <thead>
              <tr>
                <th className="py-2 px-4 text-left text-gray-700">ID</th>
                <th className="py-2 px-4 text-left text-gray-700">Name</th>
                <th className="py-2 px-4 text-left text-gray-700">Email</th>
                <th className="py-2 px-4 text-left text-gray-700">Role</th>
                <th className="py-2 px-4 text-center text-gray-700">Actions</th>
              </tr>
            </thead>
          </table>
        </div>

        {/* Table Body */}
        <div className="max-h-80 overflow-y-auto">
          <table className="min-w-full bg-white">
            <tbody>
              {currentUsers.map((user) => (
                <tr
                  key={user.id}
                  className="hover:bg-amber-50 transition duration-150 border-b border-amber-400"
                >
                  <td className="py-2 px-4 text-gray-600">{user.id}</td>
                  <td className="py-2 px-4 text-gray-600">{formatValue(user.name)}</td>
                  <td className="py-2 px-4 text-gray-600">{formatValue(user.email)}</td>
                  <td className="py-2 px-4 text-gray-600">{formatValue(user.role)}</td>
                  <td className="py-2 px-4 text-center">
                    <button
                      onClick={() => handleEdit(user.id.toString())}
                      className="bg-amber-400 hover:bg-amber-500 text-white text-sm px-3 py-1 rounded-md mr-2 transition"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => handleDelete(user.id.toString())}
                      className="bg-amber-600 hover:bg-amber-700 text-white text-sm px-3 py-1 rounded-md transition"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <footer className="text-black flex justify-center items-center p-4 gap-2 bg-amber-100 border-t border-amber-400 sticky bottom-0">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 border border-amber-400 rounded-md text-sm disabled:opacity-50 hover:bg-amber-200 transition"
          >
            Prev
          </button>

          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1 border border-amber-400 rounded-md text-sm ${
                currentPage === i + 1
                  ? "bg-amber-400 text-white"
                  : "hover:bg-amber-200"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-3 py-1 border border-amber-400 rounded-md text-sm disabled:opacity-50 hover:bg-amber-200 transition"
          >
            Next
          </button>
        </footer>
      </div>
    </div>
  );
}
