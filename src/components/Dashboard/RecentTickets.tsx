import { ArrowRight, DotIcon } from 'lucide-react'
import React from 'react'

const RecentTickets = () => {
    const tickets = [
        { number: 12345, status: 'open', priority: 'high', issue: 'Login issues with mobile app', raisedBy: 'Sarah Johnson', time: '2 hours ago' },
        { number: 12344, status: 'pending', priority: 'medium', issue: 'Billing question about subscription', raisedBy: 'Mike Chen', time: '4 hours ago' },
        { number: 12343, status: 'resolved', priority: 'low', issue: 'Feature request: Dark mode', raisedBy: 'Emma Wilson', time: '1 day ago' },
        { number: 12342, status: 'open', priority: 'medium', issue: 'Account deletion request', raisedBy: 'David Brown', time: '2 days ago' },
    ]
    return (
        <div className='rounded-lg shadow-sm p-4 border space-y-4 text-sm'>
            <div className="flex justify-between items-center">
                <div>
                    <h3 className='text-lg'>Recent Tickets</h3>
                    <p className="text-xs">Latest support requests that need your attention</p>
                </div>
                <button className="flex items-center justify-center rounded-lg border gap-3 p-2 px-4 shadow-sm text-sm hover:bg-primary hover:text-white transition-all">
                    View All
                    <ArrowRight className='w-4 h-4' />
                </button>
            </div>

            {tickets.map((ticket, index) =>
                <div key={index} className="flex flex-col gap-4 rounded-lg border p-4">
                    <div className="rounded-lg flex justify-between items-center">
                        <div>
                            <div className='flex items-center gap-2'>
                                <p className="text-sm">#{ticket.number}</p>
                                <button className={`px-2 border ${ticket.status === 'open' ? 'bg-red-100 text-red-600' : ticket.status === 'pending' ? 'bg-yellow-100 text-yellow-600' : 'bg-green-100 text-green-600'} rounded-lg text-xs py-0.5`}>{ticket.status}</button>
                                <button className={`px-2 bg-red-100 rounded-lg text-xs py-0.5 border ${ticket.priority === 'high' ? 'bg-red-100 text-red-600' : ticket.priority === 'medium' ? 'bg-yellow-100 text-yellow-600' : 'bg-green-100 text-green-600'}`}>{ticket.priority}</button>
                            </div>

                            <p className='mt-2 font-medium cursor-pointer'>{ticket.issue}</p>
                            <p className="text-xs flex items-center text-gray-500">{ticket.raisedBy} <DotIcon /> {ticket.time}</p>
                        </div>
                        <ArrowRight className='w-4 h-4 text-gray-600 cursor-pointer' />
                    </div>
                </div>
            )}
        </div>
    )
}

export default RecentTickets