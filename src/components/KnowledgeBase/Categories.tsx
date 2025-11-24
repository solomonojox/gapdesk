import { Filter } from 'lucide-react'
import React from 'react'

const Categories = () => {
    return (
        <div className='rounded-lg border p-4 space-y-4'>
            <div className="flex items-center gap-2 font-medium">
                <Filter className='w-4 h-4' />
                <p>Categories</p>
            </div>

            <div className="space-y-2">
                <div className="flex items-center justify-between p-2 text-xs rounded-lg bg-primary text-white cursor-pointer">
                    <p>All Articles</p>
                    <p className="font-medium p-1 bg-gray-100 text-gray-500 rounded-full">24</p>
                </div>
                <div className="flex items-center justify-between p-2 text-xs rounded-lg cursor-pointer hover:bg-blue-50 ">
                    <p>Getting Started</p>
                    <p className="font-medium p-1 bg-gray-100 text-gray-500 rounded-full">8</p>
                </div>
                <div className="flex items-center justify-between p-2 text-xs rounded-lg cursor-pointer hover:bg-blue-50 ">
                    <p>Account Management</p>
                    <p className="font-medium p-1 bg-gray-100 text-gray-500 rounded-full">6</p>
                </div>
                <div className="flex items-center justify-between p-2 text-xs rounded-lg cursor-pointer hover:bg-blue-50 ">
                    <p>Billing & Payments</p>
                    <p className="font-medium p-1 bg-gray-100 text-gray-500 rounded-full">4</p>
                </div>
                <div className="flex items-center justify-between p-2 text-xs rounded-lg cursor-pointer hover:bg-blue-50 ">
                    <p>Technical Issues</p>
                    <p className="font-medium p-1 bg-gray-100 text-gray-500 rounded-full">6</p>
                </div>
            </div>
        </div>
    )
}

export default Categories