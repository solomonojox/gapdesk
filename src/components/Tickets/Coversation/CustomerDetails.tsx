import { Email } from '@mui/icons-material'
import { Calendar, Mail, Phone, User } from 'lucide-react'
import React from 'react'

const CustomerDetails = () => {
    return (
        <div className='rounded border p-4'>
            <div className="flex items-center gap-2 mb-4">
                <User className='w-5  h-5' />
                <p className="font-medium">Customer Details</p>
            </div>
            <div className="flex items-center gap-2">
                <div className="h-14 w-14 rounded-full bg-gray-300 flex items-center justify-center text-lg font-semibold">
                    SJ
                </div>
                <div>
                    <p className="font-medium text-sm">Sarah Johnson</p>
                    <p className="text-xs text-gray-500">Tech Solutions Inc.</p>
                    <p className="text-[10px] rounded-full p-0.5 border flex justify-center items-center w-20">Enterprise</p>
                </div>

            </div>
            <div className='border-t pt-4 space-y-2 mt-4'>
                <div className="flex items-center gap-2 text-xs">
                    <Mail className='w-4 h-4'/>
                    <p>sarah.johnson@email.com</p>
                </div>
                <div className="flex items-center gap-2 text-xs">
                    <Phone className='w-4 h-4'/>
                    <p>+1 (555) 123-4567</p>
                </div>
                <div className="flex items-center gap-2 text-xs">
                    <Calendar className='w-4 h-4'/>
                    <p>Created 1/15/2024</p>
                </div>
            </div>
        </div>
    )
}

export default CustomerDetails