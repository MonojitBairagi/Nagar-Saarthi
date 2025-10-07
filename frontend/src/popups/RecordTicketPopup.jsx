import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { recordAssignTicket } from '../store/slices/assignSlice';
import { toggleRecordTicketPopup } from '../store/slices/popUpSlice';

const RecordTicketPopup = ({ ticketId }) => {
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");

  const handleRecordTicket = (e) => {
    e.preventDefault();
    dispatch(recordAssignTicket({ email, ticketId }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 p-5 flex items-center justify-center z-50">
      <div className="w-full bg-white rounded-lg shadow-lg md:w-1/3 text-[#001F3F]">
        <div className="p-6">
          <h3 className="text-xl font-bold mb-4">Assign Staff</h3>
          <form onSubmit={handleRecordTicket}>
            <div className="mb-4">
              <label className="block font-medium">Staff Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Borrower's Email"
                className="w-full px-4 py-2 border-2 border-[#001F3F] rounded-md"
                required
              />
            </div>
            <div className="flex justify-end space-x-4">
              <button
                type="button"
                className="px-4 py-2 bg-gray-200 text-[#001F3F] rounded-md hover:bg-gray-300"
                onClick={() => dispatch(toggleRecordTicketPopup())}
              >
                Close
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-[#001F3F] text-white rounded-md hover:bg-[#003366]"
              >
                Assign
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RecordTicketPopup;

