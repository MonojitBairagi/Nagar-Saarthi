import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTicket, fetchAllTickets } from "../store/slices/ticketSlice";
import { toggleAddTicketPopup } from "../store/slices/popUpSlice";
import { toast } from "react-toastify";

const AddTicketPopup = () => {
  const dispatch = useDispatch();
  const { message, loading } = useSelector(state => state.ticket);

  const [issue, setIssue] = useState("");
  const [location, setLocation] = useState("");
  const [addedDate, setAddedDate] = useState(new Date().toISOString().slice(0, 10));
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  const handleAddTicket = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("issue", issue);
    formData.append("location", location);
    formData.append("addedDate", addedDate);
    formData.append("description", description);
    if (image) {
      formData.append("image", image); // new field
    }
    dispatch(addTicket(formData));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 p-5 flex items-center justify-center z-50">
      <div className="w-full bg-white rounded-lg shadow-lg md:w-1/3">
        <div className="p-6 text-[#001F3F]">
          <h3 className="text-xl font-bold mb-4">Generate Ticket</h3>
          <form onSubmit={handleAddTicket}>
            <div className="mb-4">
              <label className="block font-medium">Issue (in brief)</label>
              <input
                type="text"
                value={issue}
                onChange={(e) => setIssue(e.target.value)}
                placeholder="Issue (in brief)"
                className="w-full px-4 py-2 border-2 border-[#001F3F] rounded-md"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block font-medium">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Location"
                className="w-full px-4 py-2 border-2 border-[#001F3F] rounded-md"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block font-medium">Date Added</label>
              <input
                type="date"
                value={addedDate}
                onChange={(e) => setAddedDate(e.target.value)}
                className="w-full px-4 py-2 border-2 border-[#001F3F] rounded-md"
                required
              />
            </div>


            <div className="mb-4">
              <label className="block font-medium">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Issue Description"
                rows={4}
                className="w-full px-4 py-2 border-2 border-[#001F3F] rounded-md"
              />
            </div>

            <div className="mb-4">
              <label className="block font-medium">Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
                className="w-full px-4 py-2 border-2 border-[#001F3F] rounded-md"
              />
            </div>


            <div className="flex justify-end space-x-4">
              <button
                className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300 text-[#001F3F] font-medium"
                type="button"
                onClick={() => {
                  dispatch(toggleAddTicketPopup());
                }}
              >
                Close
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-[#001F3F] text-white rounded-md hover:bg-[#003366]"
              >
                Add
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddTicketPopup;

