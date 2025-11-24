import { ChartColumn, CheckCircle, Clock, GitGraphIcon, Info, Ticket, TimerIcon, TrendingUp, User2, User2Icon, UserPlus, Users } from 'lucide-react'
import React from 'react'
import { useNavigate } from 'react-router-dom';

const ActionBtnCards = () => {
    const navigate = useNavigate();

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <button
                className="flex items-center rounded-lg border p-6 bg-white gap-2 text-start hover:bg-gray-50"
                onClick={() => navigate("team-members")}
            >
                <div className="flex justify-center items-center bg-primary h-10 w-10 rounded-xl">
                    <Users className="w-5 h-5 text-white" />
                </div>
                <div className="flex flex-col items-start">
                    <p className="text-lg font-light">Manage Team Members</p>
                    <p className="text-xs font-light">View, edit, and manage your support team</p>
                </div>
            </button>

            <button
                className="flex items-center rounded-lg border p-6 bg-white gap-2 text-start hover:bg-gray-50"
                onClick={() => navigate("team-analytics")}
            >
                <div className="flex justify-center items-center bg-green-600 h-10 w-10 rounded-xl">
                    <ChartColumn className="w-5 h-5 text-white" />
                </div>
                <div className="flex flex-col items-start">
                    <p className="text-lg font-light">Team Analytics</p>
                    <p className="text-xs font-light">Performance metrics and insights</p>
                </div>
            </button>

            <button
                className="flex items-center rounded-lg border p-6 bg-white gap-2 text-start hover:bg-gray-50"
                onClick={() => navigate("/support-team/team-members/add-team-member")}
            >
                <div className="flex justify-center items-center bg-purple-600 h-10 w-10 rounded-xl">
                    <UserPlus className="w-5 h-5 text-white" />
                </div>
                <div className="flex flex-col items-start">
                    <p className="text-lg font-light">Add New Member</p>
                    <p className="text-xs font-light">Onboard a new team member</p>
                </div>
            </button>
        </div>
    );
}

export default ActionBtnCards