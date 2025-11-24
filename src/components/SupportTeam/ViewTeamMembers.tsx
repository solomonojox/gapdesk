import React, { useMemo, useState } from 'react'
import TeamMembersCard from './TeamMembersCard'
import { TeamMemberTypes } from '../../types/teamMembersTypes';
import { ArrowLeft, Search, UserPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ViewTeamMembers = () => {
    const navigate = useNavigate();
    const teamMembers: TeamMemberTypes[] = [
        {
            initials: "AD",
            name: "Alice Davis",
            title: "Senior Support Agent",
            status: "online",
            email: "alice.davis@company.com",
            phone: "+1 (555) 123-4567",
            department: "Technical Support",
            lastActive: "Just now",
            resolved: 847,
            skills: {
                primary: ["Technical", "Billing", "API"],
                language: ["English", "Spanish"],
            },
            rating: 4.9,
            responseTime: "1.2h",
        },
        {
            initials: "JD",
            name: "John Doe",
            title: "Technical Specialist",
            status: "busy",
            email: "john.doe@company.com",
            phone: "+1 (555) 234-5678",
            department: "Technical Support",
            lastActive: "5 min ago",
            resolved: 623,
            skills: {
                primary: ["API", "Integration", "Troubleshooting"],
                language: ["English", "French"],
            },
            rating: 4.8,
            responseTime: "1.5h",
        },
        {
            initials: "JS",
            name: "Jane Smith",
            title: "Customer Success Manager",
            status: "away",
            email: "jane.smith@company.com",
            phone: "+1 (555) 345-6789",
            department: "Customer Success",
            lastActive: "1 hour ago",
            resolved: 542,
            skills: {
                primary: ["Onboarding", "Account Management", "Training"],
                language: ["English", "German"],
            },
            rating: 4.7,
            responseTime: "2.1h",
        },
        {
            initials: "BJ",
            name: "Bob Johnson",
            title: "Support Agent",
            status: "offline",
            email: "bobj.johnson@company.com",
            phone: "+1 (555) 456-7890",
            department: "General Support",
            lastActive: "2 hours ago",
            resolved: 298,
            skills: {
                primary: ["General Support", "Billing", "Account Issues"],
                language: ["English"],
            },
            rating: 4.6,
            responseTime: "2.3h",
        },
    ];
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [departmentFilter, setDepartmentFilter] = useState('all');

    // Filter tickets based on search and filters
    const filteredTeamMembers = useMemo(() => {
        return teamMembers.filter(teamMember => {
            // Search filter
            const matchesSearch =
                teamMember.name.toString().includes(searchTerm.toLowerCase()) ||
                teamMember.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                teamMember.department.toLowerCase().includes(searchTerm.toLowerCase());

            // Status filter
            const matchesStatus =
                statusFilter === 'all' ||
                teamMember.status === statusFilter;

            // Priority filter
            const matchesDepartment =
                departmentFilter === 'all' ||
                teamMember.department === departmentFilter;

            return matchesSearch && matchesStatus && matchesDepartment;
        });
    }, [searchTerm, statusFilter, departmentFilter, teamMembers]);

    return (
        <div className='p-4 space-y-4'>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="flex gap-4 items-center text-xs cursor-pointer" onClick={() => window.history.back()}>
                        <ArrowLeft className='w-4 h-4' />
                        <p>Back to Support Team</p>
                    </div>

                    <div>
                        <p className="text-lg">Team Members</p>
                        <p className="text-xs text-gray-400">Manage your support team members.</p>
                    </div>
                </div>

                <button className="flex gap-2 items-center justify-center text-xs bg-primary text-white hover:bg-primaryHover py-2 px-4 rounded-lg" onClick={() => navigate("add-team-member")}>
                    <UserPlus className="w-3 h-3" />
                    Add Team Member
                </button>
            </div>

            <div className="rounded-lg p-4 border flex items-center justify-between gap-2 flex-1 text-sm">
                <div className="flex gap-2 items-center border rounded-lg p-1.5 w-[60%] ">
                    <Search className="w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search tickets by Id, subject, or customer..."
                        className="outline-none w-full"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value.toLowerCase())}
                    />
                </div>

                <select
                    name="status"
                    id="status"
                    className="border rounded-lg p-2 w-[20%] focus:border-primary outline-none"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="all">All Status</option>
                    <option value="online">Online</option>
                    <option value="offline">Offline</option>
                    <option value="busy">Busy</option>
                    <option value="away">Away</option>
                </select>

                <select
                    name="priority"
                    id="priority"
                    className="border rounded-lg p-2 w-[20%] focus:border-primary outline-none"
                    value={departmentFilter}
                    onChange={(e) => setDepartmentFilter(e.target.value)}
                >
                    <option value="all">All Departments</option>
                    <option value="Technical Support">Technical Support</option>
                    <option value="General Support">General Support</option>
                    <option value="Customer Success">Customer Success</option>
                </select>
            </div>

            <TeamMembersCard
                teamMembers={filteredTeamMembers}
            />
        </div>
    )
}

export default ViewTeamMembers