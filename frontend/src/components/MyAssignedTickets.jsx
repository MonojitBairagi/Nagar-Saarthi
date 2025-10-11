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
  const { completeTicketPopup, readTicketPopup } = useSelector((state) => state.popup);
  const { tickets } = useSelector((state) => state.ticket);
  const { userAssignedTickets } = useSelector((state) => state.assign);

  const [readTicket, setReadTicket] = useState({}); // ticket data for read popup
  const [assignedTicketId, setAssignedTicketId] = useState(""); // for complete popup
  const [email, setEmail] = useState(""); // for complete popup
  const [filter, setFilter] = useState("completed"); // completed / nonCompleted tickets

  // Open Read Ticket Popup
  const openReadPopup = (id) => {
    const ticket = tickets.find((ticket) => ticket._id === id);
    setReadTicket(ticket);
    dispatch(toggleReadTicketPopup());
  };

  // Open Complete Ticket Popup
  const openCompleteTicketPopup = (ticketId, email) => {
    setAssignedTicketId(ticketId);
    setEmail(email);
    dispatch(toggleCompleteTicketPopup());
  };

  // Fetch user's assigned tickets on component mount
  useEffect(() => {
    dispatch(fetchUserAssignedTickets());
  }, [dispatch]);

  // Mark ticket as completed
  const handleMarkAsCompleted = (ticketId) => {
    dispatch(updateTicketStatus({ ticketId, status: "RESOLVED" }))
      .then(() => {
        toast.success("Ticket marked as completed!");
      })
      .catch(() => toast.error("Failed to mark ticket as completed"));
  };

  // Format date for display
  const formatDate = (timeStamp) => new Date(timeStamp).toLocaleString();

  // Filter and sort tickets
  const completedTickets = userAssignedTickets
    ?.filter((ticket) => ticket.completed === true)
    .sort((a, b) => new Date(a.addedDate) - new Date(b.addedDate));

  const nonCompletedTickets = userAssignedTickets
    ?.filter((ticket) => ticket.completed !== true)
    .sort((a, b) => new Date(a.addedDate) - new Date(b.addedDate));

  const ticketsToDisplay = filter === "completed" ? completedTickets : nonCompletedTickets;

  // Check if ticket is overdue
  const isOverdue = (dueDate) => new Date(dueDate) < new Date();

  return (
    <>
      <main className="relative flex-1 p-6 pt-28 bg-base-200 text-base-content min-h-screen">
        <Header />

        {/* Page header */}
        <header className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center">
          <h2 className="text-2xl font-semibold">My Tickets</h2>
        </header>

        {/* Filter buttons */}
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
                  {filter === "nonCompleted" && <th>Update Status</th>}
                  <th>View</th>
                </tr>
              </thead>
              <tbody>
                {ticketsToDisplay.map((ticket, index) => (
                  <tr
                    key={index}
                    className={`hover:bg-base-200 transition-colors ${
                      filter === "nonCompleted" && isOverdue(ticket.dueDate) ? "bg-red-200" : ""
                    }`} // Highlight overdue tickets
                  >
                    <th>{index + 1}</th>
                    <td>{ticket.ticketIssue}</td>
                    <td>{formatDate(ticket.assignedDate)}</td>
                    <td>{formatDate(ticket.dueDate)}</td>
                    <td>{ticket.completed ? "Yes" : "No"}</td>

                    {/* Mark as completed button for non-completed tickets */}
                    {filter === "nonCompleted" && (
                      <td>
                        <button
                          onClick={(e) => {
                            handleMarkAsCompleted(ticket.ticketId);
                            e.target.innerText = "Under Verification"; // immediate UI update
                            e.target.classList.remove("bg-green-600", "hover:bg-green-700");
                            e.target.classList.add("bg-green-800", "cursor-not-allowed");
                            e.target.disabled = true;
                          }}
                          className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                        >
                          Mark as Completed
                        </button>
                      </td>
                    )}

                    {/* View ticket popup */}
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

      {/* Popups */}
      {readTicketPopup && <ReadTicketPopup ticket={readTicket} />}
      {completeTicketPopup && <CompleteTicketPopup ticketId={assignedTicketId} email={email} />}
    </>
  );
};

export default MyAssignedTickets;
