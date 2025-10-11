import React from "react";
import { useSelector } from "react-redux";
import Header from "../layout/Header";

const Staff = () => {
  const { users } = useSelector((state) => state.user);

  // Format timestamp into DD-MM-YYYY HH:MM:SS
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

  // Filter only staff users
  const staffUsers = users ? users.filter((u) => u.role === "Staff") : [];

  return (
    <main className="relative flex-1 p-6 pt-28 bg-base-200 min-h-screen text-base-content">
      <Header />

      {/* Page header */}
      <header className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center">
        <h2 className="text-2xl font-semibold">Registered Staff</h2>
      </header>

      {/* Staff Table */}
      {staffUsers.length > 0 ? (
        <div className="mt-6 overflow-auto bg-base-100 rounded-lg shadow-lg">
          <table className="table table-zebra table-compact w-full">
            <thead className="bg-primary text-primary-content">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th className="text-center">No. of Complaints Assigned</th>
                <th className="text-center">Registered On</th>
              </tr>
            </thead>
            <tbody>
              {staffUsers.map((user, index) => (
                <tr
                  key={user._id}
                  className="hover:bg-base-200 transition-colors"
                >
                  <th>{index + 1}</th>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td className="text-center">{user?.assignTickets?.length || 0}</td>
                  <td className="text-center">{formatDate(user.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="card bg-base-100 shadow-md p-6 mt-6 text-center">
          <h3 className="text-2xl font-medium">No registered staff found.</h3>
        </div>
      )}
    </main>
  );
};

export default Staff;
