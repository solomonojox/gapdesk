import { createSlice } from "@reduxjs/toolkit";
import { KnowledgeBaseArticle } from "../../types/knowledgeBaseType";

interface KnowledgeBase {
    recordData: KnowledgeBaseArticle[];
    loading: boolean;
    error: string | null | undefined;
}

const initialState: KnowledgeBase = {
    recordData: [],
    loading: false,
    error: null
}

const KnowledgeBaseSlice = createSlice({
    name: "KnowledgeBase",
    initialState,
    reducers: {
        fetchKnowledgeBaseStart: (state) => {
            state.loading = true;
            state.error = null;
        },

        fetchKnowledgeBaseSuccess: (state, action) => {
            state.recordData = action.payload;
            state.loading = false;
            state.error = null;
        },
        fetchKnowledgeBaseFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});

export const { fetchKnowledgeBaseStart, fetchKnowledgeBaseSuccess, fetchKnowledgeBaseFailure } = KnowledgeBaseSlice.actions;
export default KnowledgeBaseSlice.reducer;