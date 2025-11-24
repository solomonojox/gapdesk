import { User } from 'lucide-react'
import React from 'react'

const CallbackSummary = () => {
    return (
        <div className="p-4 border rounded-lg">
            <p className="text-xl font-light">Callback Summary</p>
            <p className="text-sm text-gray-500">This is a summary of the callback details.</p>
            <div className="flex gap-2 items-center mt-4">
                <div className="flex items-center justify-center rounded-full w-12 h-12 bg-gray-100">
                    <User className="w-6 h-6" />
                </div>
                <div>
                    <p className="">John Doe</p>
                    <p className="text-xs text-gray-500">Phone: 123-456-7890</p>
                </div>
            </div>
        </div>
    );
}

export default CallbackSummary