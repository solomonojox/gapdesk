import { Phone, PhoneCall } from 'lucide-react'
import React from 'react'
import { useNavigate } from 'react-router-dom';

const IncomingCalls = () => {
    const navigate = useNavigate();

    const incomingCalls = [
        {
            name: "Sarah Johnson",
            email: "sarah@example.com",
            phoneNumber: "+1 (555) 123-4567",
            reason: "Billing Issue",
            waitTime: "2:45",
            priority: "high",
            prevTicket: 3
        },
        {
            name: "Mike Chen",
            email: "mike@example.com",
            phoneNumber: "+1 (555) 234-5678",
            reason: "Technical Support",
            waitTime: "1:23",
            priority: "medium",
            prevTicket: 1
        },
        {
            name: "Emma Wilson",
            email: "emma@example.com",
            phoneNumber: "+1 (555) 345-6789",
            reason: "General Inquiry",
            waitTime: "0:45",
            priority: "low",
            prevTicket: 0
        },
    ];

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
        <div className="border rounded-lg p-4 space-y-4">
            <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <p className="text-lg font-light">Incoming Calls (3)</p>
            </div>

            <div className="space-y-4">
                {incomingCalls.length > 0 ? (
                    incomingCalls.map((call, index) => (
                        <div key={index} className="p-4 rounded-lg border space-y-2">
                            <div className="flex items-start justify-between">
                                <div className="space-y-1">
                                    <p className="font-medium">{call.name}</p>
                                    <p className="text-xs text-gray-500">{call.phoneNumber}</p>
                                    <p className="text-xs text-gray-500">{call.reason}</p>
                                </div>
                                <p className={`text-xs ${getStatusColor(call.priority)} rounded-full  px-2 py-0.5`}>{call.priority}</p>
                            </div>

                            <div className="flex items-center justify-between pt-2">
                                <p className="text-xs text-gray-500">Wait: 2:45</p>
                                <p className="text-xs text-gray-500">3 prev ticket</p>
                            </div>

                            <button className="flex items-center justify-center gap-4 bg-primary hover:bg-primaryHover p-3 w-full rounded-lg text-white" onClick={() => navigate(`call?phoneNumber=${call.phoneNumber}`, { state: call })}>
                                <PhoneCall className="w-4 h-4" />
                                <p className="text-sm">Answer Call</p>
                            </button>
                        </div>
                    ))
                ) : (
                    <div className="flex items-center justify-center h-48 w-48 rounded-full bg-gray-100 text-sm text-gray-500">
                        <p className="font-medium">No data</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default IncomingCalls