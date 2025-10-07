import React, { useEffect, useState } from "react";
import { BookA, NotebookPen, NotebookPenIcon } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toggleAddTicketPopup, toggleReadTicketPopup, toggleRecordTicketPopup } from "../store/slices/popUpSlice";
import { toast } from "react-toastify";
import { fetchAllTickets, resetTicketSlice, updateTicketStatus} from "../store/slices/ticketSlice";
import { fetchAllAssignedTickets, resetAssignSlice } from "../store/slices/assignSlice";
import Header from "../layout/Header";
import AddTicketPopup from "../popups/AddTicketPopup";
import ReadTicketPopup from "../popups/ReadTicketPopup";
import RecordTicketPopup from "../popups/RecordTicketPopup";

const TicketManagement = () => {
  const dispatch = useDispatch();

  const { loading, error, message, tickets } = useSelector(state => state.ticket);
  const { isAuthenticated, user } = useSelector(state => state.auth);
  const { addTicketPopup, readTicketPopup, recordTicketPopup } = useSelector((state) => state.popup);
  const { loading: assignSliceLoading, error: assignSliceError, message: assignSliceMessage } = useSelector((state) => state.assign);

  const [readTicket, setReadTicket] = useState({});
  const openReadPopup = (id) => {
    const ticket = tickets.find(ticket => ticket._id === id);
    setReadTicket(ticket);
    dispatch(toggleReadTicketPopup());
  };

  const [assignTicketId, setAssignTicketId] = useState("");
  const openRecordTicketPopup = (ticketId) => {
    console.log("Ticket ID passed:", ticketId);
    setAssignTicketId(ticketId);
    dispatch(toggleRecordTicketPopup());
  };

  const handleStatusChange = (ticketId, newStatus) => {
  dispatch(updateTicketStatus({ ticketId, status: newStatus }))
    .then(() => {
      toast.success("Status updated successfully!");
      dispatch(fetchAllTickets()); // Refresh list
    })
    .catch(() => toast.error("Failed to update status"));
};

  useEffect(() => {
    if (message || assignSliceMessage) {
      toast.success(message || assignSliceMessage);
      dispatch(fetchAllTickets());
      dispatch(fetchAllAssignedTickets());
      dispatch(resetAssignSlice());
      dispatch(resetTicketSlice());
    }
    if (error || assignSliceError) {
      toast.error(error || assignSliceError);
      dispatch(resetTicketSlice());
      dispatch(resetAssignSlice());
    }
  }, [dispatch, message, error, loading, assignSliceError, assignSliceLoading, assignSliceMessage]);

  const [searchedKeyword, setSearchedKeyword] = useState("");
  const handleSearch = (e) => {
    setSearchedKeyword(e.target.value.toLowerCase());
  };

  const searchedTickets = tickets.filter(ticket =>
    ticket.issue.toLowerCase().includes(searchedKeyword) ||
    ticket.location.toLowerCase().includes(searchedKeyword) ||
    ticket.addedDate.toLowerCase().includes(searchedKeyword)
  );

  const formatDate = (ts) => new Date(ts).toLocaleString();


  return <>
    <main className="relative flex-1 p-6 pt-28 text-[#001F3F]">
      <Header />

      {/* Sub Header */}
      <header className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center">
        <h2 className="text-xl font-medium md:text-2xl md:font-semibold">{user && user.role === "Admin" ? "Ticket Management" : "Tickets"}</h2>
        <div className="flex flex-col lg:flex-row space-y-4 lg:space-y-0 lg:space-x-4 ">
          {
            isAuthenticated && user.role == "User" && (
              <button className="relative pl-14 w-full sm:w-52 flex gap-4 justify-center items-center py-2 px-4 bg-[#001F3F] text-white rounded-md hover:bg-[#003366]" onClick={() => dispatch(toggleAddTicketPopup())}>
                <span className="bg-white flex justify-center items-center overflow-hidden rounded-full text-black w-[25px] h-[25px] text-[27px] absolute left-5">+</span>
                Generate Ticket
              </button>
            )
          }
          <input type="text" placeholder="Search tickets..." className="w-full sm:w-52 border p-2 border-gray-300 rounded-md" value={searchedKeyword} onChange={handleSearch} />
        </div>
      </header>

      {/* Table */}
      {
        tickets && tickets.length > 0 ? (

          <div className="mt-6 overflow-auto bg-white rounded-md shadow-lg">
  <table className="min-w-full border-collapse">
    <thead>
      <tr className="bg-[#001F3F] text-white">
        <th className="px-4 py-2 text-left">ID</th>
        <th className="px-4 py-2 text-left">ISSUE</th>
        <th className="px-4 py-2 text-left">LOCATION</th>
        <th className="px-4 py-2 text-left">DATE</th>
        <th className="px-4 py-2 text-left">IMAGE</th>
        <th className="px-4 py-2 text-left">CURRENT STATUS</th>
        {isAuthenticated && user?.role === "Admin" && (
          <th className="px-4 py-2 text-center">Assign Staff</th>
        )}
      </tr>
    </thead>
    <tbody>
      {searchedTickets.map((ticket, index) => (
        <tr
          key={ticket._id}
          className={`transition duration-200 ${
            (index + 1) % 2 === 0 ? "bg-[#f2f8ff]" : "bg-white"
          } hover:bg-[#f0f8ff]`}
        >
          <td className="px-4 py-2">{index + 1}</td>
          <td className="px-4 py-2">{ticket.issue}</td>
          <td className="px-4 py-2">{ticket.location}</td>
          <td className="px-4 py-2">{formatDate(ticket.createdAt)}</td>
          <td className="px-4 py-2">
            {ticket.ticketImage ? (
            <img src={ticket.ticketImage} alt={ticket.issue} className="w-16 h-16 object-cover rounded-md"/>
            ) : (
            "No Image"
            )}
          </td>
          <td className="px-4 py-2">
            {user?.role === "Admin" ? (
            <select
            value={ticket.status}
            onChange={(e) => handleStatusChange(ticket._id, e.target.value)}
            className="border px-2 py-1 rounded-md"
            >
            <option value="OPEN">OPEN</option>
            <option value="IN PROGRESS">IN PROGRESS</option>
            <option value="RESOLVED">RESOLVED</option>
            </select>
            ) : (
            ticket.status
            )}
          </td>

          <td className="px-4 py-2 flex space-x-2 my-3 justify-center">
            {/* Read Book icon visible to all authenticated users */}
            <BookA
              onClick={() => openReadPopup(ticket._id)}
              className="cursor-pointer hover:text-[#003366]"
            />

            {/* Record Book icon visible only to Admins */}
            {user?.role === "Admin" && (
            <NotebookPen
              onClick={() => openRecordTicketPopup(ticket._id)}
              className="cursor-pointer hover:text-[#003366]"
            />
            )}
          </td>

        </tr>
      ))}
    </tbody>
  </table>
</div>


        ) : (
          <h3 className="text-3xl mt-5 font-medium">No tickets found !</h3>
        )
      }
    </main>

    {addTicketPopup && <AddTicketPopup />}
    {readTicketPopup && <ReadTicketPopup ticket={readTicket} />}
    {recordTicketPopup && <RecordTicketPopup ticketId={assignTicketId} />}
  </>;
};

export default TicketManagement;

