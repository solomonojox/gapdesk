import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    recordData: [],
    loading: false,
    error: null
}

const IssueCategorySlice = createSlice({
    name: "issueCategory",
    initialState,
    reducers: {
        fetchIssueCategoryStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        fetchIssueCategorySuccess: (state, action) => {
            state.recordData = action.payload;
            state.loading = false;
            state.error = null;
        },
        fetchIssueCategoryFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});

export const { fetchIssueCategoryStart, fetchIssueCategorySuccess, fetchIssueCategoryFailure } = IssueCategorySlice.actions;
export default IssueCategorySlice.reducer;