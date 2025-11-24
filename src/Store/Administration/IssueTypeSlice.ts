import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    recordData: [],
    loading: false,
    error: null
}

const IssueTypeSlice = createSlice({
    name: "issueType",
    initialState,
    reducers: {
        fetchIssueTypeStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        fetchIssueTypeSuccess: (state, action) => {
            state.recordData = action.payload;
            state.loading = false;
            state.error = null;
        },
        fetchIssueTypeFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});

export const { fetchIssueTypeStart, fetchIssueTypeSuccess, fetchIssueTypeFailure } = IssueTypeSlice.actions;
export default IssueTypeSlice.reducer;