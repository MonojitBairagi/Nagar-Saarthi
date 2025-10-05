// import React, { useEffect, useState } from "react";
// import { BookA } from "lucide-react";
// import { useDispatch, useSelector } from "react-redux";
// import { toggleReadBookPopup } from "../store/slices/popUpSlice";
// import { fetchUserBorrowedBooks } from "../store/slices/borrowSlice";
// import ReadBookPopup from "../popups/ReadBookPopup";
// import Header from "../layout/Header";

// const MyBorrowedBooks = () => {
//   const dispatch = useDispatch();

//   const { books } = useSelector((state) => state.book);
//   const { userBorrowedBooks } = useSelector((state) => state.borrow);
//   const { readBookPopup } = useSelector((state) => state.popup);

//   const [readBook, setReadBook] = useState({});
//   const openReadPopup = (id) => {
//     const book = books.find((book) => book._id === id);
//     setReadBook(book);
//     dispatch(toggleReadBookPopup());
//   };

//   // ✅ Fetch user's borrowed books on mount
//   useEffect(() => {
//     dispatch(fetchUserBorrowedBooks());
//   }, [dispatch]);

//   const formatDate = (timeStamp) => {
//     const date = new Date(timeStamp);
//     const formattedDate = `${String(date.getDate()).padStart(2, "0")}-${String(
//       date.getMonth() + 1
//     ).padStart(2, "0")}-${date.getFullYear()}`;
//     const formattedTime = `${String(date.getHours()).padStart(2, "0")}:${String(
//       date.getMinutes()
//     ).padStart(2, "0")}:${String(date.getSeconds()).padStart(2, "0")}`;
//     return `${formattedDate} ${formattedTime}`;
//   };

//   const [filter, setFilter] = useState("returned");

//   const returnedBooks = userBorrowedBooks?.filter((book) => book.returned === true);
//   const nonReturnedBooks = userBorrowedBooks?.filter((book) => book.returned === false);
//   const booksToDisplay = filter === "returned" ? returnedBooks : nonReturnedBooks;

//   return (
//     <>
//       <main className="relative flex-1 p-6 pt-28 bg-[#F8FAFC] text-[#001F3F]">
//         <Header />

//         {/* Sub Header */}
//         <header className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center">
//           <h2 className="text-xl font-medium md:text-2xl md:font-semibold">My Tickets</h2>
//         </header>

//         <header className="flex flex-col gap-3 sm:flex-row md:items-center mt-4">
//           <button
//             className={`relative rounded sm:rounded-tr-none sm:rounded-br-none sm:rounded-tl-lg sm:rounded-bl-lg text-center border-2 font-semibold py-2 w-full sm:w-72 ${
//               filter === "returned"
//                 ? "bg-[#001F3F] text-white border-[#001F3F]"
//                 : "bg-gray-200 text-black border-gray-200 hover:bg-gray-300"
//             }`}
//             onClick={() => setFilter("returned")}
//           >
//             Returned Books
//           </button>
//           <button
//             className={`relative rounded sm:rounded-tl-none sm:rounded-bl-none sm:rounded-tr-lg sm:rounded-br-lg text-center border-2 font-semibold py-2 w-full sm:w-72 ${
//               filter === "nonReturned"
//                 ? "bg-[#001F3F] text-white border-[#001F3F]"
//                 : "bg-gray-200 text-black border-gray-200 hover:bg-gray-300"
//             }`}
//             onClick={() => setFilter("nonReturned")}
//           >
//             Non-Returned Books
//           </button>
//         </header>

//         {booksToDisplay && booksToDisplay.length > 0 ? (
//           <div className="mt-6 overflow-auto bg-white rounded-md shadow-lg">
//             <table className="min-w-full border-collapse">
//               <thead>
//                 <tr className="bg-[#003366] text-white">
//                   <th className="px-4 py-2 text-left">ID</th>
//                   <th className="px-4 py-2 text-left">Book Title</th>
//                   <th className="px-4 py-2 text-left">Date & Time</th>
//                   <th className="px-4 py-2 text-left">Due Date</th>
//                   <th className="px-4 py-2 text-left">Returned</th>
//                   <th className="px-4 py-2 text-left">View</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {booksToDisplay.map((book, index) => (
//                   <tr
//                     key={index}
//                     className={(index + 1) % 2 === 0 ? "bg-[#f1f5f9]" : ""}
//                   >
//                     <td className="px-4 py-2">{index + 1}</td>
//                     <td className="px-4 py-2">{book.bookTitle}</td>
//                     <td className="px-4 py-2">{formatDate(book.borrowedDate)}</td>
//                     <td className="px-4 py-2">{formatDate(book.dueDate)}</td>
//                     <td className="px-4 py-2">{book.returned ? "Yes" : "No"}</td>
//                     <td className="px-4 py-2">
//                       <BookA
//                         onClick={() => openReadPopup(book.bookId)}
//                         className="cursor-pointer hover:text-[#003366]"
//                       />
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         ) : filter === "returned" ? (
//           <h3 className="text-3xl mt-5 font-medium text-center">No returned books found!</h3>
//         ) : (
//           <h3 className="text-3xl mt-5 font-medium text-center">No non-returned books found!</h3>
//         )}
//       </main>

//       {readBookPopup && <ReadBookPopup book={readBook} />}
//     </>
//   );
// };

// export default MyBorrowedBooks;

import React, { useEffect, useState } from "react";
import { BookA } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toggleReadTicketPopup } from "../store/slices/popUpSlice";
import { fetchUserBorrowedTickets } from "../store/slices/borrowSlice";
import ReadTicketPopup from "../popups/ReadTicketPopup";
import Header from "../layout/Header";

const MyBorrowedTickets = () => {
  const dispatch = useDispatch();

  const { userBorrowedTickets } = useSelector((state) => state.borrow);
  const { readTicketPopup } = useSelector((state) => state.popup);

  const [readTicket, setReadTicket] = useState({});
  const openReadPopup = (id) => {
    const ticket = userBorrowedTickets.find((ticket) => ticket._id === id); // ✅ fixed: fetch directly from tickets
    setReadTicket(ticket);
    dispatch(toggleReadTicketPopup());
  };

  // ✅ Fetch tickets on mount
  useEffect(() => {
    dispatch(fetchUserBorrowedTickets());
  }, [dispatch]);

  const formatDate = (timeStamp) => {
    const date = new Date(timeStamp);
    const formattedDate = `${String(date.getDate()).padStart(2, "0")}-${String(
      date.getMonth() + 1
    ).padStart(2, "0")}-${date.getFullYear()}`;
    const formattedTime = `${String(date.getHours()).padStart(
      2,
      "0"
    )}:${String(date.getMinutes()).padStart(2, "0")}:${String(
      date.getSeconds()
    ).padStart(2, "0")}`;
    return `${formattedDate} ${formattedTime}`;
  };

  const [filter, setFilter] = useState("resolved"); // ✅ renamed for tickets

  // ✅ Filter tickets by status
  const resolvedTickets = userBorrowedTickets?.filter(
    (ticket) => ticket.status === "RESOLVED"
  );
  const unresolvedTickets = userBorrowedTickets?.filter(
    (ticket) => ticket.status !== "RESOLVED"
  );
  const ticketsToDisplay =
    filter === "resolved" ? resolvedTickets : unresolvedTickets;

  return (
    <>
      <main className="relative flex-1 p-6 pt-28 bg-[#F8FAFC] text-[#001F3F]">
        <Header />

        {/* Sub Header */}
        <header className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center">
          <h2 className="text-xl font-medium md:text-2xl md:font-semibold">
            My Tickets
          </h2>
        </header>

        {/* Toggle buttons */}
        <header className="flex flex-col gap-3 sm:flex-row md:items-center mt-4">
          <button
            className={`relative rounded sm:rounded-tr-none sm:rounded-br-none sm:rounded-tl-lg sm:rounded-bl-lg text-center border-2 font-semibold py-2 w-full sm:w-72 ${
              filter === "resolved"
                ? "bg-[#001F3F] text-white border-[#001F3F]"
                : "bg-gray-200 text-black border-gray-200 hover:bg-gray-300"
            }`}
            onClick={() => setFilter("resolved")}
          >
            Solved Complaints
          </button>
          <button
            className={`relative rounded sm:rounded-tl-none sm:rounded-bl-none sm:rounded-tr-lg sm:rounded-br-lg text-center border-2 font-semibold py-2 w-full sm:w-72 ${
              filter === "unresolved"
                ? "bg-[#001F3F] text-white border-[#001F3F]"
                : "bg-gray-200 text-black border-gray-200 hover:bg-gray-300"
            }`}
            onClick={() => setFilter("unresolved")}
          >
            Unsolved Complaints
          </button>
        </header>

        {ticketsToDisplay && ticketsToDisplay.length > 0 ? (
          <div className="mt-6 overflow-auto bg-white rounded-md shadow-lg">
            <table className="min-w-full border-collapse">
              <thead>
                <tr className="bg-[#003366] text-white">
                  <th className="px-4 py-2 text-left">ID</th>
                  <th className="px-4 py-2 text-left">Title</th>
                  <th className="px-4 py-2 text-left">Created At</th>
                  <th className="px-4 py-2 text-left">Due Date</th>
                  <th className="px-4 py-2 text-left">Status</th>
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
                    <td className="px-4 py-2">{ticket.ticketTitle}</td>
                    <td className="px-4 py-2">{formatDate(ticket.createdAt)}</td>
                    <td className="px-4 py-2">{formatDate(ticket.dueDate)}</td>
                    <td className="px-4 py-2">
                      {ticket.status === "RESOLVED" ? "Solved" : "Unsolved"}
                    </td>
                    <td className="px-4 py-2">
                      <BookA
                        onClick={() => openReadPopup(ticket._id)}
                        className="cursor-pointer hover:text-[#003366]"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : filter === "resolved" ? (
          <h3 className="text-3xl mt-5 font-medium text-center">
            No solved complaints found!
          </h3>
        ) : (
          <h3 className="text-3xl mt-5 font-medium text-center">
            No unsolved complaints found!
          </h3>
        )}
      </main>

      {readTicketPopup && <ReadTicketPopup ticket={readTicket} />}
    </>
  );
};

export default MyBorrowedTickets;
