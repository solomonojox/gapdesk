import { createSlice } from "@reduxjs/toolkit";
import { KnowledgeBaseArticle } from "../../types/knowledgeBaseType";

interface FeaturedKnowledgeBase {
    recordData: KnowledgeBaseArticle[];
    loading: boolean;
    error: string | null | undefined;
}

const initialState: FeaturedKnowledgeBase = {
    recordData: [],
    loading: false,
    error: null
}

const FeaturedKnowledgeBaseSlice = createSlice({
    name: "FeaturedKnowledgeBase",
    initialState,
    reducers: {
        fetchFeaturedKnowledgeBaseStart: (state) => {
            state.loading = true;
            state.error = null;
        },

        fetchFeaturedKnowledgeBaseSuccess: (state, action) => {
            state.recordData = action.payload;
            state.loading = false;
            state.error = null;
        },
        fetchFeaturedKnowledgeBaseFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});

export const { fetchFeaturedKnowledgeBaseStart, fetchFeaturedKnowledgeBaseSuccess, fetchFeaturedKnowledgeBaseFailure } = FeaturedKnowledgeBaseSlice.actions;
export default FeaturedKnowledgeBaseSlice.reducer;