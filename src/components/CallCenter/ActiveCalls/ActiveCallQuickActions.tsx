import { Chat } from '@mui/icons-material'
import { Calendar, FileText, MessageSquare, UserPlus } from 'lucide-react'
import React from 'react'
import { useNavigate } from "react-router-dom";

const ActiveCallQuickActions = () => {
    const navigate = useNavigate();
    return (
        <div className="border rounded-lg p-4 space-y-4">
            <p className="text-lg font-light">Quick Actions</p>
            <button className="flex gap-4 items-center border py-2 px-4 rounded-lg w-full text-sm hover:bg-primary hover:text-white">
                <FileText className="w-4 h-4" />
                <p>Create Ticket</p>
            </button>
            <button className="flex gap-4 items-center border py-2 px-4 rounded-lg w-full text-sm hover:bg-primary hover:text-white">
                <UserPlus className="w-4 h-4" />
                <p>View Customer Profile</p>
            </button>
            <button className="flex gap-4 items-center border py-2 px-4 rounded-lg w-full text-sm hover:bg-primary hover:text-white" onClick={() => { navigate('schedule-callback') }}>
                <Calendar className="w-4 h-4" />
                <p>Schedule Follow-up</p>
            </button>
        </div>
    );
}

export default ActiveCallQuickActions