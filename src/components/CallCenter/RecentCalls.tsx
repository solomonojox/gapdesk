import React from 'react'

const RecentCalls = () => {
    const recentCalls = [
        {
            initials: "DB",
            name: "David Brown",
            phone: "+1 (555) 456-7890",
            status: "completed",
            duration: "12:34",
            time: "10:30 AM"
        },
        {
            initials: "LG",
            name: "Lisa Garcia",
            phone: "+1 (555) 567-8901",
            status: "completed",
            duration: "8:21",
            time: "9:45 AM"
        },
        {
            initials: "TW",
            name: "Tom Wilson",
            phone: "+1 (555) 678-9012",
            status: "missed",
            duration: "5:12",
            time: "9:15 AM"
        }
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case "completed":
                return "bg-green-50 text-green-600";
            case "missed":
                return "bg-red-100 text-red-600";
            default:
                return "bg-gray-400";
        }
    }

    return (
        <div className="space-y-4 rounded-lg p-4 border">
            <div>
                <p className="text-lg font-light">Recent Calls</p>
                <p className="text-xs text-gray-500">Your call history for today</p>
            </div>

            <div className="space-y-4">
                {recentCalls.length > 0 ? (recentCalls.map((call, index) => (
                    <div key={index} className="flex items-center justify-between border rounded-lg p-4">
                        <div className="flex items-center gap-2">
                            <p className="h-10 w-10 flex items-center justify-center bg-gray-100 font-medium rounded-full">{call.initials}</p>
                            <div>
                                <p className="font-medium text-sm">{call.name}</p>
                                <p className="text-xs text-gray-500">{call.phone}</p>
                            </div>
                        </div>

                        <div className='flex flex-col items-end'>
                            <div className="flex gap-2">
                                <p className={`flex items-center justify-center px-2 py-0 5 border text-xs ${getStatusColor(call.status)} rounded-full`}>{call.status}</p>
                                <p className="text-sm">{call.duration}</p>
                            </div>
                            <p className="text-gray-400 text-xs">{call.time}</p>
                        </div>
                    </div>
                ))) : (
                    <div className="flex items-center justify-center h-48 w-48 rounded-full bg-gray-100 text-sm text-gray-500">
                        <p className="font-medium">No data</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default RecentCalls