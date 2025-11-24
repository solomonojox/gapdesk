import React, { useState, ChangeEvent, useEffect, FormEvent } from 'react';
import { ArrowLeft } from 'lucide-react';
import Select from 'react-select';
import { ContactFormData } from '../../../types/contactFormType';
import { AdminUserTypeCreate } from '../../../types/adminUserType';
import { useAuth } from "../../../context/useAuth";
import { AdminUserService } from '../../../services/Administration/AdminUserService';
import { toast } from 'react-toastify';
import { RoleType } from '../../../types/roleType';

type ContactFormProps = {
    editData: AdminUserTypeCreate;
    isOpen: boolean;
    onClose: () => void;
    setEditData?: (data: ContactFormData | null) => void;
    refetch?: () => void;
};

type RoleOption = {
    value: string;
    label: string;
    description: string;
};

const ContactForm: React.FC<ContactFormProps> = ({
    editData,
    isOpen,
    onClose,
    setEditData,
    refetch
}) => {
    const { user } = useAuth();
    const [emailError, setEmailError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [roles, setRoles] = useState<RoleOption[]>([]);
    const [isLoadingRoles, setIsLoadingRoles] = useState(false);
    const [selectedRole, setSelectedRole] = useState<RoleOption | null>(null);
    
    const [formData, setFormData] = useState<AdminUserTypeCreate>({
        fullName: '',
        email: '',
        contactPhoneNumber: '',
        roleId: '',
    });

    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    useEffect(() => {
        if (editData) {
            setFormData(editData);
            // Set selected role if editing existing user
            if (editData.roleId && roles.length > 0) {
                const role = roles.find(r => r.value === editData.roleId);
                if (role) {
                    setSelectedRole(role);
                }
            }
        }
    }, [editData, roles]);

    // Load roles on component mount
    useEffect(() => {
        const loadRoles = async () => {
            setIsLoadingRoles(true);
            try {
                const rolesData = await AdminUserService.getRoles();
                const roleOptions: RoleOption[] = rolesData.map((role: RoleType) => ({
                    value: role.id,
                    label: role.name,
                    description: role.description
                }));
                setRoles(roleOptions);
                
                // Set initial selected role for edit mode
                if (editData?.roleId) {
                    const initialRole = roleOptions.find(role => role.value === editData.roleId);
                    if (initialRole) {
                        setSelectedRole(initialRole);
                    }
                }
            } catch (error) {
                console.error('Error loading roles:', error);
                toast.error('Failed to load roles');
            } finally {
                setIsLoadingRoles(false);
            }
        };

        loadRoles();
    }, [editData?.roleId]);

    const handleInputChange = (e: ChangeEvent<HTMLInputElement>): void => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: '',
        }));
    };

    const handleRoleChange = (selectedOption: RoleOption | null): void => {
        setSelectedRole(selectedOption);
        setFormData((prev) => ({
            ...prev,
            roleId: selectedOption?.value || '',
        }));

        setErrors((prev) => ({
            ...prev,
            roleId: '',
        }));
    };

    const validate = () => {
        const newErrors: { [key: string]: string } = {};

        if (!formData.fullName) newErrors.fullName = 'Full name is required';
        if (!formData.email) newErrors.email = 'Email is required';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format';
        if (!formData.contactPhoneNumber) newErrors.contactPhoneNumber = 'Phone number is required';
        if (!formData.roleId) newErrors.roleId = 'Role is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    function isCompanyEmail(email: string) {
        const commonDomains = [
            "gmail.com",
            "yahoo.com",
            "outlook.com",
            "hotmail.com",
            "aol.com",
            "icloud.com",
            "zoho.com",
            "mail.com",
            "yandex.com",
            "protonmail.com",
            "gmx.com",
        ];

        // Regular expression for a valid email format
        const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        if (!emailPattern.test(email)) {
            return false; // Invalid email format
        }

        // Extract domain
        const domain = email.split("@")[1].toLowerCase();

        // Check if it's a common public email provider
        return !commonDomains.includes(domain);
    }

    useEffect(() => {
        if (!isCompanyEmail(formData.email) && formData.email) {
            setEmailError("Please use a company email");
        } else {
            setEmailError("");
        }
    }, [formData.email]);

    const handleCancel = (): void => {
        onClose();
        setEditData?.(null);
        setSelectedRole(null);
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        if (!validate()) return;
        if (!isCompanyEmail(formData.email)) return;

        console.log('Submitted:', formData);
        setIsSubmitting(true);
        try {
            // Prepare payload according to new structure
            const payload = {
                fullName: formData.fullName,
                email: formData.email,
                contactPhoneNumber: formData.contactPhoneNumber,
                roleId: formData.roleId,
            };

            const res = editData 
                ? await AdminUserService.update(editData.id!, payload)
                : await AdminUserService.create(payload);
                
            if (res.success === false) {
                toast.error(res.message);
            } else {
                toast.success(res.message);
                onClose();
                setSelectedRole(null);
                refetch?.();
            }
        } catch (error) {
            console.error('Error creating/updating contact:', error);
            toast.error('An error occurred while saving the contact');
        } finally {
            setIsSubmitting(false);
        }
    };

    const customStyles = {
        control: (base: any, state: any) => ({
            ...base,
            border: '1px solid #D1D5DB',
            borderRadius: '6px',
            fontSize: '0.875rem',
            minHeight: '42px',
            boxShadow: state.isFocused ? '0 0 0 2px rgba(59, 130, 246, 0.1)' : 'none',
            borderColor: state.isFocused ? '#3B82F6' : errors.roleId ? '#EF4444' : '#D1D5DB',
            '&:hover': {
                borderColor: state.isFocused ? '#3B82F6' : '#9CA3AF'
            }
        }),
        option: (base: any, state: any) => ({
            ...base,
            fontSize: '0.875rem',
            backgroundColor: state.isSelected ? '#3B82F6' : state.isFocused ? '#EFF6FF' : 'white',
            color: state.isSelected ? 'white' : '#374151',
            '&:active': {
                backgroundColor: '#3B82F6',
                color: 'white'
            }
        }),
        menu: (base: any) => ({
            ...base,
            borderRadius: '6px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
        })
    };

    return (
        <form className="p-4" onSubmit={handleSubmit}>
            {/* Header */}
            <div className="flex items-center mb-8">
                <button
                    onClick={handleCancel}
                    type="button"
                    className="mr-4 p-1 hover:bg-gray-100 rounded-full transition-colors"
                >
                    <ArrowLeft className="w-5 h-5 text-gray-600" />
                </button>
                <div>
                    <h1 className="text-xl font-medium text-gray-900">
                        {editData ? "Edit Contact" : "Add Contact"}
                    </h1>
                    <p className="text-gray-600 text-xs">
                        {editData ? "Update contact information" : "Create a new user contact"}
                    </p>
                </div>
            </div>

            <div className="space-y-4">
                {/* Full Name */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="Full name"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary placeholder-gray-400 text-sm"
                    />
                    {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>}
                </div>

                {/* Email */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Email address"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary placeholder-gray-400 text-sm"
                    />
                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                    {emailError && <p className="text-red-500 text-xs mt-1">{emailError}</p>}
                </div>

                {/* Phone Number */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Contact Phone Number
                    </label>
                    <input
                        type="tel"
                        name="contactPhoneNumber"
                        value={formData.contactPhoneNumber}
                        onChange={handleInputChange}
                        placeholder="Phone number"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary placeholder-gray-400 text-sm"
                    />
                    {errors.contactPhoneNumber && <p className="text-xs text-red-500 mt-1">{errors.contactPhoneNumber}</p>}
                </div>

                {/* Role Selection */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                    <Select
                        options={roles}
                        value={selectedRole}
                        onChange={handleRoleChange}
                        placeholder={isLoadingRoles ? "Loading roles..." : "Select a role"}
                        isSearchable
                        isDisabled={isLoadingRoles}
                        isLoading={isLoadingRoles}
                        styles={customStyles}
                        getOptionLabel={(option) => option.label}
                        getOptionValue={(option) => option.value}
                    />
                    {errors.roleId && <p className="text-xs text-red-500 mt-1">{errors.roleId}</p>}
                    {selectedRole?.description && (
                        <p className="text-xs text-gray-500 mt-1">{selectedRole.description}</p>
                    )}
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-4 mt-8">
                <button
                    onClick={handleCancel}
                    type="button"
                    className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors text-sm"
                    disabled={isSubmitting}
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primaryHover focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors text-sm"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? "Processing..." : editData ? "Update" : "Create"}
                </button>
            </div>
        </form>
    );
};

export default ContactForm;