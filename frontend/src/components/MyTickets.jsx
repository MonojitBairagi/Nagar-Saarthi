import React, { useEffect, useState } from "react";
import { Eye } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMyTickets } from "../store/slices/ticketSlice";
import Header from "../layout/Header";

const MyTickets = () => {
  const dispatch = useDispatch();
  const { tickets } = useSelector((state) => state.ticket);
  const [filter, setFilter] = useState("resolved");

  useEffect(() => {
    dispatch(fetchMyTickets());
  }, [dispatch]);

  const resolvedTickets = tickets.filter(
    (t) => t.status === "RESOLVED"
  );
  const unresolvedTickets = tickets.filter(
    (t) => t.status !== "RESOLVED"
  );
  const ticketsToDisplay = filter === "resolved" ? resolvedTickets : unresolvedTickets;

  const formatDate = (ts) => new Date(ts).toLocaleString();

  return (
    <main className="relative flex-1 p-6 pt-28 bg-[#F8FAFC] text-[#001F3F]">
      <Header />

      <header className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center">
        <h2 className="text-xl font-medium md:text-2xl md:font-semibold">My Tickets</h2>
      </header>

      <div className="flex flex-col gap-3 sm:flex-row md:items-center mt-4">
        <button
          onClick={() => setFilter("resolved")}
          className={`w-full sm:w-72 py-2 border-2 font-semibold rounded ${
            filter === "resolved"
              ? "bg-[#001F3F] text-white border-[#001F3F]"
              : "bg-gray-200 text-black border-gray-200"
          }`}
        >
          Solved Complaints
        </button>
        <button
          onClick={() => setFilter("unresolved")}
          className={`w-full sm:w-72 py-2 border-2 font-semibold rounded ${
            filter === "unresolved"
              ? "bg-[#001F3F] text-white border-[#001F3F]"
              : "bg-gray-200 text-black border-gray-200"
          }`}
        >
          Unsolved Complaints
        </button>
      </div>

      {ticketsToDisplay.length > 0 ? (
        <div className="mt-6 overflow-auto bg-white rounded-md shadow-lg">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-[#003366] text-white">
                <th className="px-4 py-2 text-left">ID</th>
                <th className="px-4 py-2 text-left">Issue</th>
                <th className="px-4 py-2 text-left">Status</th>
                <th className="px-4 py-2 text-left">Created</th>
                {filter === "unresolved" && (<th className="px-4 py-2 text-left">Assigned To </th>)}
              </tr>
            </thead>
            <tbody>
              {ticketsToDisplay.map((ticket, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? "bg-[#f1f5f9]" : ""}>
                  <td className="px-4 py-2">{idx + 1}</td>
                  <td className="px-4 py-2">{ticket.issue}</td>
                  <td className="px-4 py-2">{ticket.status}</td>
                  <td className="px-4 py-2">{formatDate(ticket.createdAt)}</td>
                  {filter === "unresolved" && (<td className="px-4 py-2">{ticket.status === "IN PROGRESS" ? "Assigned" : "Pending"}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <h3 className="text-3xl mt-5 font-medium text-center">
          No {filter === "resolved" ? "resolved" : "unresolved"} tickets found!
        </h3>
      )}
    </main>
  );
};

export default MyTickets;
