import React, { useState, useMemo, useEffect } from 'react';
import SupportTickets from '../components/Tickets/SupportTickets';
import { Plus, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTicketFailure, fetchTicketStart, fetchTicketSuccess } from '../Store/Ticket/TicketSlice';
import { TicketService } from '../services/Ticket/TicketService';
import { AppDispatch, RootState } from '../Store/store';

const Tickets = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState(sessionStorage.getItem('ticketTabs') || 'All');
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [priorityFilter, setPriorityFilter] = useState('all');
    const [hasFetched, setHasFetched] = useState(false);

    const tabs = ['All', 'Open', 'Completed', 'Resolved'];

    const handleSetActiveTab = (tab: string) => {
        setActiveTab(tab);
        sessionStorage.setItem("ticketTabs", tab);
    };

    const dispatch = useDispatch<AppDispatch>();
    // Redux state
    const {
        recordData: tickets = [],
        loading,
        error,
    } = useSelector((state: RootState) => state.getTicket);

    // console.log(ticket)

    useEffect(() => {
        const noTickets = tickets.length === 0;
        if (noTickets && !hasFetched) {
            fetchTickets();
            setHasFetched(true);
        }
    }, [tickets.length, hasFetched]);

    const fetchTickets = async () => {
        // setLoading(true);
        dispatch(fetchTicketStart());
        try {
            const tickets = await TicketService.getAll();
            console.log(tickets)
            dispatch(fetchTicketSuccess(tickets));
        } catch (error: any) {
            console.log('Error fetching content:', error);
            dispatch(fetchTicketFailure(error.message));
        } finally {
            // setLoading(false);
        }
    }

    // Filter tickets based on search and filters
    const filteredTickets = useMemo(() => {
        return tickets.filter((ticket: any) => {
            // Search filter
            const matchesSearch =
                ticket.TicketNumber.toString().includes(searchTerm.toLowerCase()) ||
                ticket.Subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                ticket.Status.toLowerCase().includes(searchTerm.toLowerCase()) ||
                ticket.CustomerName.toLowerCase().includes(searchTerm.toLowerCase());

            // Status filter
            const matchesStatus =
                statusFilter === 'all' ||
                ticket.Status === statusFilter;

            // Priority filter
            const matchesPriority =
                priorityFilter === 'all' ||
                ticket.IssueType.PriorityCode === priorityFilter;

            return matchesSearch && matchesStatus && matchesPriority;
        });
    }, [searchTerm, statusFilter, priorityFilter, tickets]);

    // Get counts for each tab (before applying active tab filter)
    const openStatusFilter = filteredTickets.filter((ticket: any) => ticket.Status === "Open");
    // const pendingStatusFilter = filteredTickets.filter((ticket: any) => ticket.Status === "Pending");
    const inProgressStatusFilter = filteredTickets.filter((ticket: any) => ticket.Status === "Completed");
    const resolvedStatusFilter = filteredTickets.filter((ticket: any) => ticket.Status === "Resolved");

    // Apply active tab filter after other filters
    const getFilteredTicketsByTab = () => {
        if (activeTab === 'All') return filteredTickets;
        if (activeTab === 'Open') return filteredTickets.filter((ticket: any) => ticket.Status === 'Open');
        // if (activeTab === 'Pending') return filteredTickets.filter((ticket: any) => ticket.Status === 'Pending');
        if (activeTab === 'Completed') return filteredTickets.filter((ticket: any) => ticket.Status === 'Completed');
        if (activeTab === 'Resolved') return filteredTickets.filter((ticket: any) => ticket.Status === 'Resolved');
        return filteredTickets;
    };

    const finalTickets = getFilteredTicketsByTab();

    return (
        <div className="space-y-4 p-4 pb-10">
            {/* Header remains the same */}
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-3xl font-light">Support Tickets</p>
                    <p className="text-xs">Manage and track all customer support requests.</p>
                </div>
                <button className="flex gap-2 items-center justify-center text-xs bg-primary text-white hover:bg-primaryHover py-2 px-4 rounded-lg" onClick={() => navigate('/tickets/create-ticket', { state: { farwardFrom: 'Tickets' } })}>
                    <Plus className="w-3 h-3" />
                    New Ticket
                </button>
            </div>

            {/* Updated search and filters with handlers */}
            <div className="rounded-lg p-4 border flex items-center justify-between gap-2 flex-1 text-sm">
                <div className="flex gap-2 items-center border rounded-lg p-1.5 w-[60%] ">
                    <Search className="w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search tickets by Id, subject, or customer..."
                        className="outline-none w-full"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value.toLowerCase())}
                    />
                </div>

                <select
                    name="status"
                    id="status"
                    className="border rounded-lg p-2 w-[20%] focus:border-primary outline-none"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="all">All Status</option>
                    <option value="Open">Open</option>
                    {/* <option value="Pending">Pending</option> */}
                    <option value="Completed">Completed</option>
                    <option value="Resolved">Resolved</option>
                </select>

                <select
                    name="priority"
                    id="priority"
                    className="border rounded-lg p-2 w-[20%] focus:border-primary outline-none"
                    value={priorityFilter}
                    onChange={(e) => setPriorityFilter(e.target.value)}
                >
                    <option value="all">All Priority</option>
                    <option value="Critical">Critical</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                </select>
            </div>

            {/* Tabs with updated counts */}
            <div className="flex p-1 bg-gray-100 rounded-lg">
                {tabs.map((tab, idx) => (
                    <button
                        key={idx}
                        className={`flex-1 py-1 text-sm rounded-lg text-gray-500 ${activeTab === tab ? "bg-primary text-white" : ""
                            } first:ml-0 last:mr-0`}
                        onClick={() => handleSetActiveTab(tab)}
                    >
                        {tab}
                        {tab !== "All" && (
                            <span className='ml-2'>
                                (
                                {tab === "Open" && openStatusFilter.length}
                                {/* {tab === "Pending" && pendingStatusFilter.length} */}
                                {tab === "Completed" && inProgressStatusFilter.length}
                                {tab === "Resolved" && resolvedStatusFilter.length}
                                )
                            </span>
                        )}
                    </button>
                ))}
            </div>

            {/* Render filtered tickets */}
            <SupportTickets
                tickets={finalTickets}
                onTicketClick={() => { }}
                onTicketReply={() => { }}
                onTicketReplyClick={(ticket: any) => { console.log(ticket); }}
                onTicketStatusChange={() => { }}
                onTicketStatusClick={() => { }}
                refetch={fetchTickets}
            />
        </div>
    );
}

export default Tickets;