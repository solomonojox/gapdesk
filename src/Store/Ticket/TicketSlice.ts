import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    recordData: [],
    loading: false,
    error: null
}

const TicketSlice = createSlice({
    name: "Ticket",
    initialState,
    reducers: {
        fetchTicketStart: (state) => {
            state.loading = true;
            state.error = null;
        },

        fetchTicketSuccess: (state, action) => {
            state.recordData = action.payload;
            state.loading = false;
            state.error = null;
        },
        fetchTicketFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});

export const { fetchTicketStart, fetchTicketSuccess, fetchTicketFailure } = TicketSlice.actions;
export default TicketSlice.reducer;