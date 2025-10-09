import React, { useEffect, useState } from "react";
import { BookA } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toggleReadTicketPopup, toggleCompleteTicketPopup } from "../store/slices/popupSlice.js";
import { fetchUserAssignedTickets } from "../store/slices/assignSlice.js";
import ReadTicketPopup from "../popups/ReadTicketPopup";
import CompleteTicketPopup from "../popups/CompleteTicketPopup";
import { updateTicketStatus } from "../store/slices/ticketSlice.js";
import Header from "../layout/Header";
import { toast } from "react-toastify";

const MyAssignedTickets = () => {
  const dispatch = useDispatch();

  const { completeTicketPopup, readTicketPopup } = useSelector(state => state.popup);
  const { tickets } = useSelector((state) => state.ticket);
  const { userAssignedTickets } = useSelector((state) => state.assign);

  const [readTicket, setReadTicket] = useState({});
  const [assignedTicketId, setAssignedTicketId] = useState("");
  const [email, setEmail] = useState("");
  const [filter, setFilter] = useState("completed");

  const handleCompleteTicket = async (ticketId) => {
    try {
      await dispatch(updateTicketStatus({ ticketId, status: "RESOLVED" }));
      const updatedTickets = userAssignedTickets.map((ticket) =>
        ticket._id === ticketId ? { ...ticket, status: "RESOLVED" } : ticket
      );
      dispatch({ type: "assign/setUserAssignedTickets", payload: updatedTickets });
      toast.success("Ticket marked as completed!");
    } catch {
      toast.error("Failed to complete ticket");
    }
  };

  const openReadPopup = (id) => {
    const ticket = tickets.find((ticket) => ticket._id === id);
    setReadTicket(ticket);
    dispatch(toggleReadTicketPopup());
  };

  const openCompleteTicketPopup = (ticketId, email) => {
    setAssignedTicketId(ticketId);
    setEmail(email);
    dispatch(toggleCompleteTicketPopup());
  };

  useEffect(() => {
    dispatch(fetchUserAssignedTickets());
  }, [dispatch]);

  const formatDate = (timeStamp) => new Date(timeStamp).toLocaleString();

  const completedTickets = userAssignedTickets?.filter((ticket) => ticket.completed === true);
  const nonCompletedTickets = userAssignedTickets?.filter((ticket) => ticket.completed !== true);
  const ticketsToDisplay = filter === "completed" ? completedTickets : nonCompletedTickets;

  return (
    <>
      <main className="relative flex-1 p-6 pt-28 bg-base-200 text-base-content min-h-screen">
        <Header />

        {/* Header */}
        <header className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center">
          <h2 className="text-2xl font-semibold">My Tickets</h2>
        </header>

        {/* Filter Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 mt-4">
          <button
            className={`btn btn-outline sm:btn-wide ${filter === "completed" ? "btn-primary" : ""}`}
            onClick={() => setFilter("completed")}
          >
            Completed Tickets
          </button>
          <button
            className={`btn btn-outline sm:btn-wide ${filter === "nonCompleted" ? "btn-primary" : ""}`}
            onClick={() => setFilter("nonCompleted")}
          >
            Pending Tickets
          </button>
        </div>

        {/* Tickets Table */}
        {ticketsToDisplay && ticketsToDisplay.length > 0 ? (
          <div className="mt-6 overflow-x-auto bg-base-100 rounded-lg shadow-lg">
            <table className="table table-zebra w-full">
              <thead className="bg-primary text-primary-content">
                <tr>
                  <th>ID</th>
                  <th>Ticket Issue</th>
                  <th>Date & Time</th>
                  <th>Due Date</th>
                  <th>Completed</th>
                  <th>View</th>
                </tr>
              </thead>
              <tbody>
                {ticketsToDisplay.map((ticket, index) => (
                  <tr
                    key={index}
                    className="hover:bg-base-200 transition-colors"
                  >
                    <th>{index + 1}</th>
                    <td>{ticket.ticketIssue}</td>
                    <td>{formatDate(ticket.assignedDate)}</td>
                    <td>{formatDate(ticket.dueDate)}</td>
                    <td>{ticket.completed ? "Yes" : "No"}</td>
                    <td>
                      <BookA
                        onClick={() => openReadPopup(ticket.ticketId)}
                        className="cursor-pointer hover:text-primary"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="card bg-base-100 shadow-md p-6 mt-6 text-center">
            <h3 className="text-2xl font-medium">
              No {filter === "completed" ? "completed" : "non-completed"} tickets found!
            </h3>
          </div>
        )}
      </main>

      {readTicketPopup && <ReadTicketPopup ticket={readTicket} />}
      {completeTicketPopup && <CompleteTicketPopup ticketId={assignedTicketId} email={email} />}
    </>
  );
};

export default MyAssignedTickets;
