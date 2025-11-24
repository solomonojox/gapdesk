import { Plus, User, User2, Users } from 'lucide-react'
import React from 'react'
import { useNavigate } from 'react-router-dom';

const QuickActions = () => {
    const navigate = useNavigate();

    return (
        <div className='border p-4 rounded-lg'>
            <p className='font-medium'>Quick Actions</p>
            <p className="text-xs">Common tasks to help you work efficiently</p>

            <div className="space-y-2 mt-4">
                <button className="flex items-center gap-4 border rounded-lg px-4 py-2 w-full" onClick={() => navigate('/tickets/create-ticket', { state: { farwardFrom: 'Dashboard' } })}>
                    <Plus className='w-4 h-4' />
                    <p className='text-sm'>Create New Ticket</p>
                </button>
                <button className="flex items-center gap-4 border rounded-lg p-4 py-2 w-full">
                    <Plus className='w-4 h-4' />
                    <p className='text-sm'>Add knowledge Article</p>
                </button>
                <button className="flex items-center gap-4 border rounded-lg p-4 py-2 w-full">
                    <Users className='w-4 h-4' />
                    <p className='text-sm'>Manage Users</p>
                </button>
            </div>
        </div>
    )
}

export default QuickActions