import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { toggleRecordTicketPopup } from "./popupSlice.js";

const API_BASE = import.meta.env.VITE_BACKEND_URL;

const assignSlice = createSlice({
    name: "assign",
    initialState: {
        loading: false,
        error: null,
        userAssignedTickets: [],
        allAssignedTickets: [],
        message: null,
    },
    reducers: {
        fetchUserAssignedTicketsRequest(state){
            state.loading=true;
            state.error=null;
            state.message=null;
        },
        fetchUserAssignedTicketsSuccess(state, action){
            state.loading=false;
            state.userAssignedTickets=action.payload;
        },
        fetchUserAssignedTicketsFailed(state, action){
            state.loading=false;
            state.error=action.payload;
        },
        recordTicketRequest(state){
            state.loading=true;
            state.error=null;
            state.message=null;
        },
        recordTicketSuccess(state, action){
            state.loading=false;
            state.message=action.payload;
        },
        recordTicketFailed(state, action){
            state.loading=false;
            state.error=action.payload;
            state.message=null;
        },
        fetchAllAssignedTicketsRequest(state){
            state.loading=true;
            state.error=null;
            state.message=null;
        },
        fetchAllAssignedTicketsSuccess(state, action){
            state.loading=false;
            state.allAssignedTickets=action.payload;
        },
        fetchAllAssignedTicketsFailed(state, action){
            state.loading=false;
            state.error=action.payload;
        },

        completeTicketRequest(state){
            state.loading=true;
            state.error=null;
            state.message=null;
        },
        completeTicketSuccess(state, action){
            state.loading=false;
            state.message=action.payload;
        },
        completeTicketFailed(state, action){
            state.loading=false;
            state.error=action.payload;
            state.message=null;
        },
        resetAssignSlice(state){
            state.loading=false;
            state.error=null;
            state.message=null;
        },
    },
});

export const fetchUserAssignedTickets = ()=>async(dispatch)=>{
    dispatch(assignSlice.actions.fetchUserAssignedTicketsRequest());
    await axios.get(`${API_BASE}/api/v1/assign/my-assigned-tickets`, { withCredentials: true}).then((res)=>{
        dispatch(
            assignSlice.actions.fetchUserAssignedTicketsSuccess(
                res.data.assignedTickets
            )
        );
    }).catch(err=>{
        dispatch(assignSlice.actions.fetchUserAssignedTicketsFailed(
            err.response.data.message
        )
    );
    });
};

export const fetchAllAssignedTickets = () => async (dispatch) => {
    dispatch(assignSlice.actions.fetchAllAssignedTicketsRequest());
    await axios.get(`${API_BASE}/api/v1/assign/assigned-tickets-by-users`, { withCredentials: true }).then((res)=>{
        dispatch(
            assignSlice.actions.fetchAllAssignedTicketsSuccess(
                res.data.assignedTickets
            )
        );
    }).catch(err=>{
        dispatch(assignSlice.actions.fetchAllAssignedTicketsFailed(
            err.response.data.message
        )
    );
    });
};

// export const recordAssignTicket =({email, ticketId})=>async(dispatch)=>{
//     dispatch(assignSlice.actions.recordTicketRequest());
//     await axios.post(`${API_BASE}/api/v1/assign/record-assign-ticket/${ticketId}`,
//         {email},{
//             withCredentials:true,
//             headers: {
//                 "Content-Type": "application/json",
//             },
//         }
//     ).then(res=>{
//         dispatch(assignSlice.actions.recordTicketSuccess(res.data.message));
//         dispatch(toggleRecordTicketPopup());
//     }).catch(err=>{
//         dispatch(assignSlice.actions.recordTicketFailed(err.response.data.message));
//     });
// };



export const recordAssignTicket = ({ email, ticketId }) => async (dispatch) => {
  dispatch(assignSlice.actions.recordTicketRequest());
  try {
    const res = await axios.post(
      `${API_BASE}/api/v1/assign/record-assign-ticket/${ticketId}`,
      { email },
      { withCredentials: true, headers: { "Content-Type": "application/json" } }
    );
    dispatch(assignSlice.actions.recordTicketSuccess(res.data.message));
    // ❌ DO NOT toggle popup here
  } catch (err) {
    dispatch(
      assignSlice.actions.recordTicketFailed(
        err.response?.data?.message || "Failed to assign ticket"
      )
    );
  }
};


export const completeTicket = ({ email, ticketId }) => async(dispatch) => {
    dispatch(assignSlice.actions.completeTicketRequest());
    await axios.put(`${API_BASE}/api/v1/assign/complete-assigned-ticket/${ticketId}`,
       {email},
       {
        withCredentials: true,
        headers: {
            "Content-Type": "application/json",
        },
       } 
    ).then(res=>{
        dispatch(assignSlice.actions.completeTicketSuccess(res.data.message));
        console.log(res.data.message);
    }).catch(err=>{
        dispatch(assignSlice.actions.completeTicketFailed(err.response.data.message));
        console.log("Hello");
        console.log(err);
    });
};

export const resetAssignSlice = ()=>(dispatch)=>{
    dispatch(assignSlice.actions.resetAssignSlice());
};

export default assignSlice.reducer;

