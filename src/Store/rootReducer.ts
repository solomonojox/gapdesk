import { combineReducers } from "@reduxjs/toolkit";

import IssueCategorySlice from "./Administration/IssueCategorySlice";
import IssueTypeSlice from "./Administration/IssueTypeSlice";
import PriorityMatrix from "./Administration/PriorityMatrix";
import AdminUser from "./Administration/AdminUserSlice";
import Ticket from "./Ticket/TicketSlice";
import UnassignedPermissions from "./Administration/UnassignedPermissionsSlice";
import RoleSlice from "./Administration/RoleSlice";
import KnowledgeBaseSlice from "./Ticket/KnowledgeBaseSlice";
import FeaturedKnowledgeBaseSlice from "./Ticket/FeaturedKnowledgeBaseSlice"

export const rootReducer = combineReducers({
    getIssueCategory: IssueCategorySlice,
    getIssueType: IssueTypeSlice,
    getPriorityMatrix: PriorityMatrix,
    getAdminUser: AdminUser,
    getTicket: Ticket,
    getUnassignedPermissions: UnassignedPermissions,
    getRoles: RoleSlice,
    getKnowledgeBase: KnowledgeBaseSlice,
    getFeaturedKnowledgeBase: FeaturedKnowledgeBaseSlice,
});