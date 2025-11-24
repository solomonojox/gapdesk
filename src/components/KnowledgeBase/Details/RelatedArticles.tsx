import { CheckCircle, Clock, File, FileArchive, FileBadge, Info, PaperclipIcon, PhoneCall, Plus, User, User2, Users } from 'lucide-react'
import React from 'react'

const RelatedArticles = () => {
    return (
        <div className="border p-4 rounded-lg">
            <p className="font-medium">Related Articles</p>

            <div className="space-y-2 mt-4">
                <button className=" items-start flex flex-col border rounded-lg px-4 py-3 w-full hover:bg-gray-50">
                    <p className="text-xs">How to reset password</p>
                    <p className="text-[10px] text-gray-400">3 min read</p>
                </button>
                <button className=" items-start flex flex-col border rounded-lg px-4 py-3 w-full hover:bg-gray-50">
                    <p className="text-xs">Managing Team Members</p>
                    <p className="text-[10px] text-gray-400">3 min read</p>
                </button>
                <button className=" items-start flex flex-col border rounded-lg px-4 py-3 w-full hover:bg-gray-50">
                    <p className="text-xs">Troubleshooting Login Issues</p>
                    <p className="text-[10px] text-gray-400">3 min read</p>
                </button>
            </div>
        </div>
    );
}

export default RelatedArticles