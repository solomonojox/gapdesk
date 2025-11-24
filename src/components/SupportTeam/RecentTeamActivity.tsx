import { MessageSquare, TrendingUp, UserPlus } from 'lucide-react';
import React from 'react'

const RecentTeamActivity = () => {
    return (
        <div className="space-y-4 border rounded-lg p-4 bg-white">
            <div>
                <p className="text-xl">Recent Team Activity</p>
                <p className="text-xs text-gray-500">
                    Latest updates and activities from your support team.
                </p>
            </div>

            <div className="flex items-center justify-between border rounded-lg p-4">
                <div className="flex gap-2 items-center">
                    <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                        <UserPlus className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                        <p className="font-medium text-sm">New team members added</p>
                        <p className="text-xs text-gray-500">Alice Davids joined Technical Support</p>
                    </div>
                </div>

                <p className="text-gray-500 text-sm">2 hours ago</p>
            </div>

            <div className="flex items-center justify-between border rounded-lg p-4">
                <div className="flex gap-2 items-center">
                    <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                        <p className="font-medium text-sm">Performance milestone reached</p>
                        <p className="text-xs text-gray-500">Team achieved 95% customer satisfaction</p>
                    </div>
                </div>

                <p className="text-gray-500 text-sm">1 day ago</p>
            </div>

            <div className="flex items-center justify-between border rounded-lg p-4">
                <div className="flex gap-2 items-center">
                    <div className="h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center">
                        <MessageSquare className="w-4 h-4 text-purple-600" />
                    </div>
                    <div>
                        <p className="font-medium text-sm">Weekly team meeting</p>
                        <p className="text-xs text-gray-500">Reviewed Q4 performance and goals</p>
                    </div>
                </div>

                <p className="text-gray-500 text-sm">3 days ago</p>
            </div>
        </div>
    );
}

export default RecentTeamActivity