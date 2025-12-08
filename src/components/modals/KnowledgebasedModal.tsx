import { ArrowLeft, Eye, Save, X } from 'lucide-react';
import React, { useState } from 'react';
import { KnowledgeBaseService } from '../../services/knowledgeBase';
import Spinner from '../../ui/Spinner';
import { TicketService } from '../../services/Ticket/TicketService';
import { fetchTicketFailure, fetchTicketStart, fetchTicketSuccess } from '../../Store/Ticket/TicketSlice'
import { useDispatch } from 'react-redux'
import { toast } from 'react-toastify'
import ArticleForm from './KnowledgebaseForm/ArticleForm';

interface KnowledgebasedModalProps {
    ticketId: number | null;
    onClose: () => void;
    refetch: () => void;
}

const KnowledgebasedModal: React.FC<KnowledgebasedModalProps> = ({ ticketId, onClose, refetch }) => {
    const [loading, setLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [mode, setMode] = useState<'create' | 'edit'>('create');
    console.log(ticketId)

    const handleSubmit = async (data: any) => {
        setLoading(true);
        try {
            const res = await KnowledgeBaseService.addKnowledgeBase(data);
            console.log(res)
            if (res.success === true) {
                toast.success(res.message);
                setIsSuccess(true);
                refetch();
            } else {
                toast.error(res.message);
            }
        } catch (err: any) {
            console.log(err);
            toast.error(err.message || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div>
            <div className="flex items-center justify-between mb-4 p-2 gap-10">
                <div className="flex items-center gap-4">
                    <div className="flex gap-4 items-center text-xs cursor-pointer border px-4 py-2 rounded-lg" onClick={onClose}>
                        <ArrowLeft className='w-4 h-4' />
                        <p>Back to Tickets</p>
                    </div>

                    <div>
                        <p className="text-lg">Create New Article</p>
                        <p className="text-xs text-gray-400">Write a helpful article for your knowledge base.</p>
                    </div>
                </div>

                {/* <div className='flex gap-2 items-center'>
                    <button className="flex items-center space-x-2 py-2 px-4 rounded-lg border hover:bg-gray-100">
                        <Eye className="w-4 h-4" />
                        <p className="text-xs">Preview</p>
                    </button>
                    <button className="flex items-center space-x-2 py-2 px-4 rounded-lg border bg-primary text-white hover:bg-primaryHover">
                        <Save className="w-4 h-4" />
                        <p className="text-xs">Save Article</p>
                    </button>
                </div> */}
            </div>

            <ArticleForm
                onSubmit={handleSubmit}
                mode={mode}
                isSuccess={isSuccess}
                setIsSuccess={setIsSuccess}
                ticketId={ticketId}
                onClose={onClose}
            />

            {loading && <Spinner />}
        </div>
    )
}

export default KnowledgebasedModal