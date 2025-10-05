import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { toggleRecordTicketPopup } from "./popUpSlice";

const API_BASE = import.meta.env.VITE_BACKEND_URL;

const borrowSlice = createSlice({
    name: "borrow",
    initialState: {
        loading: false,
        error: null,
        userBorrowedTickets: [],
        allBorrowedTickets: [],
        message: null,
    },
    reducers: {
        fetchUserBorrowedTicketsRequest(state){
            state.loading=true;
            state.error=null;
            state.message=null;
        },
        fetchUserBorrowedTicketsSuccess(state, action){
            state.loading=false;
            state.userBorrowedTickets=action.payload;
        },
        fetchUserBorrowedTicketsFailed(state, action){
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
        fetchAllBorrowedTicketsRequest(state){
            state.loading=true;
            state.error=null;
            state.message=null;
        },
        fetchAllBorrowedTicketsSuccess(state, action){
            state.loading=false;
            state.allBorrowedTickets=action.payload;
        },
        fetchAllBorrowedTicketsFailed(state, action){
            state.loading=false;
            state.error=action.payload;
        },

        returnTicketRequest(state){
            state.loading=true;
            state.error=null;
            state.message=null;
        },
        returnTicketSuccess(state, action){
            state.loading=false;
            state.message=action.payload;
        },
        returnTicketFailed(state, action){
            state.loading=false;
            state.error=action.payload;
            state.message=null;
        },
        resetBorrowSlice(state){
            state.loading=false;
            state.error=null;
            state.message=null;
        },
    },
});

export const fetchUserBorrowedTickets = ()=>async(dispatch)=>{
    dispatch(borrowSlice.actions.fetchUserBorrowedTicketsRequest());
    await axios.get(`${API_BASE}/api/v1/borrow/my-borrowed-tickets`, { withCredentials: true}).then((res)=>{
        dispatch(
            borrowSlice.actions.fetchUserBorrowedTicketsSuccess(
                res.data.borrowedTickets
            )
        );
    }).catch(err=>{
        dispatch(borrowSlice.actions.fetchUserBorrowedTicketsFailed(
            err.response.data.message
        )
    );
    });
};

export const fetchAllBorrowedTickets = () => async (dispatch) => {
    dispatch(borrowSlice.actions.fetchAllBorrowedTicketsRequest());
    await axios.get(`${API_BASE}/api/v1/borrow/borrowed-tickets-by-users`, { withCredentials: true }).then((res)=>{
        dispatch(
            borrowSlice.actions.fetchAllBorrowedTicketsSuccess(
                res.data.borrowedTickets
            )
        );
    }).catch(err=>{
        dispatch(borrowSlice.actions.fetchAllBorrowedTicketsFailed(
            err.response.data.message
        )
    );
    });
};

export const recordBorrowTicket =({email, ticketId})=>async(dispatch)=>{
    dispatch(borrowSlice.actions.recordTicketRequest());
    await axios.post(`${API_BASE}/api/v1/borrow/record-borrow-ticket/${ticketId}`,
        {email},{
            withCredentials:true,
            headers: {
                "Content-Type": "application/json",
            },
        }
    ).then(res=>{
        dispatch(borrowSlice.actions.recordTicketSuccess(res.data.message));
        dispatch(toggleRecordTicketPopup());
    }).catch(err=>{
        dispatch(borrowSlice.actions.recordTicketFailed(err.response.data.message));
    });
};

export const returnTicket = ({ email, ticketId }) => async(dispatch) => {
    dispatch(borrowSlice.actions.returnTicketRequest());
    await axios.put(`${API_BASE}/api/v1/borrow/return-borrowed-ticket/${ticketId}`,
       {email},
       {
        withCredentials: true,
        headers: {
            "Content-Type": "application/json",
        },
       } 
    ).then(res=>{
        dispatch(borrowSlice.actions.returnTicketSuccess(res.data.message));
    }).catch(err=>{
        dispatch(borrowSlice.actions.returnTicketFailed(err.response.data.message));
    });
};

export const resetBorrowSlice = ()=>(dispatch)=>{
    dispatch(borrowSlice.actions.resetBorrowSlice());
};

export default borrowSlice.reducer;

