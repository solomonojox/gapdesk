import { Settings, Tag } from 'lucide-react'
import React from 'react'

const TicketActions = () => {
    return (
        <div className='p-4 rounded-lg border'>
            <div className="flex items-center gap-2">
                <Settings className='w-6 h-6' />
                <p className="font-medium">Ticket Actions</p>
            </div>
            <div className='space-y-4 mt-4'>
                <div>
                    <label htmlFor="status" className="text-xs">Status</label>
                    <select name="status" id="status" className="p-2 w-full border outline-none focus:border-primary rounded-lg">
                        <option value="open">Open</option>
                        <option value="pending">Pending</option>
                        <option value="in-progress">In Progress</option>
                        <option value="resolved">Resolved</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="priority" className="text-xs">Priority</label>
                    <select name="priority" id="priority" className="p-2 w-full border outline-none focus:border-primary rounded-lg">
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="assignee" className="text-xs">Assignee</label>
                    <select name="assignee" id="assignee" className="p-2 w-full border outline-none focus:border-primary rounded-lg">
                        <option value="high">John Doe - Senior Agent</option>
                    </select>
                </div>
                <div className="space-y-2">
                    <label htmlFor="assignee" className="text-xs">Assignee</label>
                    <div className="flex gap-1 items-center">
                        <p className="flex items-center justify-center border text-xs gap-1 py-1 px-3 rounded-full">
                            <Tag className='w-2 h-2' />
                            mobile
                        </p>
                        <p className="flex items-center justify-center border text-xs gap-1 py-1 px-3 rounded-full">
                            <Tag className='w-2 h-2' />
                            login
                        </p>
                        <p className="flex items-center justify-center border text-xs gap-1 py-1 px-3 rounded-full">
                            <Tag className='w-2 h-2' />
                            bug
                        </p>
                    </div>
                    <input type="text" className='p-2 w-full border rounded-lg outline-none focus:border-primary' placeholder='Add new tag...' />
                </div>
            </div>
        </div>
    )
}

export default TicketActions