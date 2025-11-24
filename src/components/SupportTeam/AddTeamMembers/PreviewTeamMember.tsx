import React from 'react'

const PreviewTeamMember = () => {
    return (
        <div className="rounded-lg border p-4">
            <p className="text-md font-light">Preview</p>
            <p className="text-xs text-gray-500">How this team member will appear</p>

            <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full items-center justify-center">
                    <img src="https://images.unsplash.com/photo-1499714608240-22fc6ad53fb2?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=76&q=80" alt="" className='w-full h-full object-cover' />
                </div>
                <div>
                    <p className="text-sm font-light">John Doe</p>
                    <p className="text-xs text-gray-500">Role</p>
                </div>
            </div>
        </div>
    );
}

export default PreviewTeamMember