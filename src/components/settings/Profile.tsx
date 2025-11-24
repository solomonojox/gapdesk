import { Save } from 'lucide-react'
import React, { useState } from 'react'

const initialForm = {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@company.com',
    phone: '+1 (555) 123-4567',
    department: 'Customer Support',
    bio: '',
}

const Profile = () => {
    const [form, setForm] = useState(initialForm)
    const [errors, setErrors] = useState<{ [key: string]: string }>({})
    const [submitted, setSubmitted] = useState(false)

    const validate = () => {
        const newErrors: { [key: string]: string } = {}

        if (!form.firstName.trim()) newErrors.firstName = 'First name is required'
        if (!form.lastName.trim()) newErrors.lastName = 'Last name is required'
        if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Enter a valid email'
        if (!form.phone.trim()) newErrors.phone = 'Phone number is required'
        if (!form.department.trim()) newErrors.department = 'Select a department'
        if (!form.bio.trim()) newErrors.bio = 'Tell us about yourself'

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value })
        setErrors({ ...errors, [e.target.name]: '' })
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!validate()) return
        dummyFormSubmit(form)
        setSubmitted(true)
    }

    const dummyFormSubmit = (data: typeof initialForm) => {
        console.log('Form submitted:', data)
        // Here you can integrate with your backend/API
    }

    return (
        <div className="p-4 bg-white rounded-lg border">
            <div className="mb-6">
                <h2 className="text-2xl">Profile Information</h2>
                <p className="text-gray-600 text-xs">Update your personal information and profile details</p>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                        <input
                            type="text"
                            name="firstName"
                            value={form.firstName}
                            onChange={handleChange}
                            className={`w-full px-3 py-2 border rounded-md text-xs focus:outline-none ${errors.firstName ? 'border-red-500' : 'border-gray-300 focus:ring-primary focus:border-primary'
                                }`}
                        />
                        {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                        <input
                            type="text"
                            name="lastName"
                            value={form.lastName}
                            onChange={handleChange}
                            className={`w-full px-3 py-2 border rounded-md text-xs focus:outline-none ${errors.lastName ? 'border-red-500' : 'border-gray-300 focus:ring-primary focus:border-primary'
                                }`}
                        />
                        {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        className={`w-full px-3 py-2 border rounded-md text-xs focus:outline-none ${errors.email ? 'border-red-500' : 'border-gray-300 focus:ring-primary focus:border-primary'
                            }`}
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        className={`w-full px-3 py-2 border rounded-md text-xs focus:outline-none ${errors.phone ? 'border-red-500' : 'border-gray-300 focus:ring-primary focus:border-primary'
                            }`}
                    />
                    {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                    <select
                        name="department"
                        value={form.department}
                        onChange={handleChange}
                        className={`w-full px-3 py-2 border rounded-md text-xs focus:outline-none ${errors.department ? 'border-red-500' : 'border-gray-300 focus:ring-primary focus:border-primary'
                            }`}
                    >
                        <option value="">Select</option>
                        <option value="Customer Support">Customer Support</option>
                        <option value="Engineering">Engineering</option>
                        <option value="Human Resources">Human Resources</option>
                    </select>
                    {errors.department && <p className="text-red-500 text-sm mt-1">{errors.department}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                    <textarea
                        name="bio"
                        rows={4}
                        placeholder="Tell us about yourself..."
                        value={form.bio}
                        onChange={handleChange}
                        className={`w-full px-3 py-2 border rounded-md text-xs focus:outline-none ${errors.bio ? 'border-red-500' : 'border-gray-300 focus:ring-primary focus:border-primary'
                            }`}
                    ></textarea>
                    {errors.bio && <p className="text-red-500 text-sm mt-1">{errors.bio}</p>}
                </div>

                <div>
                    <button
                        type="submit"
                        className="flex items-center gap-2 px-4 py-2 bg-primary text-sm text-white font-medium rounded-md hover:bg-primary/90 transition"
                    >
                        <Save className="w-4 h-4" />
                        Save Changes
                    </button>
                    {submitted && (
                        <p className="text-green-600 text-sm mt-2">Profile saved successfully.</p>
                    )}
                </div>
            </form>
        </div>
    )
}

export default Profile