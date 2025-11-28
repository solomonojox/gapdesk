import { createSlice } from "@reduxjs/toolkit";
import { RoleType } from "../../types/roleType";

interface RoleState {
    recordData: RoleType[];
    loading: boolean;
    error: string | null | undefined;
}

const initialState: RoleState = {
    recordData: [],
    loading: false,
    error: null
}

const RoleSlice = createSlice({
    name: "Role",
    initialState,
    reducers: {
        fetchRoleStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        fetchRoleSuccess: (state, action) => {
            state.recordData = action.payload;
            state.loading = false;
            state.error = null;
        },
        fetchRoleFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});

export const { fetchRoleStart, fetchRoleSuccess, fetchRoleFailure } = RoleSlice.actions;
export default RoleSlice.reducer;