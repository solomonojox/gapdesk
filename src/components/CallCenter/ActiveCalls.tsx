import { ArrowLeft } from 'lucide-react'
import React from 'react'
import ActiveCallQuickActions from './ActiveCalls/ActiveCallQuickActions'
import { useLocation } from 'react-router-dom';
import CustomerHistory from './ActiveCalls/CustomerHistory';
import CallInterface from './ActiveCalls/CallInterface';

const ActiveCalls = () => {
    const { state } = useLocation();
    console.log(state)

    return (
        <div className="p-4">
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
                        <p className="text-lg">Active Call</p>
                        <p className="text-xs text-gray-400">Currently connected with {state.name}.</p>
                    </div>
                </div>
            </div>

            <div className="flex gap-4 mt-4">
                <div className="w-[70%]">
                    <CallInterface customer={state}/>
                </div>
                <div className="w-[30%] space-y-4">
                    <ActiveCallQuickActions />
                    <CustomerHistory customer={state} />
                </div>
            </div>
        </div>
    );
}

export default ActiveCalls