import { Save } from 'lucide-react'
import React from 'react'

const Preferences = () => {
    const errors = {
        department: '',
    }

    return (
        <div className="p-4 space-y-4 rounded-lg border">
            <div>
                <h1 className="text-2xl">Display Preferences</h1>
                <p className="text-gray-600 mb-8 text-sm">Customize how application looks and behaves.</p>
            </div>

            <div className="space-y-4">
                <div>
                    <label htmlFor="theme" className="block text-sm font-medium text-gray-700 mb-1">
                        Theme
                    </label>
                    <select
                        name="theme"
                        className={`w-full px-3 py-2 border rounded-md text-xs focus:outline-none ${errors.department ? 'border-red-500' : 'border-gray-300 focus:ring-primary focus:border-primary'
                            }`}
                    >
                        <option value="">Select</option>
                        <option value="Customer Support">Customer Support</option>
                        <option value="Engineering">Engineering</option>
                        <option value="Human Resources">Human Resources</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="language" className="block text-sm font-medium text-gray-700 mb-1">
                        Language
                    </label>
                    <select
                        name="language"
                        className={`w-full px-3 py-2 border rounded-md text-xs focus:outline-none ${errors.department ? 'border-red-500' : 'border-gray-300 focus:ring-primary focus:border-primary'
                            }`}
                    >
                        <option value="">Select</option>
                        <option value="Customer Support">Customer Support</option>
                        <option value="Engineering">Engineering</option>
                        <option value="Human Resources">Human Resources</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="timezone" className="block text-sm font-medium text-gray-700 mb-1">
                        Timezone
                    </label>
                    <select
                        name="timezone"
                        className={`w-full px-3 py-2 border rounded-md text-xs focus:outline-none ${errors.department ? 'border-red-500' : 'border-gray-300 focus:ring-primary focus:border-primary'
                            }`}
                    >
                        <option value="">Select</option>
                        <option value="Customer Support">Customer Support</option>
                        <option value="Engineering">Engineering</option>
                        <option value="Human Resources">Human Resources</option>
                    </select>
                </div>
            </div>

            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="font-medium text-sm">Compact View</h3>
                        <p className="text-xs text-gray-500">Use a more compact layout to show more information</p>
                    </div>

                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-primary transition duration-200"></div>
                        <span className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-200 transform peer-checked:translate-x-full"></span>
                    </label>
                </div>

                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="font-medium text-sm">Auto-refresh</h3>
                        <p className="text-xs text-gray-500">Automatically refresh ticket lists every few minutes.</p>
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

export default Preferences