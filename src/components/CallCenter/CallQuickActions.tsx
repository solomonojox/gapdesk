import { Chat } from '@mui/icons-material'
import { Calendar, FileText, MessageSquare, Search } from 'lucide-react'
import React from 'react'
import { useNavigate } from "react-router-dom";

const CallQuickActions = () => {
    const navigate = useNavigate();
    return (
        <div className="border rounded-lg p-4 space-y-4">
            <p className="text-lg font-light">Quick Actions</p>
            <button className="flex gap-4 items-center border py-2 px-4 rounded-lg w-full text-sm hover:bg-gray-100">
                <Search className="w-4 h-4" />
                <p>Customer Lookup</p>
            </button>
            <button className="flex gap-4 items-center border py-2 px-4 rounded-lg w-full text-sm hover:bg-gray-100" onClick={() => navigate('/tickets/create-ticket', { state: { farwardFrom: 'Call Center' } })}>
                <FileText className="w-4 h-4" />
                <p>Create Ticket</p>
            </button>
            <button className="flex gap-4 items-center border py-2 px-4 rounded-lg w-full text-sm hover:bg-gray-100" onClick={() => { navigate('schedule-callback') }}>
                <Calendar className="w-4 h-4" />
                <p>Schedule Callback</p>
            </button>
            <button className="flex gap-4 items-center border py-2 px-4 rounded-lg w-full text-sm hover:bg-gray-100">
                <MessageSquare className="w-4 h-4" />
                <p>Send SMS</p>
            </button>
        </div>
    );
}

export default CallQuickActions