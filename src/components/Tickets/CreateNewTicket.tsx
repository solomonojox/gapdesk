import { ArrowLeft, Eye, Save } from 'lucide-react'
import React from 'react'
import TicketForm from './CreateTicket/TicketForm'
import { useLocation } from 'react-router-dom';


const CreateNewTicket = () => {
    const { farwardFrom, ticket, mode } = useLocation().state;
    console.log(ticket)

    return (
        <div>
            <div className="flex items-center justify-between mb-4 p-2 gap-10">
                <div className="flex items-center gap-4">
                    <div className="flex gap-4 items-center text-xs cursor-pointer border px-4 py-2 rounded-lg" onClick={() => window.history.back()}>
                        <ArrowLeft className='w-4 h-4' />
                        <p>Back to {farwardFrom}</p>
                    </div>

                    <div>
                        <p className="text-lg">Create New Ticket</p>
                        <p className="text-xs text-gray-400">Submit a new support request for customer assistance.</p>
                    </div>
                </div>
            </div>

            <TicketForm editData={ticket} mode={mode} ticketId={ticket?.TicketId} />
        </div>
    )
}

export default CreateNewTicket