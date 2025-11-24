import React, { useState } from 'react';
import Select from 'react-select';

interface FormData {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    role: string;
    department: string;
    startDate: string;
    bio: string;
    skills: string[];
    languages: string[];
}

interface AddTeamMembersFormProps {
    onSubmit: (data: FormData) => void;
}

const AddTeamMembersForm: React.FC<AddTeamMembersFormProps> = ({ onSubmit }) => {
    const [formData, setFormData] = useState<FormData>({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        role: '',
        department: '',
        startDate: '',
        bio: '',
        skills: [],
        languages: []
    });

    const [skillInput, setSkillInput] = useState('');
    const [languageInput, setLanguageInput] = useState('');
    const [skillError, setSkillError] = useState('');
    const [languageError, setLanguageError] = useState('');

    const roleOptions = [
        { value: 'developer', label: 'Developer' },
        { value: 'designer', label: 'Designer' },
        { value: 'manager', label: 'Manager' },
        { value: 'analyst', label: 'Analyst' },
        { value: 'tester', label: 'Tester' }
    ];

    const departmentOptions = [
        { value: 'engineering', label: 'Engineering' },
        { value: 'design', label: 'Design' },
        { value: 'marketing', label: 'Marketing' },
        { value: 'sales', label: 'Sales' },
        { value: 'hr', label: 'Human Resources' }
    ];

    const customSelectStyles = {
        control: (provided: any, state: any) => ({
            ...provided,
            minHeight: '42px',
            border: '1px solid #e5e7eb',
            borderRadius: '6px',
            boxShadow: 'none',
            '&:hover': {
                border: '1px solid #e5e7eb'
            },
            '&:focus': {
                border: '1px solid #e5e7eb'
            }
        }),
        placeholder: (provided: any) => ({
            ...provided,
            color: '#9ca3af'
        }),
        indicatorSeparator: () => ({
            display: 'none'
        }),
        dropdownIndicator: (provided: any) => ({
            ...provided,
            color: '#9ca3af'
        })
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSelectChange = (selectedOption: any, field: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: selectedOption?.value || ''
        }));
    };

    const addSkill = () => {
        if (!skillInput.trim()) {
            setSkillError('Please enter a skill');
            return;
        }

        if (formData.skills.includes(skillInput.trim())) {
            setSkillError('This skill is already added');
            return;
        }

        setFormData(prev => ({
            ...prev,
            skills: [...prev.skills, skillInput.trim()]
        }));
        setSkillInput('');
        setSkillError('');
    };

    const removeSkill = (skillToRemove: string) => {
        setFormData(prev => ({
            ...prev,
            skills: prev.skills.filter(skill => skill !== skillToRemove)
        }));
    };

    const addLanguage = () => {
        if (!languageInput.trim()) {
            setLanguageError('Please enter a language');
            return;
        }

        if (formData.languages.includes(languageInput.trim())) {
            setLanguageError('This language is already added');
            return;
        }

        setFormData(prev => ({
            ...prev,
            languages: [...prev.languages, languageInput.trim()]
        }));
        setLanguageInput('');
        setLanguageError('');
    };

    const removeLanguage = (languageToRemove: string) => {
        setFormData(prev => ({
            ...prev,
            languages: prev.languages.filter(language => language !== languageToRemove)
        }));
    };

    const handleSubmit = () => {
        onSubmit(formData);
    };

    const handleCancel = () => {
        setFormData({
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            role: '',
            department: '',
            startDate: '',
            bio: '',
            skills: [],
            languages: []
        });
        setSkillInput('');
        setLanguageInput('');
        setSkillError('');
        setLanguageError('');
    };

    return (
        <div className="border rounded-lg p-4 bg-white">
            <div className="mb-6">
                <h2 className="text-2xl font-normal text-gray-900 mb-2">Member Information</h2>
                <p className="text-gray-600 text-sm">Enter the details for the new team member</p>
            </div>

            <div className="space-y-6">
                {/* First Name and Last Name */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            First Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleInputChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Last Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleInputChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                </div>

                {/* Email and Phone */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Phone
                        </label>
                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                </div>

                {/* Role and Department */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Role <span className="text-red-500">*</span>
                        </label>
                        <Select
                            options={roleOptions}
                            onChange={(selectedOption) => handleSelectChange(selectedOption, 'role')}
                            placeholder="Select a role"
                            styles={customSelectStyles}
                            isSearchable={false}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Department <span className="text-red-500">*</span>
                        </label>
                        <Select
                            options={departmentOptions}
                            onChange={(selectedOption) => handleSelectChange(selectedOption, 'department')}
                            placeholder="Select a department"
                            styles={customSelectStyles}
                            isSearchable={false}
                        />
                    </div>
                </div>

                {/* Start Date */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Start Date
                    </label>
                    <input
                        type="date"
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>

                {/* Bio */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Bio
                    </label>
                    <textarea
                        name="bio"
                        value={formData.bio}
                        onChange={handleInputChange}
                        rows={4}
                        placeholder="Brief description about the team member..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 resize-none"
                    />
                </div>

                {/* Skills */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Skills
                    </label>
                    <div className="flex gap-2 mb-2">
                        <div className="flex-1">
                            <input
                                type="text"
                                value={skillInput}
                                onChange={(e) => {
                                    setSkillInput(e.target.value);
                                    if (skillError) setSkillError('');
                                }}
                                placeholder="Add a skill..."
                                className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-1 ${skillError
                                    ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
                                    : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'
                                    }`}
                                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                            />
                            {skillError && (
                                <p className="mt-1 text-sm text-red-600">{skillError}</p>
                            )}
                        </div>
                        <button
                            type="button"
                            onClick={addSkill}
                            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                        >
                            +
                        </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {formData.skills.map((skill, index) => (
                            <span
                                key={index}
                                className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800"
                            >
                                {skill}
                                <button
                                    type="button"
                                    onClick={() => removeSkill(skill)}
                                    className="ml-2 text-blue-600 hover:text-blue-800"
                                >
                                    ×
                                </button>
                            </span>
                        ))}
                    </div>
                </div>

                {/* Languages */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Languages
                    </label>
                    <div className="flex gap-2 mb-2">
                        <div className="flex-1">
                            <input
                                type="text"
                                value={languageInput}
                                onChange={(e) => {
                                    setLanguageInput(e.target.value);
                                    if (languageError) setLanguageError('');
                                }}
                                placeholder="Add a language..."
                                className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-1 ${languageError
                                    ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
                                    : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'
                                    }`}
                                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addLanguage())}
                            />
                            {languageError && (
                                <p className="mt-1 text-sm text-red-600">{languageError}</p>
                            )}
                        </div>
                        <button
                            type="button"
                            onClick={addLanguage}
                            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                        >
                            +
                        </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {formData.languages.map((language, index) => (
                            <span
                                key={index}
                                className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800"
                            >
                                {language}
                                <button
                                    type="button"
                                    onClick={() => removeLanguage(language)}
                                    className="ml-2 text-green-600 hover:text-green-800"
                                >
                                    ×
                                </button>
                            </span>
                        ))}
                    </div>
                </div>

                {/* Buttons */}
                <div className="flex justify-center gap-3 pt-4">
                    <button
                        type="button"
                        onClick={handleSubmit}
                        className="px-6 py-2 bg-primary hover:bg-primaryHover text-white rounded-md w-2/3"
                    >
                        Add Team Member
                    </button>
                    <button
                        type="button"
                        onClick={handleCancel}
                        className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 w-1/3"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddTeamMembersForm;