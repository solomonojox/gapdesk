import React from 'react'
import ReadyForCalls from '../components/CallCenter/ReadyForCalls'
import RecentCalls from '../components/CallCenter/RecentCalls'
import IncomingCalls from '../components/CallCenter/IncomingCalls'
import CallQuickActions from '../components/CallCenter/CallQuickActions'

const CallCenter = () => {
    return (
        <div className='p-4 space-y-4 pb-10'>
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-3xl font-light">Call Center</p>
                    <p className="text-xs text-gray-500">Manage incoming calls and customer support.</p>
                </div>
                <button className={`border py-0.5 px-3 text-xs rounded-full flex items-centerjustify-center`}>
                    Available
                </button>
            </div>

            <div className="flex gap-4">
                <div className="w-[70%] space-y-4">
                    <ReadyForCalls />
                    <RecentCalls />
                </div>

                <div className="w-[30%] space-y-4">
                    <IncomingCalls />
                    <CallQuickActions />
                </div>
            </div>
        </div>
    )
}

export default CallCenter