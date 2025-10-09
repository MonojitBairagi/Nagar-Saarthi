import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { recordAssignTicket } from "../store/slices/assignSlice.js";
import { toggleRecordTicketPopup } from "../store/slices/popupSlice.js";

const RecordTicketPopup = ({ ticketId }) => {
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");

  const handleRecordTicket = (e) => {
    e.preventDefault();
    dispatch(recordAssignTicket({ email, ticketId }));
    dispatch(toggleRecordTicketPopup());
  };

  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-lg relative">
        {/* Close Button */}
        <button
          className="btn btn-sm btn-circle absolute right-4 top-4"
          onClick={() => dispatch(toggleRecordTicketPopup())}
        >
          ✕
        </button>

        {/* Header */}
        <h3 className="text-2xl font-bold text-center text-primary mb-4">
          Assign Staff
        </h3>

        {/* Form */}
        <form onSubmit={handleRecordTicket} className="space-y-4">
          <div className="form-control">
            <label className="label font-semibold">Staff Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Staff's Email"
              className="input input-bordered w-full"
              required
            />
          </div>

          {/* Action Buttons */}
          <div className="modal-action justify-end">
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => dispatch(toggleRecordTicketPopup())}
            >
              Close
            </button>
            <button type="submit" className="btn btn-primary">
              Assign
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RecordTicketPopup;
