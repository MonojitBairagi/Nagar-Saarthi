import React, { useEffect, useState } from "react";
import { BookA, NotebookPen } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  toggleAddTicketPopup,
  toggleReadTicketPopup,
  toggleRecordTicketPopup,
} from "../store/slices/popupSlice.js";
import {
  fetchAllTickets,
  resetTicketSlice,
  updateTicketStatus,
} from "../store/slices/ticketSlice.js";
import { fetchAllAssignedTickets, resetAssignSlice } from "../store/slices/assignSlice.js";
import Header from "../layout/Header";
import AddTicketPopup from "../popups/AddTicketPopup";
import ReadTicketPopup from "../popups/ReadTicketPopup";
import RecordTicketPopup from "../popups/RecordTicketPopup";

const TicketManagement = () => {
  const dispatch = useDispatch();
  const { loading, error, message, tickets = [] } = useSelector((state) => state.ticket);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { addTicketPopup, readTicketPopup, recordTicketPopup } = useSelector((state) => state.popup);

  const [readTicket, setReadTicket] = useState(null);
  const [assignTicketId, setAssignTicketId] = useState("");
  const [searchedKeyword, setSearchedKeyword] = useState("");

  const openReadPopup = (id) => {
    const ticket = tickets.find((ticket) => ticket._id === id);
    setReadTicket(ticket || {});
    dispatch(toggleReadTicketPopup());
  };

  const openRecordTicketPopup = (ticketId) => {
    setAssignTicketId(ticketId);
    dispatch(toggleRecordTicketPopup());
  };

  const handleStatusChange = async (ticketId, newStatus) => {
    try {
      await dispatch(updateTicketStatus({ ticketId, status: newStatus })).unwrap();
      toast.success("Status updated successfully!");
      dispatch(fetchAllTickets());
    } catch {
      toast.error("Failed to update status");
    }
  };

  useEffect(() => {
    if (message) {
      toast.success(message);
      dispatch(resetTicketSlice());
    }
    if (error) {
      toast.error(error);
      dispatch(resetTicketSlice());
    }
  }, [message, error, dispatch]);

  const handleSearch = (e) => setSearchedKeyword(e.target.value.toLowerCase());

  const searchedTickets = tickets.filter(
    (ticket) =>
      ticket.issue?.toLowerCase().includes(searchedKeyword) ||
      ticket.location?.toLowerCase().includes(searchedKeyword) ||
      ticket.createdAt?.toString().toLowerCase().includes(searchedKeyword)
  );

  const formatDate = (ts) => new Date(ts).toLocaleString();

  return (
    <>
      <main className="relative flex-1 p-6 pt-28 bg-base-200 min-h-screen text-base-content">
        <Header />

        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
          <h2 className="text-2xl font-semibold">
            {user?.role === "Admin" ? "Ticket Management" : "Tickets"}
          </h2>
          <div className="flex flex-col lg:flex-row gap-4">
            {isAuthenticated && user?.role === "User" && (
              <button
                className="btn btn-outline btn-primary"
                onClick={() => dispatch(toggleAddTicketPopup())}
              >
                + Generate Ticket
              </button>
            )}
            <input
              type="text"
              placeholder="Search tickets..."
              className="input input-bordered w-full sm:w-52"
              value={searchedKeyword}
              onChange={handleSearch}
            />
          </div>
        </div>

        {/* Table */}
        {tickets && tickets.length > 0 ? (
          <div className="mt-6 overflow-auto bg-base-100 rounded-lg shadow-lg">
            <table className="table w-full table-zebra">
              <thead>
                <tr className="bg-primary text-primary-content">
                  <th>ID</th>
                  <th>ISSUE</th>
                  <th>LOCATION</th>
                  <th>DATE</th>
                  <th>IMAGE</th>
                  <th>CURRENT STATUS</th>
                  {isAuthenticated && user?.role === "Admin" && <th className="text-center">Assign Staff</th>}
                </tr>
              </thead>
              <tbody>
                {searchedTickets.map((ticket, index) => (
                  <tr
                    key={ticket._id}
                    className="hover:bg-base-200 transition-colors"
                  >
                    <td>{index + 1}</td>
                    <td>{ticket.issue}</td>
                    <td>{ticket.location}</td>
                    <td>{formatDate(ticket.createdAt)}</td>
                    <td>
                      {ticket.ticketImage ? (
                        <img
                          src={ticket.ticketImage}
                          alt={ticket.issue}
                          className="w-16 h-16 object-cover rounded-md"
                        />
                      ) : (
                        "No Image"
                      )}
                    </td>
                    <td>
                      {user?.role === "Admin" ? (
                        <select
                          value={ticket.status}
                          onChange={(e) =>
                            handleStatusChange(ticket._id, e.target.value)
                          }
                          className="select select-bordered select-sm w-full max-w-xs"
                        >
                          <option value="OPEN">OPEN</option>
                          <option value="IN PROGRESS">IN PROGRESS</option>
                          <option value="RESOLVED">RESOLVED</option>
                        </select>
                      ) : (
                        ticket.status
                      )}
                    </td>
                    {isAuthenticated && user?.role === "Admin" && (
                      <td className="flex space-x-2 justify-center">
                        <BookA
                          className="cursor-pointer hover:text-primary"
                          onClick={() => openReadPopup(ticket._id)}
                        />
                        <NotebookPen
                          className="cursor-pointer hover:text-primary"
                          onClick={() => openRecordTicketPopup(ticket._id)}
                        />
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="card shadow bg-base-100 p-6 mt-6 text-center">
            <h3 className="text-2xl font-medium">No tickets found!</h3>
          </div>
        )}
      </main>

      {/* Popups */}
      {addTicketPopup && <AddTicketPopup />}
      {readTicketPopup && readTicket && <ReadTicketPopup ticket={readTicket} />}
      {recordTicketPopup && <RecordTicketPopup ticketId={assignTicketId} />}
    </>
  );
};

export default TicketManagement;
