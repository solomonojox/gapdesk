import { combineReducers } from "@reduxjs/toolkit";

import IssueCategorySlice from "./Administration/IssueCategorySlice";
import IssueTypeSlice from "./Administration/IssueTypeSlice";
import PriorityMatrix from "./Administration/PriorityMatrix";
import AdminUser from "./Administration/AdminUserSlice";
import Ticket from "./Ticket/TicketSlice";
import UnassignedPermissions from "./Administration/UnassignedPermissionsSlice";

export const rootReducer = combineReducers({
    getIssueCategory: IssueCategorySlice,
    getIssueType: IssueTypeSlice,
    getPriorityMatrix: PriorityMatrix,
    getAdminUser: AdminUser,
    getTicket: Ticket,
    getUnassignedPermissions: UnassignedPermissions
});