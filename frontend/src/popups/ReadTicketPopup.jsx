import React from "react";
import { useDispatch } from "react-redux";
import { toggleReadTicketPopup } from "../store/slices/popupSlice.js";

const ReadTicketPopup = ({ ticket }) => {
  const dispatch = useDispatch();

  return (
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
                ["Date Added", ticket?.addedDate],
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
                        className="max-w-xs rounded-lg"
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
  );
};

export default ReadTicketPopup;
