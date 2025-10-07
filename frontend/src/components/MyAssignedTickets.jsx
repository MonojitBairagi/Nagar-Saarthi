import React, { useEffect, useState } from "react";
import { BookA } from "lucide-react";
import { PiKeyReturnBold } from "react-icons/pi";
import { FaSquareCheck } from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux";
import { toggleReadTicketPopup } from "../store/slices/popUpSlice";
import { fetchUserAssignedTickets } from "../store/slices/assignSlice";
import ReadTicketPopup from "../popups/ReadTicketPopup";
import { toggleCompleteTicketPopup } from "../store/slices/popUpSlice";
import CompleteTicketPopup from "../popups/CompleteTicketPopup";
import { updateTicketStatus } from '../store/slices/ticketSlice';
import Header from "../layout/Header";
import { toast } from "react-toastify";

const MyAssignedTickets = () => {
  const dispatch = useDispatch();

  const { completeTicketPopup } = useSelector(state => state.popup);
  const { tickets } = useSelector((state) => state.ticket);
  const { userAssignedTickets } = useSelector((state) => state.assign);
  const { readTicketPopup } = useSelector((state) => state.popup);

  const [readTicket, setReadTicket] = useState({});
  const [assignedTicketId, setAssignedTicketId] = useState("");
  const [email, setEmail] = useState("");


  const handleCompleteTicket = async (ticketId) => {
  try {
    // 1️⃣ Update status via API
    await dispatch(updateTicketStatus({ ticketId, status: "RESOLVED" }));

    // 2️⃣ Update local Redux state immediately
    // Find the ticket in userAssignedTickets and update its status
    const updatedTickets = userAssignedTickets.map((ticket) =>
      ticket._id === ticketId ? { ...ticket, status: "RESOLVED" } : ticket
    );

    // Replace the Redux state manually if your assignSlice allows it
    dispatch({
      type: "assign/setUserAssignedTickets", // You may need to add this reducer
      payload: updatedTickets,
    });

    toast.success("Ticket marked as completed!");
  } catch (err) {
    console.error(err);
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

  // ✅ Fetch staff's assigned tickets on mount
  useEffect(() => {
    dispatch(fetchUserAssignedTickets());
  }, [dispatch]);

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

  const [filter, setFilter] = useState("completed");

  const completedTickets = userAssignedTickets?.filter((ticket) => ticket.completed === true);
  const nonCompletedTickets = userAssignedTickets?.filter((ticket) => ticket.completed !== true);
  const ticketsToDisplay = filter === "completed" ? completedTickets : nonCompletedTickets;

  return (
    <>
      <main className="relative flex-1 p-6 pt-28 bg-[#F8FAFC] text-[#001F3F]">
        <Header />

        {/* Sub Header */}
        <header className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center">
          <h2 className="text-xl font-medium md:text-2xl md:font-semibold">My Tickets</h2>
        </header>

        <header className="flex flex-col gap-3 sm:flex-row md:items-center mt-4">
          <button
            className={`relative rounded sm:rounded-tr-none sm:rounded-br-none sm:rounded-tl-lg sm:rounded-bl-lg text-center border-2 font-semibold py-2 w-full sm:w-72 ${
              filter === "completed"
                ? "bg-[#001F3F] text-white border-[#001F3F]"
                : "bg-gray-200 text-black border-gray-200 hover:bg-gray-300"
            }`}
            onClick={() => setFilter("completed")}
          >
            Completed Tickets
          </button>
          <button
            className={`relative rounded sm:rounded-tl-none sm:rounded-bl-none sm:rounded-tr-lg sm:rounded-br-lg text-center border-2 font-semibold py-2 w-full sm:w-72 ${
              filter === "nonCompleted"
                ? "bg-[#001F3F] text-white border-[#001F3F]"
                : "bg-gray-200 text-black border-gray-200 hover:bg-gray-300"
            }`}
            onClick={() => setFilter("nonCompleted")}
          >
            Non-Completed Tickets
          </button>
        </header>

        {ticketsToDisplay && ticketsToDisplay.length > 0 ? (
          <div className="mt-6 overflow-auto bg-white rounded-md shadow-lg">
            <table className="min-w-full border-collapse">
              <thead>
                <tr className="bg-[#003366] text-white">
                  <th className="px-4 py-2 text-left">ID</th>
                  <th className="px-4 py-2 text-left">Ticket Issue</th>
                  <th className="px-4 py-2 text-left">Date & Time</th>
                  <th className="px-4 py-2 text-left">Due Date</th>
                  <th className="px-4 py-2 text-left">Completed</th>
                  <th className="px-4 py-2 text-left">View</th>
                </tr>
              </thead>
              <tbody>
                {ticketsToDisplay.map((ticket, index) => (
                  <tr
                    key={index}
                    className={(index + 1) % 2 === 0 ? "bg-[#f1f5f9]" : ""}
                  >
                    <td className="px-4 py-2">{index + 1}</td>
                    <td className="px-4 py-2">{ticket.ticketIssue}</td>
                    <td className="px-4 py-2">{formatDate(ticket.assignedDate)}</td>
                    <td className="px-4 py-2">{formatDate(ticket.dueDate)}</td>
                    <td className="px-4 py-2">{ticket.completed ? "Yes" : "No"}</td>
                    <td className="px-4 py-2">
                      <BookA
                        onClick={() => openReadPopup(ticket.ticketId)}
                        className="cursor-pointer hover:text-[#003366]"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : filter === "completed" ? (
          <h3 className="text-3xl mt-5 font-medium text-center">No completed tickets found!</h3>
        ) : (
          <h3 className="text-3xl mt-5 font-medium text-center">No non-completed tickets found!</h3>
        )}
      </main>

      {readTicketPopup && <ReadTicketPopup ticket={readTicket} />}
      {completeTicketPopup && <CompleteTicketPopup ticketId={assignedTicketId} email={email} />}
    </>
  );
};

export default MyAssignedTickets;

