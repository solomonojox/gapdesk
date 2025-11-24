import { CheckCircle, Clock, Star, User2, User2Icon, Users } from 'lucide-react'
import React from 'react'

const TeamAnalyticsStatCards = () => {
    return (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
            {/* Primary Card */}
            <div className="flex flex-col rounded-lg shadow-sm border p-6 space-y-2 bg-white">
                <div className="flex justify-between">
                    <p className="text-xs font-light">Active Agents</p>
                    <Users className='w-4 h-4 text-primary' />
                </div>
                <p className="text-2xl font-medium">12</p>
                <p className="text-xs font-light">Cureently online</p>
                <p className='text-[10px] font-light'><span className="text-green-300">+2%</span> from last week</p>
            </div>

            {/* Secondary Cards */}
            <div className="flex flex-col rounded-lg shadow-sm border p-6 space-y-2 bg-white">
                <div className="flex justify-between">
                    <p className="text-xs font-light">Average Response Time</p>
                    <Clock className='w-4 h-4 text-primary' />
                </div>
                <p className="text-2xl font-medium">2.3h</p>
                <p className="text-xs font-light">Last 24 hours</p>
                <p className='text-[10px] font-light'><span className="text-green-500">+15%</span> from last week</p>
            </div>

            <div className="flex flex-col rounded-lg shadow-sm border p-6 space-y-2 bg-white">
                <div className="flex justify-between">
                    <p className="text-xs font-light">Resolution Rate</p>
                    <CheckCircle className='w-4 h-4 text-primary' />
                </div>
                <p className="text-2xl font-medium">94%</p>
                <p className="text-xs font-light">This week</p>
                <p className='text-[10px] font-light'><span className="text-green-500">+5%</span> from last week</p>
            </div>

            <div className="flex flex-col rounded-lg shadow-sm border p-6 space-y-2 bg-white">
                <div className="flex justify-between">
                    <p className="text-xs font-light">Customer Satisfaction</p>
                    <Star className='w-4 h-4 text-primary' />
                </div>
                <p className="text-2xl font-medium">4.8</p>
                <p className="text-xs font-light">Average Rating</p>
                <p className='text-[10px] font-light'><span className="text-green-500">+0.2%</span> from last month</p>
            </div>
        </div>
    )
}

export default TeamAnalyticsStatCards