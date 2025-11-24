import { ArrowLeft } from 'lucide-react'
import React from 'react'
import AddTeamMembersForm from './AddTeamMembers/AddTeamMembersForm';
import PreviewTeamMember from './AddTeamMembers/PreviewTeamMember';

const AddTeamMembers = () => {
    return (
        <div className='space-y-4 p-4'>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div
                        className="flex gap-4 items-center text-xs cursor-pointer"
                        onClick={() => window.history.back()}
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <p>Back to Team Members</p>
                    </div>

                    <div>
                        <p className="text-lg">Add Team Member</p>
                        <p className="text-xs text-gray-400">Add a new member to your support team.</p>
                    </div>
                </div>
            </div>

            <div className="flex gap-4">
                <div className="w-[70%]">
                    <AddTeamMembersForm
                        onSubmit={() => { }}
                    />
                </div>
                <div className="w-[30%]">
                    <PreviewTeamMember />
                </div>
            </div>
        </div>
    );
}

export default AddTeamMembers