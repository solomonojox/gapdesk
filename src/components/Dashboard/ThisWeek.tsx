import { TrendingUp } from 'lucide-react'
import React from 'react'

const ThisWeek = () => {
    return (
        <div className='border rounded-lg p-4'>
            <p className="font-medium">This Week's Perfomance</p>
            <p className="text-xs">Your support metrics for the current week</p>

            <div className="mt-4 space-y-4">
                <div className="flex items-center justify-between">
                    <p className='text-xs'>Ticket Resolved</p>
                    <p className="font-bold text-lg text-green-600">89</p>
                </div>
                <div className="flex items-center justify-between">
                    <p className='text-xs'>Ticket Resolved</p>
                    <p className="font-bold text-lg text-blue-600">4.8</p>
                </div>
                <div className="flex items-center justify-between">
                    <p className='text-xs'>Ticket Resolved</p>
                    <p className="font-bold text-lg text-purple-600">98%</p>
                </div>
            </div>

            <p className="text-center text-xs text-green-600 flex items-center justify-center mt-4 gap-1"><TrendingUp className='w-3 h-3' /> +15% from last week</p>
        </div>
    )
}

export default ThisWeek