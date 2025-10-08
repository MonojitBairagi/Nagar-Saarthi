import React, { useEffect, useState } from "react";
import { PiKeyReturnBold } from "react-icons/pi";
import { FaSquareCheck } from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux";
import { toggleCompleteTicketPopup } from "../store/slices/popUpSlice";
import { toast } from "react-toastify";
import { fetchAllTickets, resetTicketSlice } from "../store/slices/ticketSlice";
import { fetchAllAssignedTickets, resetAssignSlice } from "../store/slices/assignSlice";
import CompleteTicketPopup from "../popups/CompleteTicketPopup";
import Header from "../layout/Header";

const Catalog = () => {
  const dispatch = useDispatch();

  const { completeTicketPopup } = useSelector(state => state.popup);
  const { loading, error, allAssignedTickets, message } = useSelector(state => state.assign);

  const [filter, setFilter] = useState("assigned");

  const formatDateAndTime = (timeStamp) => {
    const date = new Date(timeStamp);
    const formattedDate = `${String(date.getDate()).padStart(2, 0)}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getFullYear())}`;
    const formattedTime = `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}:${String(date.getSeconds()).padStart(2, "0")}`;
    return `${formattedDate} ${formattedTime}`;
  };

  const formatDate = (timeStamp) => {
    const date = new Date(timeStamp);
    return `${String(date.getDate()).padStart(2, 0)}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getFullYear())}`;
  };

  const currentDate = new Date();

  const assignedTickets = allAssignedTickets?.filter((ticket) => {
    const dueDate = new Date(ticket.dueDate);
    return dueDate > currentDate;
  });

  const overdueTickets = allAssignedTickets?.filter((ticket) => {
    const dueDate = new Date(ticket.dueDate);
    return dueDate <= currentDate;
  });

  const ticketsToDisplay = filter === "assigned" ? assignedTickets : overdueTickets;

  const [email, setEmail] = useState("");
  const [assignedTicketId, setAssignedTicketId] = useState("");
  const openCompleteTicketPopup = (ticketId, email) => {
    setAssignedTicketId(ticketId);
    setEmail(email);
    dispatch(toggleCompleteTicketPopup());
  };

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
  }, [dispatch, error, loading]);

  return (
    <>
      <main className="relative flex-1 p-6 pt-28 text-[#001F3F]"> {/* ✅ Updated text color */}
        <Header />

        {/* FILTER BUTTONS */}
        <header className="flex flex-col gap-3 sm:flex-row md:items-center">
          <button
            className={`relative rounded sm:rounded-tr-none sm:rounded-br-none sm:rounded-tl-lg sm:rounded-bl-lg text-center border-2 font-semibold py-2 w-full sm:w-72 ${
              filter === "assigned"
                ? "bg-[#001F3F] text-white border-[#001F3F]" // ✅ Updated color
                : "bg-gray-200 text-black border-gray-200 hover:bg-[#003366]" // ✅ Updated hover
            }`}
            onClick={() => setFilter("assigned")}
          >
            Assigned Tickets
          </button>
          <button
            className={`relative rounded sm:rounded-tl-none sm:rounded-bl-none sm:rounded-tr-lg sm:rounded-br-lg text-center border-2 font-semibold py-2 w-full sm:w-72 ${
              filter === "overdue"
                ? "bg-[#001F3F] text-white border-[#001F3F]" // ✅ Updated color
                : "bg-gray-200 text-black border-gray-200 hover:bg-[#003366] hover:text-white" // ✅ Updated hover
            }`}
            onClick={() => setFilter("overdue")}
          >
            Overdue Complaints
          </button>
        </header>

        {/* BOOK TABLE */}
        {ticketsToDisplay && ticketsToDisplay.length > 0 ? (
          <div className="mt-6 overflow-auto bg-white rounded-md shadow-lg">

            <table className="min-w-full border-collapse text-[#001F3F]"> {/* ✅ Updated text color */}
              <thead>
    <tr className="bg-[#001F3F] text-white"> {/* ✅ Header background */}
      <th className="px-4 py-2 text-left">ID</th>
      <th className="px-4 py-2 text-left">Username</th>
      <th className="px-4 py-2 text-left">Email</th>
      <th className="px-4 py-2 text-left">Due Date</th>
      <th className="px-4 py-2 text-left">Date & Time</th>
      <th className="px-4 py-2 text-left">Complete</th>
    </tr>
  </thead>

  <tbody>
    {ticketsToDisplay.map((ticket, index) => (
      <tr
        key={index}
        className={`${
          (index + 1) % 2 === 0 ? "bg-[#f5faff]" : "bg-white"
        } hover:bg-[#e6f0ff] transition-colors`} // ✅ Alternating + hover
      >
        <td className="px-4 py-2 border-t border-gray-100">{index + 1}</td>
        <td className="px-4 py-2 border-t border-gray-100">{ticket?.user.name}</td>
        <td className="px-4 py-2 border-t border-gray-100">{ticket?.user.email}</td>
        <td className="px-4 py-2 border-t border-gray-100">{formatDate(ticket.dueDate)}</td>
        <td className="px-4 py-2 border-t border-gray-100">{formatDateAndTime(ticket.createdAt)}</td>
        <td className="px-4 py-2 border-t border-gray-100">
          {ticket.completeDate ? (
            <FaSquareCheck className="w-6 h-6 text-[#001F3F]" />
          ) : (
            <PiKeyReturnBold
              onClick={() => openCompleteTicketPopup(ticket.ticket, ticket?.user.email)}
              className="w-6 h-6 cursor-pointer text-[#001F3F]"
            />
          )}
        </td>
      </tr>
    ))}
  </tbody>
</table>

          </div>
        ) : (
          <h3 className="text-3xl mt-5 font-medium">
            No {filter === "assigned" ? "assigned" : "overdue"} tickets found!
          </h3>
        )}
      </main>

      {completeTicketPopup && <CompleteTicketPopup ticketId={assignedTicketId} email={email} />}
    </>
  );
};

export default Catalog;

