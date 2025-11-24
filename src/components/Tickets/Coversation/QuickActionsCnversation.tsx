import { CheckCircle, Clock, File, FileArchive, FileBadge, Info, PaperclipIcon, PhoneCall, Plus, User, User2, Users } from 'lucide-react'
import React from 'react'

const QuickActionsCnversation = () => {
    return (
        <div className='border p-4 rounded-lg'>
            <p className='font-medium'>Quick Actions</p>

            <div className="space-y-2 mt-4">
                <button className="flex items-center gap-2 border rounded-lg px-4 py-2 w-full hover:bg-gray-50">
                    <Info className='w-4 h-4' />
                    <p className='text-sm'>Escalate to Manager</p>
                </button>
                <button className="flex items-center gap-2 border rounded-lg p-4 py-2 w-full hover:bg-gray-50">
                    <CheckCircle className='w-4 h-4' />
                    <p className='text-sm'>Mark as Resolved</p>
                </button>
                <button className="flex items-center gap-2 border rounded-lg p-4 py-2 w-full hover:bg-gray-50">
                    <FileBadge className='w-4 h-4' />
                    <p className='text-sm'>Create Knowledge Article</p>
                </button>
                <button className="flex items-center gap-2 border rounded-lg p-4 py-2 w-full hover:bg-gray-50">
                    <Clock className='w-4 h-4' />
                    <p className='text-sm'>Set Follow-up Reminder</p>
                </button>
                <button className="rounded-lg bg-green-100 hover:bg-green-200 flex items-center justify-center gap-2 border w-full p-2">
                    <PhoneCall className='w-4 h-4' />
                    <p className="text-xs">Call Customer</p>
                </button>
            </div>
        </div>
    )
}

export default QuickActionsCnversation