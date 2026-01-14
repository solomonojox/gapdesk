import React from 'react'
import QuickActionsCnversation from './Coversation/QuickActionsCnversation'
import CustomerDetails from './Coversation/CustomerDetails'
import TicketChatInterface from './Coversation/TicketChatInterface'
import TicketActions from './Coversation/TicketActions'
import { ArrowLeft } from 'lucide-react'
import { useAuth } from '../../context/useAuth'
import { User } from '../../types/signalr.types'
import { useLocation, useParams, useSearchParams } from 'react-router-dom'

const Conversation = () => {
    const location = useLocation();
    const { ApplicationUserId } = location.state || '';
    const { user } = useAuth();
    const { ticketId } = useParams();

    return (
        <div >
            <div className="flex items-center mb-6 p-4 gap-10">
                <div className="flex gap-4 items-center text-xs cursor-pointer" onClick={() => window.history.back()}>
                    <ArrowLeft className='w-4 h-4' />
                    <p>Back to Tickets</p>
                </div>

                <div>
                    <div className="flex items-center space-x-2">
                        <p className="font-medium">#12345</p>
                        <p className="flex items-center justify-center py-1 px-3 rounded-full border bg-red-50 text-red-600 text-xs">open</p>
                        <p className="flex items-center justify-center py-1 px-3 rounded-full border bg-yellow-50 text-yellow-600 text-xs">medium</p>
                    </div>
                    <p className="text-gray-500 text-sm">Login issues with mobile app</p>
                </div>
            </div>

            <div className='flex gap-4'>
                <div className="rounded-lg border p-4 w-[70%] ">
                    <TicketChatInterface
                        ticketId={ticketId!}
                        currentUser={{ id: user?.id, name: user?.fullName, role: user?.role } as User}
                        recipientId={ApplicationUserId}
                        recipientName="You that im"
                    />
                </div>
                <div className="w-[30%] space-y-4">
                    <CustomerDetails />
                    <TicketActions />
                    <QuickActionsCnversation />
                </div>
            </div>

        </div>
    )
}

export default Conversation