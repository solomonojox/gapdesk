import { Clock, Mail, MoreHorizontal, Phone, Users } from 'lucide-react';
import React from 'react';



const TeamMembersCard = ({ teamMembers }: any) => {


    const getStatusColor = (status: string) => {
        switch (status) {
            case "online":
                return "bg-green-100 text-green-600";
            case "busy":
                return "bg-yellow-100 text-yellow-600";
            case "offline":
                return "bg-gray-100 text-gray-600";
            case "away":
                return "bg-orange-100 text-orange-600";
            default:
                return "bg-gray-400";
        }
    };

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 ">
            {teamMembers.length > 0 ? (teamMembers.map((member, index) => (
                <div key={index} className="p-4 rounded-xl border">
                    <div className="pb-4 border-b space-y-4">
                        <div className="flex justify-between">
                            <div className="flex items-center gap-2">
                                <p className="h-12 w-12 rounded-full bg-purple-50 flex items-center justify-center">
                                    {member.initials}
                                </p>
                                <div>
                                    <p className="text-lg font-light">{member.name}</p>
                                    <p className="text-xs text-gray-500">{member.title}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 ">
                                <p
                                    className={`px-2 py-1 text-xs text-gray-500 rounded-full ${getStatusColor(
                                        member.status
                                    )}`}
                                >
                                    {member.status}
                                </p>
                                <MoreHorizontal className="w-4 h-4" />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <p className="text-gray-600 flex items-center gap-2 text-[11px]">
                                <Mail className="w-3 h-3" /> {member.email}
                            </p>
                            <p className="text-gray-600 flex items-center gap-2 text-[11px]">
                                <Phone className="w-3 h-3" /> {member.phone}
                            </p>
                            <p className="text-gray-600 flex items-center gap-2 text-[11px]">
                                <Users className="w-3 h-3" /> {member.department}
                            </p>
                            <p className="text-gray-600 flex items-center gap-2 text-[11px]">
                                <Clock className="w-3 h-3" /> {member.lastActive}
                            </p>
                        </div>
                    </div>

                    <div className='pt-4'>
                        <div className="flex items-center justify-around">
                            <div className="rounded-full items-center justify-center text-center">
                                <p className="text-xl font-light">{member.resolved}</p>
                                <p className="text-xs text-gray-500">Resolved</p>
                            </div>
                            <div className="rounded-full items-center justify-center text-center">
                                <p className="text-xl font-light">{member.rating}</p>
                                <p className="text-xs text-gray-500">Rating</p>
                            </div>
                            <div className="rounded-full items-center justify-center text-center">
                                <p className="text-xl font-light">{member.responseTime}</p>
                                <p className="text-xs text-gray-500">Response Time</p>
                            </div>
                        </div>

                        <div>
                            <p className="text-xs text-gray-500 mt-4">Primary Skills:</p>
                            <div className="flex flex-wrap gap-2 mt-2">
                                {member.skills.primary.map((skill, index) => (
                                    <p
                                        key={index}
                                        className="px-2 py-1 text-xs text-gray-500 rounded-full border"
                                    >
                                        {skill}
                                    </p>
                                ))}
                            </div>
                            <div className="flex gap-2 mt-4">
                                {member.skills.language.map((skill, index) => (
                                    <p
                                        key={index}
                                        className="px-2 py-1 text-xs text-gray-500 rounded-full border"
                                    >
                                        {skill}
                                    </p>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            ))) : (
                <div className="p-4 rounded-xl border">
                    <div className="flex justify-center items-center">
                        <p className="text-xl font-light">No team members found.</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TeamMembersCard;