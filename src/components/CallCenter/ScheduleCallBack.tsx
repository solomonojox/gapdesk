import React from 'react'
import CallbackSummary from './Schedule/CallbackSummary'
import Reminders from './Schedule/Reminders'
import CallScheduleForm from './Schedule/CallScheduleForm'
import { ArrowLeft } from 'lucide-react'

const ScheduleCallBack = () => {
    return (
        <div className='p-4'>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div
                        className="flex gap-4 items-center text-xs cursor-pointer"
                        onClick={() => window.history.back()}
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <p>Back to Call Center</p>
                    </div>

                    <div>
                        <p className="text-lg">Schedule Callback</p>
                        <p className="text-xs text-gray-400">Schedule a callback with a customer.</p>
                    </div>
                </div>
            </div>

            <div className="mt-4 flex gap-4">
                <div className="w-[70%] space-y-4">
                    <CallScheduleForm />
                </div>
                <div className="w-[30%] space-y-4">
                    <CallbackSummary />
                    <Reminders />
                </div>
            </div>
        </div>
    );
}

export default ScheduleCallBack