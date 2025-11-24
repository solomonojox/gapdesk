import { Mic, Pause, Phone, PhoneOff, Volume2 } from 'lucide-react'
import React from 'react'

type CallProps = {
    customer: any
}

const CallInterface = ({ customer }: CallProps) => {
    const getStatusColor = (status: string) => {
        switch (status) {
            case "low":
                return "bg-green-50 text-green-600";
            case "medium":
                return "bg-yellow-100 text-yellow-600";
            case "high":
                return "bg-red-100 text-red-600";
            default:
                return "bg-gray-100 text-gray-600";
        }
    }

    return (
        <div className='p-4 rounded-lg border border-green-600 space-y-10'>
            <div className="flex items-center gap-4">
                <Phone className="w-6 h-6 text-green-600" />
                <p className="text-xl font-light">Call in Progress</p>
            </div>

            <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center bg-gray-100 h-16 w-16 rounded-full">SJ</div>
                    <div className='space-y-1'>
                        <p className="text-sm">{customer.name}</p>
                        <p className="text-xs text-gray-500">{customer.phoneNumber}</p>
                        <p className="text-xs text-gray-500">{customer.email}</p>
                        <div className="flex items-center gap-2">
                            <p className={`rounded-full border ${getStatusColor(customer.priority)} items-center flex justify-center text-xs px-2 py-0.5`}>{customer.priority} priority</p>
                            <p className="rounded-full border items-center flex justify-center text-xs px-2 py-0.5">{customer.prevTicket} previous tickets</p>
                        </div>
                    </div>
                </div>

                <div className="text-right">
                    <p className="text-xl text-green-600">00:05:23</p>
                    <p className="text-xs text-gray-500">Call duration</p>
                </div>
            </div>

            <div className="flex items-center justify-center gap-4">
                <button className="flex items-center justify-center rounded-2xl border w-16 h-12 text-gray-600">
                    <Mic className="w-5 h-5" />
                </button>
                <button className="flex items-center justify-center rounded-2xl border w-16 h-12 text-gray-600">
                    <Pause className="w-5 h-5" />
                </button>
                <button className="flex items-center justify-center rounded-2xl border w-16 h-12 text-gray-600">
                    <Volume2 className="w-5 h-5" />
                </button>
                <button className="flex items-center justify-center rounded-2xl border w-16 h-12 text-white bg-red-600">
                    <PhoneOff className="w-5 h-5" />
                </button>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
                <p>Call Reason</p>
                <p className="text-sm text-gray-600">Billing Issue</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 mt-4">
                <p>Call Notes</p>
                <textarea
                    className="w-full h-32 border rounded-lg p-2 text-sm"
                    placeholder="Add notes about the conversation..."
                ></textarea>
            </div>
        </div>
    )
}

export default CallInterface