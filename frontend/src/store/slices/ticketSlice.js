
import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { toggleAddTicketPopup } from "./popupSlice.js";
import { toast } from "react-toastify";

const API_BASE = import.meta.env.VITE_BACKEND_URL;

const ticketSlice = createSlice({
  name: "ticket",
  initialState: {
    loading: false,
    error: null,
    message: null,
    tickets: [],
  },
  reducers: {
    fetchTicketsRequest(state) {
      state.loading = true;
      state.error = null;
      state.message = null;
    },
    fetchTicketsSuccess(state, action) {
      state.loading = false;
      state.tickets = action.payload;
    },
    fetchTicketsFailed(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    addTicketRequest(state) {
      state.loading = true;
      state.error = null;
      state.message = null;
    },
    addTicketSuccess(state, action) {
      state.loading = false;
      state.message = action.payload.message;
      // ✅ Immediately add new ticket to list (no refresh needed)
      if (action.payload.ticket) {
        state.tickets.unshift(action.payload.ticket);
      }
    },
    addTicketFailed(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    resetTicketSlice(state) {
      state.loading = false;
      state.error = null;
      state.message = null;
    },
    updateTicketStatusRequest(state) {
      state.loading = true;
      state.error = null;
      state.message = null;
    },
    updateTicketStatusSuccess(state, action) {
      state.loading = false;
      state.message = action.payload;
    },
    updateTicketStatusFailed(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

// ✅ Fetch All Tickets
export const fetchAllTickets = () => async (dispatch) => {
  dispatch(ticketSlice.actions.fetchTicketsRequest());
  try {
    const res = await axios.get(`${API_BASE}/api/v1/ticket/all`, {
      withCredentials: true,
    });
    dispatch(ticketSlice.actions.fetchTicketsSuccess(res.data.tickets));
  } catch (error) {
    dispatch(
      ticketSlice.actions.fetchTicketsFailed(
        error.response?.data?.message || "Failed to fetch tickets"
      )
    );
  }
};

// ✅ Add Ticket (returns new ticket + refreshes UI instantly)
export const addTicket = (data) => async (dispatch) => {
  dispatch(ticketSlice.actions.addTicketRequest());
  try {
    const res = await axios.post(`${API_BASE}/api/v1/ticket/add`, data, {
      withCredentials: true,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    // ✅ The backend should return both message + new ticket object
    dispatch(
      ticketSlice.actions.addTicketSuccess({
        message: res.data.message,
        ticket: res.data.ticket,
      })
    );

    toast.success(res.data.message);
    dispatch(toggleAddTicketPopup());
  } catch (err) {
    console.error("Add Ticket Error:", err.response?.data || err.message);
    dispatch(
      ticketSlice.actions.addTicketFailed(
        err.response?.data?.message || "Failed to add ticket"
      )
    );
  }
};

// ✅ Reset State
export const resetTicketSlice = () => (dispatch) => {
  dispatch(ticketSlice.actions.resetTicketSlice());
};

// ✅ Update Ticket Status
export const updateTicketStatus =
  ({ ticketId, status }) =>
  async (dispatch) => {
    dispatch(ticketSlice.actions.updateTicketStatusRequest());
    try {
      const res = await axios.put(
        `${API_BASE}/api/v1/ticket/update-status/${ticketId}`,
        { status },
        { withCredentials: true }
      );
      dispatch(ticketSlice.actions.updateTicketStatusSuccess(res.data.message));
    } catch (err) {
      dispatch(
        ticketSlice.actions.updateTicketStatusFailed(
          err.response?.data?.message || "Failed to update status"
        )
      );
    }
  };

// ✅ Fetch Logged-In User's Tickets
export const fetchMyTickets = () => async (dispatch) => {
  dispatch(ticketSlice.actions.fetchTicketsRequest());
  try {
    const res = await axios.get(`${API_BASE}/api/v1/ticket/mytickets`, {
      withCredentials: true,
    });
    dispatch(ticketSlice.actions.fetchTicketsSuccess(res.data));
  } catch (error) {
    dispatch(
      ticketSlice.actions.fetchTicketsFailed(
        error.response?.data?.message || "Failed to fetch your tickets"
      )
    );
  }
};

export default ticketSlice.reducer;
