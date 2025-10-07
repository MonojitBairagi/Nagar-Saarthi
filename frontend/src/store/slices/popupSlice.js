import {createSlice} from "@reduxjs/toolkit"

const popupSlice = createSlice({
    name: "popup",
    initialState: {
        settingPopup: false,
        addTicketPopup: false,
        readTicketPopup: false,
        recordTicketPopup: false,
        completeTicketPopup: false,
        addNewAdminPopup: false,
    },
    reducers: {
        toggleSettingPopup(state){
            state.settingPopup = !state.settingPopup;
        },
        toggleAddTicketPopup(state){
            state.addTicketPopup = !state.addTicketPopup;
        },
        toggleReadTicketPopup(state){
            state.readTicketPopup = !state.readTicketPopup;
        },
        toggleRecordTicketPopup(state){
            state.recordTicketPopup = !state.recordTicketPopup;
        },
        toggleAddNewAdminPopup(state){
            state.addNewAdminPopup = !state.addNewAdminPopup;
        },
        toggleCompleteTicketPopup(state){
            state.completeTicketPopup = !state.completeTicketPopup;
        },
        closeAllPopup(state){
            state.addTicketPopup = false;
            state.addNewAdminPopup = false;
            state.readTicketPopup = false;
            state.recordTicketPopup = false;
            state.completeTicketPopup = false;
            state.settingPopup = false;
        },
    },
});

export const {
    closeAllPopup, 
    toggleAddTicketPopup,
    toggleAddNewAdminPopup,
    toggleReadTicketPopup,
    toggleRecordTicketPopup,
    toggleCompleteTicketPopup,
    toggleSettingPopup
} = popupSlice.actions;

export default popupSlice.reducer;