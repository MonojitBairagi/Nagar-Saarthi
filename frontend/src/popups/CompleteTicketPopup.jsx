import React from 'react';
import { useDispatch } from 'react-redux';
import { toggleCompleteTicketPopup } from '../store/slices/popUpSlice';
import { completeTicket } from '../store/slices/assignSlice';

const CompleteTicketPopup = ({ ticketId, email }) => {
  const dispatch = useDispatch();

  const handleCompleteTicket = (e) => {
    e.preventDefault();
    dispatch(completeTicket({ email, ticketId }));
    dispatch(toggleCompleteTicketPopup());
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 p-5 flex items-center justify-center z-50">
      <div className="w-full bg-white rounded-lg shadow-lg md:w-1/3 text-[#001F3F]">
        <div className="p-6">
          <h3 className="text-xl font-bold mb-4">Complete Ticket</h3>
          <form onSubmit={handleCompleteTicket}>
            <div className="mb-4">
              <label className="block font-medium">User Email</label>
              <input
                type="email"
                defaultValue={email}
                disabled
                placeholder="Staff's Email"
                className="w-full px-4 py-2 border-2 border-[#001F3F] rounded-md bg-gray-100 text-[#001F3F]"
                required
              />
            </div>
            <div className="flex justify-end space-x-4">
              <button
                type="button"
                className="px-4 py-2 bg-gray-200 text-[#001F3F] rounded-md hover:bg-gray-300"
                onClick={() => dispatch(toggleCompleteTicketPopup())}
              >
                Close
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-[#001F3F] text-white rounded-md hover:bg-[#003366]"
              >
                Complete
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CompleteTicketPopup;
