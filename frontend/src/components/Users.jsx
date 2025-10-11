import React from "react";
import { useSelector } from "react-redux";
import Header from "../layout/Header";

const Users = () => {
  const { users } = useSelector((state) => state.user); // Get users from Redux state
  const { tickets } = useSelector((state) => state.ticket); // Get tickets from Redux state

  // Helper to format timestamp into DD-MM-YYYY HH:MM:SS
  const formatDate = (timeStamp) => {
    const date = new Date(timeStamp);
    const formattedDate = `${String(date.getDate()).padStart(2, "0")}-${String(
      date.getMonth() + 1
    ).padStart(2, "0")}-${date.getFullYear()}`;
    const formattedTime = `${String(date.getHours()).padStart(2, "0")}:${String(
      date.getMinutes()
    ).padStart(2, "0")}:${String(date.getSeconds()).padStart(2, "0")}`;
    return `${formattedDate} ${formattedTime}`;
  };

  // Filter users to only show registered users with role "User"
  const registeredUsers = users ? users.filter((u) => u.role === "User") : [];

  return (
    <main className="relative flex-1 p-6 pt-28 bg-base-200 min-h-screen text-base-content">
      <Header />

      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3">
        <h2 className="text-2xl font-semibold">Registered Users</h2>
      </div>

      {/* Users Table */}
      {registeredUsers.length > 0 ? (
        <div className="mt-6 overflow-x-auto">
          <table className="table table-zebra w-full">
            <thead className="bg-primary text-primary-content">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th className="text-center">No. of Tickets Added</th>
                <th className="text-center">Registered On</th>
              </tr>
            </thead>
            <tbody>
              {registeredUsers.map((user, index) => {
                // Count tickets created by this user
                const ticketsAdded = tickets.filter(
                  (t) => t.createdBy === user._id
                ).length;

                return (
                  <tr key={user._id}>
                    <th>{index + 1}</th>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.role}</td>
                    <td className="text-center">{ticketsAdded}</td>
                    <td className="text-center">{formatDate(user.createdAt)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="card bg-base-100 shadow-lg p-6 mt-6">
          <h3 className="text-3xl font-medium text-center">
            No registered users found in Library.
          </h3>
        </div>
      )}
    </main>
  );
};

export default Users;
