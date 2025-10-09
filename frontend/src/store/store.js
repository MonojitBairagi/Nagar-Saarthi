import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice.js"; // adjust path if needed
import popupReducer from "./slices/popupSlice.js";
import userReducer from "./slices/userSlice.js";
import ticketReducer from "./slices/ticketSlice.js";
import assignReducer from "./slices/assignSlice.js";


export const store = configureStore({
  reducer: {
    auth: authReducer, // now state.auth will exist!
    popup: popupReducer,
    user: userReducer,
    ticket: ticketReducer,
    assign: assignReducer
  },
});
