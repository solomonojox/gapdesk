import { CheckCircle, Clock, Info, Ticket, TimerIcon, TrendingUp, User2, User2Icon, Users } from 'lucide-react'
import React from 'react'

const SupportStatCards = () => {
    return (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
            {/* Primary Card */}
            <div className="flex flex-col rounded-lg shadow-sm border p-6 space-y-2 bg-white">
                <div className="flex justify-between">
                    <p className="text-xs font-light">Total Team Members</p>
                    <Users className='w-4 h-4 text-primary' />
                </div>
                <p className="text-2xl font-medium">24</p>
                <p className="text-xs font-light">Active support agents</p>
                <p className='text-[10px] font-light'><span className="text-green-300">+2%</span> this month</p>
            </div>

            {/* Secondary Cards */}
            <div className="flex flex-col rounded-lg shadow-sm border p-6 space-y-2 bg-white">
                <div className="flex justify-between">
                    <p className="text-xs font-light">Average Response Time</p>
                    <Clock className='w-4 h-4 text-primary' />
                </div>
                <p className="text-2xl font-medium">1.2h</p>
                <p className="text-xs font-light">Last 24 hours</p>
                <p className='text-[10px] font-light'><span className="text-red-500">-15%</span> this week</p>
            </div>

            <div className="flex flex-col rounded-lg shadow-sm border p-6 space-y-2 bg-white">
                <div className="flex justify-between">
                    <p className="text-xs font-light">Tickets Resolved</p>
                    <Ticket className='w-4 h-4 text-primary' />
                </div>
                <p className="text-2xl font-medium">847</p>
                <p className="text-xs font-light">This week</p>
                <p className='text-[10px] font-light'><span className="text-green-500">+12%</span> from last week</p>
            </div>

            <div className="flex flex-col rounded-lg shadow-sm border p-6 space-y-2 bg-white">
                <div className="flex justify-between">
                    <p className="text-xs font-light">Team Performance</p>
                    <TrendingUp className='w-4 h-4 text-primary' />
                </div>
                <p className="text-2xl font-medium">94%</p>
                <p className="text-xs font-light">Customer satisfaction</p>
                <p className='text-[10px] font-light'><span className="text-green-500">+3%</span> from last month</p>
            </div>
        </div>
    )
}

export default SupportStatCards