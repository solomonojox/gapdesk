import { Email } from '@mui/icons-material'
import { Calendar, Mail, Phone, User } from 'lucide-react'
import React from 'react'

const ArticleStat = () => {
    return (
        <div className='rounded border p-4'>
            <p className="font-medium">Article Stats</p>

            <div className='space-y-4 mt-2'>
                <div className="flex items-center justify-between gap-2 text-xs">
                    <p className="text-gray-400">Views</p>
                    <p>1250</p>
                </div>
                <div className="flex items-center justify-between gap-2 text-xs">
                    <p className="text-gray-400">Likes</p>
                    <p>89</p>
                </div>
                <div className="flex items-center justify-between gap-2 text-xs">
                    <p className="text-gray-400">Helpful rating</p>
                    <p className='text-green-600'>94%</p>
                </div>
                <div className="flex items-center justify-between gap-2 text-xs">
                    <p className="text-gray-400">Created</p>
                    <p>2024-01-10</p>
                </div>
                <div className="flex items-center justify-between gap-2 text-xs">
                    <p className="text-gray-400">Last Updated</p>
                    <p>2024-01-15</p>
                </div>
            </div>
        </div>
    )
}

export default ArticleStat