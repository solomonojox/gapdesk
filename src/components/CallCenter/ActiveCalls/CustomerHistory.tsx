import React from 'react'

type HistoryProps = {
    customer: any
}

const CustomerHistory = ({ customer }: HistoryProps) => {

    return (
        <div className="p-4 rounded-lg border">
            <div className="flex items-center gap-2 mb-4">
                <p className="text-lg font-light">Customer History</p>
            </div>

            <div className="space-y-4">
                <div>
                    <p className="text-sm">Previous Tickets: {customer.prevTicket}</p>
                    <p className="text-xs text-gray-500">Last contact: 2 weeks ago</p>
                </div>
                <div>
                    <p className="text-sm">Account Status: Active</p>
                    <p className="text-xs text-gray-500">Customer since: Jan 2025</p>
                </div>
            </div>
        </div>
    );
}

export default CustomerHistory