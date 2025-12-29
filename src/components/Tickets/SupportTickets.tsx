import React, { useState, useRef, useEffect } from 'react';
import Select from 'react-select';
import { Calendar, CheckCircle, Clock, Delete, Edit, Eye, Flag, Info, MessageCircle, MoreVertical, User, UserCheck, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { TicketService } from '../../services/Ticket/TicketService';
import Spinner from '../../ui/Spinner';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAdminUserFailure, fetchAdminUserStart, fetchAdminUserSuccess } from '../../Store/Administration/AdminUserSlice';
import { AdminUserService } from '../../services/Administration/AdminUserService';
import KnowledgebasedModal from '../modals/KnowledgebasedModal';
import { useAuth } from '../../context/useAuth';
import { fetchTicketStart } from '../../Store/Ticket/TicketSlice';
import { AppDispatch, RootState } from '../../Store/store';

type Props = {
    tickets: any[];
    onTicketClick: (ticket: any) => void;
    onTicketReply: (ticket: any) => void;
    onTicketReplyClick: (ticket: any) => void;
    onTicketStatusChange: (ticket: any) => void;
    onTicketStatusClick: (ticket: any) => void;
    refetch?: () => void;
};

type ModalType = 'assign' | 'reassign' | 'confirm';

const SupportTickets = ({
    tickets = [],
    onTicketClick,
    onTicketReply,
    onTicketReplyClick,
    onTicketStatusChange,
    onTicketStatusClick,
    refetch
}: Props) => {
    const { user } = useAuth()
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const [openMenuId, setOpenMenuId] = useState<number | null>(null);
    const [loading, setLoading] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [modalType, setModalType] = useState<ModalType>('assign');
    const [selectedTicket, setSelectedTicket] = useState<any>(null);
    const [confirmAction, setConfirmAction] = useState<(() => void) | null>(null);
    const [confirmMessage, setConfirmMessage] = useState('');
    const [selectedTicketId, setSelectedTicketId] = useState<number | null>(null);
    const [openKnowledgeModal, setOpenKnowledgeModal] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const {
        recordData: adminUsers = [],
        loading: isLoadingAssignee,
        error: assigneeError,
    } = useSelector((state: RootState) => state.getAdminUser);
    const [hasFetched, setHasFetched] = useState(false);

    const [formData, setFormData] = useState({
        assigneeUserId: ''
    });

    useEffect(() => {
        const noAdminUsers = adminUsers.length === 0;
        if (noAdminUsers && !hasFetched) {
            fetchAllData();
            setHasFetched(true);
        }
    }, [adminUsers.length, hasFetched]);

    const fetchAllData = async () => {
        setLoading(true);
        dispatch(fetchAdminUserStart());
        
        try {
            const adminUsers = await AdminUserService.getAll();
            dispatch(fetchAdminUserSuccess(adminUsers));
        } catch (error: any) {
            console.log('Error fetching course content:', error);
            dispatch(fetchAdminUserFailure(error.message));
        } finally {
            setLoading(false);
        }
    }

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setOpenMenuId(null);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const toggleMenu = (ticketId: number) => {
        setOpenMenuId(prevId => (prevId === ticketId ? null : ticketId));
    };

    const getTags = (ticket: any) => {
        if (typeof ticket.Tag === "string" && ticket.Tag.trim() !== "") {
            return ticket.Tag.split(",").map((tag: string) => tag.trim());
        }
        return [];
    };

    const deleteTicket = async (ticketId: number) => {
        setLoading(true);
        try {
            await TicketService.delete(ticketId);
            toast.success("Ticket deleted successfully");
            refetch?.();
            setOpenMenuId(null);
        } catch (error) {
            console.error("Delete failed:", error);
            toast.error("Failed to delete ticket");
        } finally {
            setLoading(false);
        }
    };

    const handleAction = async (data: { ticketId?: number, assigneeId?: string, issueTypeId?: number, escalatedTo?: string }, action: string) => {
        setLoading(true);
        try {
            await TicketService.takeAction(data, action);
            toast.success(`${action} taken successfully`);
            refetch?.();
            setOpenMenuId(null);
        } catch (error) {
            console.error("Action failed:", error);
            toast.error("Failed to take action");
        } finally {
            setLoading(false);
        }
    };

    const openAssignModal = (ticket: any, type: 'assign' | 'reassign') => {
        setSelectedTicket(ticket);
        setModalType(type);
        setModalOpen(true);
        setFormData({ assigneeUserId: '' });
        setOpenMenuId(null);
    };

    const openConfirmModal = (message: string, onConfirm: () => void) => {
        setConfirmMessage(message);
        setConfirmAction(() => onConfirm);
        setModalType('confirm');
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        setSelectedTicket(null);
        setFormData({ assigneeUserId: '' });
        setConfirmAction(null);
        setConfirmMessage('');
    };

    const handleAssign = async () => {
        if (!selectedTicket || !formData.assigneeUserId) {
            toast.error('Please select an assignee');
            return;
        }

        setLoading(true);
        try {
            const action = modalType === 'assign' ? 'Assign' : 'ReAssign';
            await TicketService.takeAction({
                ticketId: selectedTicket.TicketId,
                assigneeId: formData.assigneeUserId,
                issueTypeId: selectedTicket.IssueType.IssueTypeId
            }, action);

            toast.success(`Ticket ${modalType === 'assign' ? 'assigned' : 'reassigned'} successfully`);
            refetch?.();
            closeModal();
        } catch (error) {
            console.error(`${modalType} failed:`, error);
            toast.error(`Failed to ${modalType} ticket`);
        } finally {
            setLoading(false);
        }
    };

    const handleTakeTicket = (ticket: any) => {
        openConfirmModal(
            'Are you sure you want to take this ticket?',
            () => handleAction({
                ticketId: ticket.TicketId,
                assigneeId: 'me',
                issueTypeId: ticket.IssueType.IssueTypeId
            }, 'Take')
        );
    };

    const handleEscalateTicket = (ticket: any) => {
        openConfirmModal(
            'Are you sure you want to escalate this ticket?',
            () => handleAction({
                ticketId: ticket.TicketId,
                issueTypeId: ticket.IssueType.IssueTypeId,
            }, 'Escalate')
        );
    };

    const handleDeleteTicket = (ticketId: number) => {
        openConfirmModal(
            'Are you sure you want to delete this ticket? This action cannot be undone.',
            () => deleteTicket(ticketId)
        );
    };

    const assigneeOptions = adminUsers.map((user: any) => ({
        value: user.applicationUserId,
        label: user.fullName,
    }));

    const getSelectedOption = (options: any[], value: any) => {
        return options.find((option) => option.value === value) || null;
    };

    const handleInputChange = (field: keyof any, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const renderModal = () => {
        if (!modalOpen) return null;

        if (modalType === 'confirm') {
            return (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-md w-full p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900">Confirm Action</h3>
                            <button
                                onClick={closeModal}
                                className="text-gray-400 hover:text-gray-600 transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <p className="text-gray-600 mb-6">{confirmMessage}</p>

                        <div className="flex gap-3 justify-end">
                            <button
                                onClick={closeModal}
                                className="px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => {
                                    if (confirmAction) {
                                        confirmAction();
                                        closeModal();
                                    }
                                }}
                                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
                            >
                                Yes, Continue
                            </button>
                        </div>
                    </div>
                </div>
            );
        }

        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-lg max-w-md w-full p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-gray-900">
                            {modalType === 'assign' ? 'Assign Ticket' : 'Reassign Ticket'}
                        </h3>
                        <button
                            onClick={closeModal}
                            className="text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="mb-6">
                        <p className="text-sm text-gray-600 mb-4">
                            {modalType === 'assign'
                                ? 'Select a team member to assign this ticket to:'
                                : 'Select a new assignee for this ticket:'}
                        </p>

                        <label htmlFor="assigneeUserId" className="block text-sm font-medium text-gray-700 mb-2">
                            Assign To
                        </label>
                        <Select
                            id="assigneeUserId"
                            options={assigneeOptions}
                            isLoading={isLoadingAssignee}
                            value={getSelectedOption(assigneeOptions, formData.assigneeUserId)}
                            onChange={(selectedOption) => {
                                handleInputChange("assigneeUserId", selectedOption?.value || "");
                            }}
                            className="react-select-container"
                            classNamePrefix="react-select"
                            placeholder="Select assignee"
                            isClearable
                        />
                    </div>

                    <div className="flex gap-3 justify-end">
                        <button
                            onClick={closeModal}
                            className="px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleAssign}
                            disabled={!formData.assigneeUserId || loading}
                            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
                        >
                            {loading && <Spinner />}
                            {modalType === 'assign' ? 'Assign' : 'Reassign'}
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    const handleOpenKnowledgeModal = (ticketId: number) => {
        setSelectedTicketId(ticketId);
        setOpenKnowledgeModal(true);
    }

    return (
        <div className="rounded-lg shadow-sm border bg-white">
            {loading && <Spinner />}

            <div className="space-y-4 p-4">
                {tickets.length > 0 ? (
                    tickets.map((ticket) => (
                        <div
                            key={ticket.TicketId}
                            className="relative rounded-lg border bg-white p-4 hover:shadow-md transition-shadow"
                        >
                            {/* Ticket Header */}
                            <div className="flex justify-between items-start">
                                <div className="flex items-center gap-3">
                                    <p className="font-medium text-gray-700">#{ticket.TicketNumber}</p>

                                    {/* Status Badge */}
                                    <div
                                        className={`px-2 py-0.5 rounded-full text-xs font-medium flex items-center gap-1 ${ticket.Status === "Open"
                                            ? "bg-red-100 text-red-700 border border-red-200"
                                            : ticket.Status === "Completed"
                                                ? "bg-yellow-100 text-yellow-700 border border-yellow-200"
                                                : ticket.Status === "Resolved"
                                                    ? "bg-green-100 text-green-700 border border-green-200"
                                                    : ticket.Status === "In-progress"
                                                        ? "bg-blue-100 text-blue-700 border border-blue-200"
                                                        : "bg-gray-100 text-gray-700"
                                            }`}
                                    >
                                        {ticket.Status === "Open" && <Info className="w-3 h-3" />}
                                        {ticket.Status === "Pending" && <Clock className="w-3 h-3" />}
                                        {(ticket.Status === "Resolved" || ticket.Status === "In-progress") && <CheckCircle className="w-3 h-3" />}
                                        {ticket.Status}
                                    </div>

                                    {/* Priority Badge */}
                                    <div
                                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${ticket.IssueType.PriorityCode === "High"
                                            ? "bg-red-100 text-red-700 border border-red-200"
                                            : ticket.IssueType.PriorityCode === "Medium"
                                                ? "bg-yellow-100 text-yellow-700 border border-yellow-200"
                                                : ticket.IssueType.PriorityCode === "Low"
                                                    ? "bg-green-100 text-green-700 border border-green-200"
                                                    : "bg-purple-100 text-purple-700 border border-purple-200"
                                            }`}
                                    >
                                        {ticket.IssueType.PriorityCode} Priority
                                    </div>
                                </div>

                                {/* More Options */}
                                <div ref={menuRef}>
                                    <MoreVertical
                                        className="w-5 h-5 text-gray-500 hover:text-gray-700 cursor-pointer transition-colors"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            toggleMenu(ticket.TicketId);
                                        }}
                                    />

                                    {/* Dropdown Menu */}
                                    {openMenuId === ticket.TicketId && (
                                        <div className="absolute top-8 right-4 z-20 w-56 rounded-lg border bg-white shadow-lg py-2">
                                            <button
                                                onClick={() => navigate(`/tickets/${ticket?.TicketId}`)}
                                                className="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 flex items-center gap-3"
                                            >
                                                <Eye className="w-4 h-4" />
                                                View Details
                                            </button>
                                            <button
                                                onClick={() => navigate(`/tickets/create-ticket`, {
                                                    state: { ticket, farwardFrom: 'Tickets', mode: 'edit' }
                                                })}
                                                className="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 flex items-center gap-3"
                                            >
                                                <Edit className="w-4 h-4" />
                                                Edit Ticket
                                            </button>
                                            <button
                                                onClick={() => handleTakeTicket(ticket)}
                                                className="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 flex items-center gap-3"
                                            >
                                                <UserCheck className="w-4 h-4" />
                                                Assign to Me
                                            </button>
                                            <button className="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 flex items-center gap-3">
                                                <Flag className="w-4 h-4" />
                                                Set High Priority
                                            </button>
                                            <button className="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 flex items-center gap-3">
                                                <CheckCircle className="w-4 h-4" />
                                                Mark as Resolved
                                            </button>
                                            <hr className="my-1 border-gray-200" />
                                            <button
                                                onClick={() => handleDeleteTicket(ticket.TicketId)}
                                                className="w-full px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-3"
                                            >
                                                <Delete className="w-4 h-4" />
                                                Delete Ticket
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Subject */}
                            <span
                                className="mt-4 text-lg font-semibold text-gray-900 cursor-pointer hover:text-primary transition-colors"
                                onClick={() => navigate(`/tickets/${ticket.TicketId}`, { state: { ApplicationUserId: ticket.ApplicationUserId } })}
                            >
                                {ticket.Subject}
                            </span>

                            {/* Meta Info */}
                            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-gray-500">
                                <span className="flex items-center gap-1">
                                    <User className="w-3.5 h-3.5" />
                                    {ticket.CustomerName}
                                </span>
                                <span className="flex items-center gap-1">
                                    <Calendar className="w-3.5 h-3.5" />
                                    {ticket?.CreatedDate?.slice(0, 10)}
                                </span>
                                <span className="flex items-center gap-1">
                                    <Clock className="w-3.5 h-3.5" />
                                    {ticket?.LastModifiedDate?.slice(0, 10) || ticket?.CreatedDate?.slice(0, 10)}
                                </span>
                            </div>

                            {/* Tags & Assignee */}
                            <div className="mt-4 flex items-center justify-between">
                                <div className="flex flex-wrap gap-2">
                                    {getTags(ticket).map((tag: string, idx: number) => (
                                        <span
                                            key={idx}
                                            className="px-3 py-1 rounded-full border text-xs text-gray-600 bg-gray-50"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                {ticket.AssigneeName &&
                                    <p className="text-xs text-gray-600">
                                        Assigned to <span className="font-medium">{ticket.AssigneeName}</span>
                                    </p>}
                            </div>

                            {/* Action Buttons */}
                            <div className="mt-5 flex flex-wrap gap-3">
                                <button
                                    onClick={() => onTicketReplyClick(ticket)}
                                    className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-gray-700 border rounded-lg hover:bg-gray-50 transition"
                                >
                                    <MessageCircle className="w-4 h-4" />
                                    Reply
                                </button>
                                {user?.role === "GapDeskAdmin" && ticket?.AssigneeUserId === "" && (
                                    <button
                                        className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-gray-700 border rounded-lg hover:bg-gray-50 transition"
                                        onClick={() => handleTakeTicket(ticket)}
                                    >
                                        <UserCheck className="w-4 h-4" />
                                        Take
                                    </button>
                                )}
                                {user?.role === "GapDeskAdmin" && ticket?.AssigneeUserId === "" && (
                                    <button
                                        className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-gray-700 border rounded-lg hover:bg-gray-50 transition"
                                        onClick={() => openAssignModal(ticket, 'assign')}
                                    >
                                        <UserCheck className="w-4 h-4" />
                                        Assign
                                    </button>
                                )}
                                {user?.role === "GapDeskAdmin" && ticket?.AssigneeUserId && (
                                    <button
                                        className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-gray-700 border rounded-lg hover:bg-gray-50 transition"
                                        onClick={() => openAssignModal(ticket, 'reassign')}
                                    >
                                        <UserCheck className="w-4 h-4" />
                                        Re-Assign
                                    </button>
                                )}

                                {(ticket?.IsEscalated === false && ticket?.AssigneeUserId) && (
                                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-gray-700 border rounded-lg hover:bg-gray-50 transition"
                                        onClick={() => handleEscalateTicket(ticket)}
                                    >
                                        <Flag className="w-4 h-4" />
                                        Escalate
                                    </button>
                                )}

                                {user?.role === "GapDeskAdmin" && ticket?.Status === "Open" && (
                                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-green-700 border border-green-600 bg-green-50 rounded-lg hover:bg-green-100 transition" onClick={() => handleOpenKnowledgeModal(ticket.TicketId)} >
                                        <CheckCircle className="w-4 h-4" />
                                        Complete
                                    </button>
                                )}

                                {user?.role === "GapDeskAdmin" && ticket?.Status === "Completed" && (
                                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-green-700 border border-green-600 bg-green-50 rounded-lg hover:bg-green-100 transition">
                                        <CheckCircle className="w-4 h-4" />
                                        Resolve
                                    </button>
                                )}

                                {/* {ticket?.Status === "Resolved" && (
                                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-red-700 border border-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition">
                                        <X className="w-4 h-4" />
                                        Close
                                    </button>
                                )} */}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-12 text-gray-500">
                        <p className="text-sm">No tickets found</p>
                    </div>
                )}
            </div>

            {/* Render Modals */}
            {renderModal()}

            {openKnowledgeModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-6xl w-full py-6 px-10">
                        <KnowledgebasedModal
                            ticketId={selectedTicketId}
                            onClose={() => { setOpenKnowledgeModal(false); setSelectedTicketId(null); }}
                            refetch={fetchAllData}
                        />
                    </div>
                </div>
            )}

            {/* {loading && <Spinner />} */}
        </div>
    );
};

export default SupportTickets;