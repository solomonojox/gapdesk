import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    recordData: [],
    loading: false,
    error: null
}

const PriorityMatrixSlice = createSlice({
    name: "priorityMatrix",
    initialState,
    reducers: {
        fetchPriorityMatrixStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        fetchPriorityMatrixSuccess: (state, action) => {
            state.recordData = action.payload;
            state.loading = false;
            state.error = null;
        },
        fetchPriorityMatrixFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});

export const { fetchPriorityMatrixStart, fetchPriorityMatrixSuccess, fetchPriorityMatrixFailure } = PriorityMatrixSlice.actions;
export default PriorityMatrixSlice.reducer;