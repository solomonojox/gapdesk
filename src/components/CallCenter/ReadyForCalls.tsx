import { Phone } from 'lucide-react'
import React from 'react'

const ReadyForCalls = () => {
    return (
        <div className="text-gray-500 space-y-4 p-8 rounded-lg text-center border flex flex-col items-center justify-center">
            <Phone className="w-16 h-16" />
            <p className="text-sm font-medium">Ready for calls</p>
            <p className="text-xs">You're available to receive incoming calls. Answer calls from the queue on the right.</p>
        </div>
    );
}

export default ReadyForCalls