import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    recordData: [],
    loading: false,
    error: null
}

const AdminUserSlice = createSlice({
    name: "AdminUser",
    initialState,
    reducers: {
        fetchAdminUserStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        fetchAdminUserSuccess: (state, action) => {
            state.recordData = action.payload;
            state.loading = false;
            state.error = null;
        },
        fetchAdminUserFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});

export const { fetchAdminUserStart, fetchAdminUserSuccess, fetchAdminUserFailure } = AdminUserSlice.actions;
export default AdminUserSlice.reducer;