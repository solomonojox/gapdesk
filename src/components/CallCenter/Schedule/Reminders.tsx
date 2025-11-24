import { Info } from 'lucide-react'
import React from 'react'

const Reminders = () => {
    return (
        <div className="p-4 rounded-lg border">
            <div className="flex gap-2 items-center text-xl font-light">
                <Info className="w-6 h-6 text-blue-500" />
                <p>Reminders</p>
            </div>

            <div className="mt-4 space-y-2 text-sm text-gray-500">
                <li>Customer will receive confirmation via email and SMS</li>
                <li>Agent will be notified 15 minutes before the call</li>
                <li>Callback will appear in the call queue at scheduled time</li>
                <li>Customer can reschedule using the provided link</li>
            </div>
        </div>
    );
}

export default Reminders