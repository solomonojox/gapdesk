import { Save } from 'lucide-react'
import React from 'react'

const Notifications = () => {
    return (
        <div className="p-4 space-y-4 rounded-lg border">
            <div>
                <h1 className="text-2xl">Notifications</h1>
                <p className="text-gray-600 mb-8 text-sm">Choose how you want to be notified about important updates</p>
            </div>

            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="font-medium text-sm">Email Notifications</h3>
                        <p className="text-xs text-gray-500">Receive notifications via email</p>
                    </div>

                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-primary transition duration-200"></div>
                        <span className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-200 transform peer-checked:translate-x-full"></span>
                    </label>
                </div>

                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="font-medium text-sm">New Ticket Assignments</h3>
                        <p className="text-xs text-gray-500">Get notified when you are assigned to a new ticket</p>
                    </div>

                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-primary transition duration-200"></div>
                        <span className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-200 transform peer-checked:translate-x-full"></span>
                    </label>
                </div>

                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="font-medium text-sm">Ticket Updates</h3>
                        <p className="text-xs text-gray-500">Get notified when tickets you are involved in are updated</p>
                    </div>

                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-primary transition duration-200"></div>
                        <span className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-200 transform peer-checked:translate-x-full"></span>
                    </label>
                </div>

                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="font-medium text-sm">System Announcements</h3>
                        <p className="text-xs text-gray-500">Receive important system announcements</p>
                    </div>

                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-primary transition duration-200"></div>
                        <span className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-200 transform peer-checked:translate-x-full"></span>
                    </label>
                </div>

                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="font-medium text-sm">Weekly Reports</h3>
                        <p className="text-xs text-gray-500">Receive weekly performance reports</p>
                    </div>

                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-primary transition duration-200"></div>
                        <span className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-200 transform peer-checked:translate-x-full"></span>
                    </label>
                </div>
            </div>

            <div className="mt-6">
                <button className="bg-primary text-sm text-white py-2 px-4 rounded-md hover:bg-primaryHover transition duration-200 flex items-center gap-2">
                    <Save className="w-4 h-4 inline-block " />
                    Save Changes
                </button>
            </div>
        </div>
    )
}

export default Notifications