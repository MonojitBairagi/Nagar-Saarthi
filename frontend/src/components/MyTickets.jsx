import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMyTickets } from "../store/slices/ticketSlice.js";
import Header from "../layout/Header";

const MyTickets = () => {
  const dispatch = useDispatch();
  const { tickets } = useSelector((state) => state.ticket);
  const [filter, setFilter] = useState("resolved");

  useEffect(() => {
    dispatch(fetchMyTickets());
  }, [dispatch]);

  const resolvedTickets = tickets.filter((t) => t.status === "RESOLVED");
  const unresolvedTickets = tickets.filter((t) => t.status !== "RESOLVED");
  const ticketsToDisplay =
    filter === "resolved" ? resolvedTickets : unresolvedTickets;

  const formatDate = (ts) => new Date(ts).toLocaleString();

  return (
    <main className="relative flex-1 p-6 pt-28 bg-base-200 text-base-content min-h-screen">
      <Header />

      {/* Header */}
      <header className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center">
        <h2 className="text-2xl font-semibold">My Tickets</h2>
      </header>

      {/* Filter Buttons */}
      <div className="flex flex-col gap-3 sm:flex-row mt-4">
        <button
          onClick={() => setFilter("resolved")}
          className={`btn btn-outline sm:btn-wide ${
            filter === "resolved" ? "btn-primary" : ""
          }`}
        >
          Solved Complaints
        </button>
        <button
          onClick={() => setFilter("unresolved")}
          className={`btn btn-outline sm:btn-wide ${
            filter === "unresolved" ? "btn-primary" : ""
          }`}
        >
          Unsolved Complaints
        </button>
      </div>

      {/* Tickets Table */}
      {ticketsToDisplay.length > 0 ? (
        <div className="mt-6 overflow-auto bg-base-100 rounded-lg shadow-lg">
          <table className="table table-zebra w-full">
            <thead className="bg-primary text-primary-content">
              <tr>
                <th>ID</th>
                <th>Issue</th>
                <th>Status</th>
                <th>Created</th>
                {filter === "unresolved" && <th>Assigned To</th>}
              </tr>
            </thead>
            <tbody>
              {ticketsToDisplay.map((ticket, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-base-200 transition-colors"
                >
                  <td>{idx + 1}</td>
                  <td>{ticket.issue}</td>
                  <td>{ticket.status}</td>
                  <td>{formatDate(ticket.createdAt)}</td>
                  {filter === "unresolved" && (
                    <td>
                      {ticket.status === "IN PROGRESS" ? "Assigned" : "Pending"}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="card bg-base-100 shadow-md p-6 mt-6 text-center">
          <h3 className="text-2xl font-medium">
            No {filter === "resolved" ? "resolved" : "unresolved"} tickets found!
          </h3>
        </div>
      )}
    </main>
  );
};

export default MyTickets;
