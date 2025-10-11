import React, { useEffect, useState } from "react";
import { PiKeyReturnBold } from "react-icons/pi";
import { FaSquareCheck } from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux";
import { toggleCompleteTicketPopup } from "../store/slices/popupSlice.js";
import { toast } from "react-toastify";
import { fetchAllTickets, resetTicketSlice } from "../store/slices/ticketSlice.js";
import { fetchAllAssignedTickets, resetAssignSlice } from "../store/slices/assignSlice.js";
import CompleteTicketPopup from "../popups/CompleteTicketPopup";
import Header from "../layout/Header";

const Catalog = () => {
  const dispatch = useDispatch();

  // Get popup state and assigned tickets from Redux store
  const { completeTicketPopup } = useSelector(state => state.popup);
  const { loading, error, allAssignedTickets, message } = useSelector(state => state.assign);

  // Local state to track which filter is active
  const [filter, setFilter] = useState("assigned");

  // Helper function to format date and time for table display
  const formatDateAndTime = (timeStamp) => {
    const date = new Date(timeStamp);
    const formattedDate = `${String(date.getDate()).padStart(2, "0")}-${String(date.getMonth() + 1).padStart(2, "0")}-${date.getFullYear()}`;
    const formattedTime = `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}:${String(date.getSeconds()).padStart(2, "0")}`;
    return `${formattedDate} ${formattedTime}`;
  };

  // Helper function to format date only
  const formatDate = (timeStamp) => {
    const date = new Date(timeStamp);
    return `${String(date.getDate()).padStart(2, "0")}-${String(date.getMonth() + 1).padStart(2, "0")}-${date.getFullYear()}`;
  };

  const currentDate = new Date();

  // Filter tickets based on due date
  const assignedTickets = allAssignedTickets?.filter((ticket) => {
    const dueDate = new Date(ticket.dueDate);
    return dueDate > currentDate;
  });

  const overdueTickets = allAssignedTickets?.filter((ticket) => {
    const dueDate = new Date(ticket.dueDate);
    return dueDate <= currentDate;
  });

  const ticketsToDisplay = filter === "assigned" ? assignedTickets : overdueTickets;

  // State to track email and ticket ID for popup
  const [email, setEmail] = useState("");
  const [assignedTicketId, setAssignedTicketId] = useState("");

  // Open the complete ticket popup and set required data
  const openCompleteTicketPopup = (ticketId, email) => {
    setAssignedTicketId(ticketId);
    setEmail(email);
    dispatch(toggleCompleteTicketPopup());
  };

  // Handle toast messages and reset slices when API calls complete
  useEffect(() => {
    if (message) {
      toast.success(message);
      dispatch(fetchAllTickets());
      dispatch(fetchAllAssignedTickets());
      dispatch(resetTicketSlice());
      dispatch(resetAssignSlice());
    }
    if (error) {
      toast.error(error);
      dispatch(resetAssignSlice());
    }
  }, [dispatch, error, loading, message]);

  return (
    <>
      <main className="relative flex-1 p-6 pt-28">
        <Header />

        {/* FILTER BUTTONS */}
        <header className="flex flex-col sm:flex-row gap-2 mb-4">
          <button
            className={`btn btn-outline btn-wide sm:btn-wide ${filter === "assigned" ? "btn-primary" : ""}`}
            onClick={() => setFilter("assigned")}
          >
            Assigned Tickets
          </button>
          <button
            className={`btn btn-outline btn-wide sm:btn-wide ${filter === "overdue" ? "btn-primary" : ""}`}
            onClick={() => setFilter("overdue")}
          >
            Overdue Complaints
          </button>
        </header>

        {/* TABLE */}
        {ticketsToDisplay && ticketsToDisplay.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead className="bg-primary text-primary-content">
                <tr>
                  <th>ID</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Due Date</th>
                  <th>Date & Time</th>
                  <th>Complete</th>
                </tr>
              </thead>
              <tbody>
                {ticketsToDisplay.map((ticket, index) => (
                  <tr key={index} className="">
                    <th>{index + 1}</th>
                    <td>{ticket?.user.name}</td>
                    <td>{ticket?.user.email}</td>
                    <td>{formatDate(ticket.dueDate)}</td>
                    <td>{formatDateAndTime(ticket.createdAt)}</td>
                    <td>
                      {ticket.completeDate ? (
                        <FaSquareCheck className="w-6 h-6 text-success" />
                      ) : (
                        <PiKeyReturnBold
                          onClick={() => openCompleteTicketPopup(ticket.ticket, ticket?.user.email)}
                          className="w-6 h-6 cursor-pointer text-warning"
                        />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <h3 className="text-2xl mt-5 font-medium text-center">
            No {filter === "assigned" ? "assigned" : "overdue"} tickets found!
          </h3>
        )}
      </main>

      {/* COMPLETE TICKET POPUP */}
      {completeTicketPopup && <CompleteTicketPopup ticketId={assignedTicketId} email={email} />}
    </>
  );
};

export default Catalog;
