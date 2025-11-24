import React, { useEffect, useState } from 'react'
import DashboardCards from '../components/Dashboard/Cards'
import RecentTickets from '../components/Dashboard/RecentTickets'
import QuickActions from '../components/Dashboard/QuickActions'
import ThisWeek from '../components/Dashboard/ThisWeek'
import { Plus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { fetchIssueCategoryFailure, fetchIssueCategoryStart, fetchIssueCategorySuccess } from '../Store/Administration/IssueCategorySlice'
import { IssueCategoryService } from '../services/Administration/IssueCategoryService'
import { useDispatch } from 'react-redux'
import { fetchIssueTypeFailure, fetchIssueTypeStart, fetchIssueTypeSuccess } from '../Store/Administration/IssueTypeSlice'
import { IssueTypeService } from '../services/Administration/IssueTypeService'
import { fetchPriorityMatrixFailure, fetchPriorityMatrixStart, fetchPriorityMatrixSuccess } from '../Store/Administration/PriorityMatrix'
import { PriorityMatrixService } from '../services/Administration/PriorityMatrixService'
import { AdminUserService } from '../services/Administration/AdminUserService'
import { fetchAdminUserFailure, fetchAdminUserStart, fetchAdminUserSuccess } from '../Store/Administration/AdminUserSlice'
import { TicketService } from '../services/Ticket/TicketService'
import { fetchTicketFailure, fetchTicketStart, fetchTicketSuccess } from '../Store/Ticket/TicketSlice'

const Dashboard = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(true);

    // Load all redux data
    useEffect(() => {
        fetchAllData();
    }, [dispatch]);

    const fetchAllData = async () => {
        setLoading(true);
        dispatch(fetchTicketStart());
        dispatch(fetchAdminUserStart());
        dispatch(fetchIssueCategoryStart());
        dispatch(fetchIssueTypeStart());
        dispatch(fetchPriorityMatrixStart());
        try {
            const tickets = await TicketService.getAll();
            const adminUsers = await AdminUserService.getAll();
            const issueCategories = await IssueCategoryService.getAll();
            const issueTypes = await IssueTypeService.getAll();
            const priorityMatrixs = await PriorityMatrixService.getAll();
            dispatch(fetchTicketSuccess(tickets));
            dispatch(fetchAdminUserSuccess(adminUsers));
            dispatch(fetchIssueCategorySuccess(issueCategories));
            dispatch(fetchIssueTypeSuccess(issueTypes));
            dispatch(fetchPriorityMatrixSuccess(priorityMatrixs));
        } catch (error: any) {
            console.log('Error fetching course content:', error);
            dispatch(fetchTicketFailure(error.message));
            dispatch(fetchAdminUserFailure(error.message));
            dispatch(fetchIssueCategoryFailure(error.message));
            dispatch(fetchIssueTypeFailure(error.message));
            dispatch(fetchPriorityMatrixFailure(error.message));
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className='space-y-4 p-4  pb-10'>
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-3xl font-light">Dashboard</p>
                    <p className="text-xs">Welcome back! Here's what's happening with your support tickets.</p>
                </div>
                <button className="flex gap-2 items-center justify-center text-xs bg-primary text-white hover:bg-primaryHover py-2 px-4 rounded-lg" onClick={() => navigate('/tickets/create-ticket', { state: { farwardFrom: 'Dashboard' } })}>
                    <Plus className='w-3 h-3' />
                    New Ticket
                </button>
            </div>
            <DashboardCards />

            <div className="flex gap-4">
                <div className="w-[70%]">
                    <RecentTickets />
                </div>

                <div className="space-y-4 w-[30%]">
                    <QuickActions />
                    <ThisWeek />
                </div>
            </div>
        </div>
    )
}

export default Dashboard