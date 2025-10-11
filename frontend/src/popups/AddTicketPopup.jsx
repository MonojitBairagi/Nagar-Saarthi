import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTicket } from "../store/slices/ticketSlice.js";
import { toggleAddTicketPopup } from "../store/slices/popupSlice.js";

const AddTicketPopup = () => {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.ticket);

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
      formData.append("image", image);
    }
    dispatch(addTicket(formData));
  };

  return (
    <div className="modal modal-open">
      <div className="modal-box relative max-w-lg">
        {/* Close button */}
        <button
          onClick={() => dispatch(toggleAddTicketPopup())}
          className="btn btn-sm btn-circle absolute right-4 top-4"
        >
          ✕
        </button>

        {/* Header */}
        <h3 className="text-xl font-bold mb-4">Generate Ticket</h3>

        {/* Form */}
        <form onSubmit={handleAddTicket} className="space-y-4">
          {/* Issue */}
          <div className="form-control w-full">
            <label className="label">
              <span className="label-text font-medium">Issue (in brief)</span>
            </label>
            <input
              type="text"
              value={issue}
              onChange={(e) => setIssue(e.target.value)}
              placeholder="Issue (in brief)"
              className="input input-bordered w-full"
              required
            />
          </div>

          {/* Location */}
          <div className="form-control w-full">
            <label className="label">
              <span className="label-text font-medium">Location</span>
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location"
              className="input input-bordered w-full"
              required
            />
          </div>

          {/* Date Added */}
          <div className="form-control w-full">
            <label className="label">
              <span className="label-text font-medium">Date Added</span>
            </label>
            <input
              type="date"
              value={addedDate}
              onChange={(e) => setAddedDate(e.target.value)}
              className="input input-bordered w-full"
              required
            />
          </div>

          {/* Description */}
          <div className="form-control w-full">
            <label className="label">
              <span className="label-text font-medium">Description</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Issue Description"
              rows={4}
              className="textarea textarea-bordered w-full"
            />
          </div>

          {/* Image */}
          <div className="form-control w-full">
            <label className="label">
              <span className="label-text font-medium">Image</span>
            </label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              className="file-input file-input-bordered w-full"
            />
          </div>

          {/* Buttons */}
          <div className="modal-action justify-end space-x-4">
            <button
              type="button"
              onClick={() => dispatch(toggleAddTicketPopup())}
              className="btn btn-outline"
            >
              Close
            </button>
            <button
              type="submit"
              className={`btn btn-primary ${loading ? "loading" : ""}`}
            >
              Add
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTicketPopup;
