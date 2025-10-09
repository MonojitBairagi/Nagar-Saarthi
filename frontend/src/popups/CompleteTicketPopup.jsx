import React from "react";
import { useDispatch } from "react-redux";
import { toggleCompleteTicketPopup } from "../store/slices/popupSlice.js";
import { completeTicket } from "../store/slices/assignSlice.js";

const CompleteTicketPopup = ({ ticketId, email }) => {
  const dispatch = useDispatch();

  const handleCompleteTicket = (e) => {
    e.preventDefault();
    dispatch(completeTicket({ email, ticketId }));
    dispatch(toggleCompleteTicketPopup());
  };

  return (
    <div className="modal modal-open">
      <div className="modal-box relative max-w-md">
        {/* Close button */}
        <button
          onClick={() => dispatch(toggleCompleteTicketPopup())}
          className="btn btn-sm btn-circle absolute right-4 top-4"
        >
          ✕
        </button>

        {/* Header */}
        <h3 className="text-xl font-bold mb-4">Complete Ticket</h3>

        {/* Form */}
        <form onSubmit={handleCompleteTicket} className="space-y-4">
          {/* User Email */}
          <div className="form-control w-full">
            <label className="label">
              <span className="label-text font-medium">User Email</span>
            </label>
            <input
              type="email"
              defaultValue={email}
              disabled
              placeholder="Staff's Email"
              className="input input-bordered w-full bg-gray-100 text-gray-700"
              required
            />
          </div>

          {/* Buttons */}
          <div className="modal-action justify-end space-x-4">
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => dispatch(toggleCompleteTicketPopup())}
            >
              Close
            </button>
            <button type="submit" className="btn btn-primary">
              Complete
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CompleteTicketPopup;
