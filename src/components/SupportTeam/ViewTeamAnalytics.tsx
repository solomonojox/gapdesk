import { ArrowLeft } from 'lucide-react'
import React from 'react'
import TeamAnalyticsStatCards from './TeamAnalytics/TeamAnalyticsStatCards'
import TopPerformers from './TeamAnalytics/TopPerformers'
import DepartmentWorkload from './TeamAnalytics/DepartmentWorkload'

const ViewTeamAnalytics = () => {
    return (
        <div className='space-y-4 p-4'>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="flex gap-4 items-center text-xs cursor-pointer" onClick={() => window.history.back()}>
                        <ArrowLeft className='w-4 h-4' />
                        <p>Back to Support Team</p>
                    </div>

                    <div>
                        <p className="text-lg">Team Analytics</p>
                        <p className="text-xs text-gray-400">Performance metrics and insights for your support team.</p>
                    </div>
                </div>
            </div>

            <TeamAnalyticsStatCards />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <TopPerformers />
                <DepartmentWorkload />
            </div>
        </div>
    )
}

export default ViewTeamAnalytics