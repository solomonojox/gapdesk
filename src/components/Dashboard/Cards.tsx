import { CheckCircle, Info, Ticket, TimerIcon } from 'lucide-react'
import React from 'react'

const DashboardCards = () => {
    return (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
            {/* Primary Card */}
            <div className="flex flex-col rounded-lg shadow-sm border p-6 space-y-2 bg-primary text-white">
                <div className="flex justify-between">
                    <p className="text-xs font-light">Total Tickets</p>
                    <Ticket className='w-4 h-4' />
                </div>
                <p className="text-2xl font-medium">1,245</p>
                <p className="text-xs font-light">All time tickets</p>
                <p className='text-[10px] font-light'><span className="text-green-300">+12%</span> from last month</p>
            </div>

            {/* Secondary Cards */}
            <div className="flex flex-col rounded-lg shadow-sm border p-6 space-y-2 bg-white">
                <div className="flex justify-between">
                    <p className="text-xs font-light">Open Tickets</p>
                    <Info className='w-4 h-4 text-primary' />
                </div>
                <p className="text-2xl font-medium">45</p>
                <p className="text-xs font-light">Needs attention</p>
                <p className='text-[10px] font-light'><span className="text-red-500">-8%</span> from last month</p>
            </div>

            <div className="flex flex-col rounded-lg shadow-sm border p-6 space-y-2 bg-white">
                <div className="flex justify-between">
                    <p className="text-xs font-light">Resolved Today</p>
                    <CheckCircle className='w-4 h-4 text-primary' />
                </div>
                <p className="text-2xl font-medium">23</p>
                <p className="text-xs font-light">Completed tickets</p>
                <p className='text-[10px] font-light'><span className="text-green-500">+15%</span> from last month</p>
            </div>

            <div className="flex flex-col rounded-lg shadow-sm border p-6 space-y-2 bg-white">
                <div className="flex justify-between">
                    <p className="text-xs font-light">Avg Response Time</p>
                    <TimerIcon className='w-4 h-4 text-primary' />
                </div>
                <p className="text-2xl font-medium">2.5h</p>
                <p className="text-xs font-light">First response</p>
                <p className='text-[10px] font-light'><span className="text-green-500">+20%</span> from last month</p>
            </div>
        </div>
    )
}

export default DashboardCards