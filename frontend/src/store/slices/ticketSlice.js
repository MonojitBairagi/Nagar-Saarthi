import {createSlice} from "@reduxjs/toolkit"
import axios from "axios"
import { toggleAddTicketPopup } from "./popUpSlice";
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
            state.message = null;
        },
        addTicketRequest(state){
            state.loading = true;
            state.error = null;
            state.message = null;
        },
        addTicketSuccess(state, action){
            state.loading = false;
            state.message = action.payload;
        },
        addTicketFailed(state, action){
            state.loading = false;
            state.error = action.payload;
        },
        resetTicketSlice(state){
            state.loading = false;
            state.error = null;
            state.message = null;
        },
        // 1️⃣ Add these reducers inside createSlice
        updateTicketStatusRequest(state) {
            state.loading = true;
            state.error = null;
            state.message = null;
        },
        updateTicketStatusSuccess(state, action) {
            state.loading = false;
            state.message = action.payload; // optional message like "Status updated"
        },
        updateTicketStatusFailed(state, action) {
            state.loading = false;
            state.error = action.payload;
        },

    },
});

export const fetchAllTickets = () => async (dispatch) => {
    dispatch(ticketSlice.actions.fetchTicketsRequest());
    try {
        const res = await axios.get(`${API_BASE}/api/v1/ticket/all`, { withCredentials: true });
        dispatch(ticketSlice.actions.fetchTicketsSuccess(res.data.tickets));
    } catch (error) {
        dispatch(ticketSlice.actions.fetchTicketsFailed(error.response?.data?.message || "Failed to fetch tickets"));
    }
}

export const addTicket = (data) =>async(dispatch)=>{
    dispatch(ticketSlice.actions.addTicketRequest());
    await axios.post(`${API_BASE}/api/v1/ticket/add`, data, {
        withCredentials: true,
        headers: {
            "Content-Type": "application/json"
        }
    }).then(res=>{
        dispatch(ticketSlice.actions.addTicketSuccess(res.data.message));
        toast.success(res.data.message);
        dispatch(toggleAddTicketPopup());
    }).catch((err) => {
        dispatch(ticketSlice.actions.addTicketFailed(err.response.data.message));
    });
};

export const resetTicketSlice = ()=>(dispatch)=>{
    dispatch(ticketSlice.actions.resetTicketSlice());
};

// 2️⃣ Add the async thunk for updating status
export const updateTicketStatus = ({ ticketId, status }) => async (dispatch) => {
    dispatch(ticketSlice.actions.updateTicketStatusRequest());
    try {
        const res = await axios.put(
            `${API_BASE}/api/v1/ticket/admin/update-status/${ticketId}`,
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


export const fetchMyTickets = () => async (dispatch) => {
  dispatch(ticketSlice.actions.fetchTicketsRequest());
  try {
    const res = await axios.get(`${API_BASE}/api/v1/ticket/mytickets`, {
      withCredentials: true, // ensures token/cookie is sent for authentication
    });
    dispatch(ticketSlice.actions.fetchTicketsSuccess(res.data)); // stores user's tickets in Redux
  } catch (error) {
    dispatch(
      ticketSlice.actions.fetchTicketsFailed(
        error.response?.data?.message || "Failed to fetch your tickets"
      )
    );
  }
};

export default ticketSlice.reducer;