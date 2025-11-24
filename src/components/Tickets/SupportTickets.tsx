import React, { useState, useRef, useEffect } from 'react';
import { Calendar, CheckCircle, Clock, Delete, Edit, Eye, Flag, Info, MessageCircle, MoreVertical, User, UserCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { TicketService } from '../../services/Ticket/TicketService';
import Spinner from '../../ui/Spinner';
import { toast } from 'react-toastify';

type Props = {
    tickets: any[];
    onTicketClick: (ticket: any) => void;
    onTicketReply: (ticket: any) => void;
    onTicketReplyClick: (ticket: any) => void;
    onTicketStatusChange: (ticket: any) => void;
    onTicketStatusClick: (ticket: any) => void;
    refetch?: () => void;
};

const SupportTickets = ({
    tickets = [],
    onTicketClick,
    onTicketReply,
    onTicketReplyClick,
    onTicketStatusChange,
    onTicketStatusClick,
    refetch
}: Props) => {
    const navigate = useNavigate();
    const [openMenuId, setOpenMenuId] = useState<number | null>(null);
    const [loading, setLoading] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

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
            setOpenMenuId(null); // Close menu after delete
        } catch (error) {
            console.error("Delete failed:", error);
            toast.error("Failed to delete ticket");
        } finally {
            setLoading(false);
        }
    };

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
                                            : ticket.Status === "Pending"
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
                                            <button className="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 flex items-center gap-3">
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
                                                onClick={() => deleteTicket(ticket.TicketId)}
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
                            <h3
                                className="mt-3 text-lg font-semibold text-gray-900 cursor-pointer hover:text-primary transition-colors"
                                onClick={() => navigate(`/tickets/${ticket.TicketId}`)}
                            >
                                {ticket.Subject}
                            </h3>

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
                                <button className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-gray-700 border rounded-lg hover:bg-gray-50 transition">
                                    <UserCheck className="w-4 h-4" />
                                    Assign
                                </button>
                                <button className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-gray-700 border rounded-lg hover:bg-gray-50 transition">
                                    <Flag className="w-4 h-4" />
                                    Escalate
                                </button>
                                <button className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-green-700 border border-green-600 bg-green-50 rounded-lg hover:bg-green-100 transition">
                                    <CheckCircle className="w-4 h-4" />
                                    Resolve
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-12 text-gray-500">
                        <p className="text-sm">No tickets found</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SupportTickets;