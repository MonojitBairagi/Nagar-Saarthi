// import React from "react";
// import { useDispatch } from "react-redux";
// import { toggleReadTicketPopup } from "../store/slices/popupSlice.js";

// const ReadTicketPopup = ({ ticket }) => {
//   const dispatch = useDispatch();

//   return (
//     <div className="modal modal-open">
//       <div className="modal-box max-w-3xl relative">

//         {/* Close Button */}
//         <button
//           className="btn btn-sm btn-circle absolute right-4 top-4"
//           onClick={() => dispatch(toggleReadTicketPopup())}
//         >
//           ✕
//         </button>

//         {/* Header */}
//         <h2 className="text-2xl font-bold mb-6 text-center text-primary">
//           Ticket Details
//         </h2>

//         {/* Content Table */}
//         <div className="overflow-x-auto">
//           <table className="table w-full border border-base-300">
//             <tbody>
//               {[
//                 ["Location", ticket?.location],
//                 ["Issue", ticket?.issue],
//                 ["Description", ticket?.description],
//                 ["Date Added", ticket?.addedDate],
//                 ["Image", ticket?.image],
//               ].map(([label, value], index) => (
//                 <tr
//                   key={index}
//                   className={index % 2 === 0 ? "bg-base-200" : ""}
//                 >
//                   <td className="font-semibold text-lg">{label}</td>
//                   <td className="text-lg">
//                     {label === "Image" && value ? (
//                       <img
//                         src={value}
//                         alt="Ticket"
//                         className="max-w-xs rounded-lg"
//                       />
//                     ) : value ? (
//                       <span className="whitespace-pre-wrap">{value}</span>
//                     ) : (
//                       "N/A"
//                     )}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* Footer */}
//         <div className="modal-action">
//           <button
//             className="btn btn-primary"
//             onClick={() => dispatch(toggleReadTicketPopup())}
//           >
//             Close
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ReadTicketPopup;

import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleReadTicketPopup } from "../store/slices/popupSlice.js";
import { motion, AnimatePresence } from "framer-motion";

const ReadTicketPopup = ({ ticket }) => {
  const dispatch = useDispatch();
  const [zoomedImage, setZoomedImage] = useState(null);

  const formatDate = (timeStamp) => {
    const date = new Date(timeStamp);
    return `${String(date.getDate()).padStart(2, "0")}-${String(date.getMonth() + 1).padStart(2, "0")}-${date.getFullYear()}`;
  };

  return (
    <>
      <div className="modal modal-open">
        <div className="modal-box max-w-3xl relative">

          {/* Close Button */}
          <button
            className="btn btn-sm btn-circle absolute right-4 top-4"
            onClick={() => dispatch(toggleReadTicketPopup())}
          >
            ✕
          </button>

          {/* Header */}
          <h2 className="text-2xl font-bold mb-6 text-center text-primary">
            Ticket Details
          </h2>

          {/* Content Table */}
          <div className="overflow-x-auto">
            <table className="table w-full border border-base-300">
              <tbody>
                {[
                  ["Location", ticket?.location],
                  ["Issue", ticket?.issue],
                  ["Description", ticket?.description],
                  ["Date Added", formatDate(ticket?.addedDate)],
                  ["Image", ticket?.image],
                ].map(([label, value], index) => (
                  <tr
                    key={index}
                    className={index % 2 === 0 ? "bg-base-200" : ""}
                  >
                    <td className="font-semibold text-lg">{label}</td>
                    <td className="text-lg">
                      {label === "Image" && value ? (
                        <img
                          src={value}
                          alt="Ticket"
                          className="max-w-xs rounded-lg cursor-pointer hover:scale-105 transition-transform duration-200"
                          onClick={() => setZoomedImage(value)}
                        />
                      ) : value ? (
                        <span className="whitespace-pre-wrap">{value}</span>
                      ) : (
                        "N/A"
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="modal-action">
            <button
              className="btn btn-primary"
              onClick={() => dispatch(toggleReadTicketPopup())}
            >
              Close
            </button>
          </div>
        </div>
      </div>

      {/* Zoomed Image Modal */}
      <AnimatePresence>
        {zoomedImage && (
          <motion.div
            key="zoomedImage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedImage(null)}
            className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50 cursor-zoom-out"
          >
            <motion.img
              key={zoomedImage}
              src={zoomedImage}
              alt="Zoomed Ticket"
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.5 }}
              transition={{ duration: 0.3 }}
              className="max-w-[90%] max-h-[90%] rounded-lg shadow-lg border-2 border-white pointer-events-none"
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                setZoomedImage(null);
              }}
              className="absolute top-5 right-5 text-white text-3xl font-bold"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ReadTicketPopup;

