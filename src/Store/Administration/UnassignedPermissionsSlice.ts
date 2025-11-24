import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    recordData: [],
    loading: false,
    error: null
}

const UnassignedPermissionsSlice = createSlice({
    name: "unassignedPermissions",
    initialState,
    reducers: {
        fetchUnassignedPermissionsStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        fetchUnassignedPermissionsSuccess: (state, action) => {
            state.recordData = action.payload;
            state.loading = false;
            state.error = null;
        },
        fetchUnassignedPermissionsFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});

export const { fetchUnassignedPermissionsStart, fetchUnassignedPermissionsSuccess, fetchUnassignedPermissionsFailure } = UnassignedPermissionsSlice.actions;
export default UnassignedPermissionsSlice.reducer;