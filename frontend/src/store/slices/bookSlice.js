import {createSlice} from "@reduxjs/toolkit"
import axios from "axios"
import { toggleAddBookPopup } from "./popUpSlice";
import { toast } from "react-toastify";

const API_BASE = import.meta.env.VITE_BACKEND_URL;

const bookSlice = createSlice({
    name: "book",
    initialState: {
        loading: false,
        error: null,
        message: null,
        books: [],
    },
    reducers: {
        fetchBooksRequest(state) {
            state.loading = true;
            state.error = null;
            state.message = null;
        },
        fetchBooksSuccess(state, action) {
            state.loading = false;
            state.books = action.payload;
        },
        fetchBooksFailed(state, action) {
            state.loading = false;
            state.error = action.payload;
            state.message = null;
        },
        addBookRequest(state){
            state.loading = true;
            state.error = null;
            state.message = null;
        },
        addBookSuccess(state, action){
            state.loading = false;
            state.message = action.payload;
        },
        addBookFailed(state, action){
            state.loading = false;
            state.error = action.payload;
        },
        resetBookSlice(state){
            state.loading = false;
            state.error = null;
            state.message = null;
        },
        // 1️⃣ Add these reducers inside createSlice
        updateBookStatusRequest(state) {
            state.loading = true;
            state.error = null;
            state.message = null;
        },
        updateBookStatusSuccess(state, action) {
            state.loading = false;
            state.message = action.payload; // optional message like "Status updated"
        },
        updateBookStatusFailed(state, action) {
            state.loading = false;
            state.error = action.payload;
        },

    },
});

export const fetchAllBooks = () => async (dispatch) => {
    dispatch(bookSlice.actions.fetchBooksRequest());
    try {
        const res = await axios.get(`${API_BASE}/api/v1/book/all`, { withCredentials: true });
        dispatch(bookSlice.actions.fetchBooksSuccess(res.data.books));
    } catch (error) {
        dispatch(bookSlice.actions.fetchBooksFailed(error.response?.data?.message || "Failed to fetch books"));
    }
}

export const addBook = (data) =>async(dispatch)=>{
    dispatch(bookSlice.actions.addBookRequest());
    await axios.post(`${API_BASE}/api/v1/book/add`, data, {
        withCredentials: true,
        headers: {
            "Content-Type": "application/json"
        }
    }).then(res=>{
        bookSlice.actions.addBookSuccess(res.data.message);
        toast.success(res.data.message);
        dispatch(toggleAddBookPopup());
    }).catch((err) => {
        dispatch(bookSlice.actions.addBookFailed(err.response.data.message));
    });
};

export const resetBookSlice = ()=>(dispatch)=>{
    dispatch(bookSlice.actions.resetBookSlice());
};

// 2️⃣ Add the async thunk for updating status
export const updateBookStatus = ({ bookId, status }) => async (dispatch) => {
    dispatch(bookSlice.actions.updateBookStatusRequest());
    try {
        const res = await axios.put(
            `${API_BASE}/api/v1/book/admin/update-status/${bookId}`,
            { status },
            { withCredentials: true }
        );
        dispatch(bookSlice.actions.updateBookStatusSuccess(res.data.message));
    } catch (err) {
        dispatch(
            bookSlice.actions.updateBookStatusFailed(
                err.response?.data?.message || "Failed to update status"
            )
        );
    }
};


export default bookSlice.reducer;