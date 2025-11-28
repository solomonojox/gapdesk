import React, { useState, ChangeEvent, useEffect } from 'react';
import { ClientProfileType } from '../../types/clientProfileType';
import { fileUpload } from '../../services/fileUpload';
import { ClientProfileService } from '../../services/Administration/ClientProfileService';
import { toast } from 'react-toastify';
import Spinner from '../../ui/Spinner';

interface FormDataState extends Omit<ClientProfileType, 'companyLogo'> {
    companyLogo: File | null;
    id?: string; // Add id for update operations
}

const GeneralSettings: React.FC = () => {
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [hasProfile, setHasProfile] = useState<boolean>(false);
    const [formData, setFormData] = useState<FormDataState>({
        companyName: '',
        companyAddress: '',
        companyLogo: null,
        contactNumber: '',
        customerCareEmail: '',
        domain: '',
        companyHead: '',
        ictTeamLead: '',
        svrTeamLead: ''
    });
    const [logoPreview, setLogoPreview] = useState<any | null>(null);
    const [refetch, setRefetch] = useState<boolean>(false);

    useEffect(() => {
        const fetchClientProfile = async () => {
            try {
                const res = await ClientProfileService.getProfile();
                if (res && Object.keys(res).length > 0) {
                    setFormData({
                        id: res?.id, // Store the ID for update operations
                        companyName: res?.companyName || '',
                        companyAddress: res?.companyAddress || '',
                        companyLogo: null,
                        contactNumber: res?.contactNumber || '',
                        customerCareEmail: res?.customerCareEmail || '',
                        domain: res?.domain || '',
                        companyHead: res?.companyHead || '',
                        ictTeamLead: res?.ictTeamLead || '',
                        svrTeamLead: res?.svrTeamLead || ''
                    });
                    
                    if (res?.companyLogo) {
                        setLogoPreview(res.companyLogo);
                    }
                    
                    setHasProfile(true);
                    setIsEditing(false);
                } else {
                    setHasProfile(false);
                    setIsEditing(true); // Automatically open form for adding new profile
                }
            } catch (error) {
                console.log(error);
                setHasProfile(false);
            }
        };

        fetchClientProfile();
    }, [refetch]);

    const handleInputChange = (e: ChangeEvent<HTMLInputElement>): void => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>): void => {
        const file = e.target.files?.[0] || null;

        if (file) {
            setFormData(prev => ({
                ...prev,
                companyLogo: file
            }));

            const previewUrl = URL.createObjectURL(file);
            setLogoPreview(previewUrl);
        } else {
            setFormData(prev => ({
                ...prev,
                companyLogo: null
            }));
        }
    };

    const handleSave = async (): Promise<void> => {
        setIsSubmitting(true);

        try {
            let logoUrl = logoPreview;

            // Only upload new logo if a file was selected
            if (formData.companyLogo instanceof File) {
                const logoData = new FormData();
                logoData.append("FolderName", "ClientProfile");
                logoData.append("Files", formData.companyLogo);

                const logoResponse = await fileUpload(logoData);
                logoUrl = logoResponse.fileUrl;
            }

            const payload: ClientProfileType = {
                companyName: formData.companyName,
                companyAddress: formData.companyAddress,
                companyLogo: logoUrl || null,
                contactNumber: formData.contactNumber,
                customerCareEmail: formData.customerCareEmail,
                domain: formData.domain,
                companyHead: formData.companyHead,
                ictTeamLead: formData.ictTeamLead,
                svrTeamLead: formData.svrTeamLead
            };

            // Use update if profile exists, otherwise create
            if (hasProfile) {
                await ClientProfileService.update(payload);
                // await ClientProfileService.update(formData.id, payload);
                toast.success("Profile updated successfully!");
            } else {
                await ClientProfileService.create(payload);
                toast.success("Profile created successfully!");
            }
            
            setRefetch(prev => !prev);
            setIsEditing(false);
        } catch (error) {
            console.error("Error:", error);
            const action = hasProfile ? 'updating' : 'creating';
            toast.error(`Error ${action} profile. Please try again later.`);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleEdit = (): void => {
        setIsEditing(true);
    };

    const handleCancel = (): void => {
        setIsEditing(false);
        setRefetch(prev => !prev); // Refetch to reset form data
    };

    const handleAddProfile = (): void => {
        setIsEditing(true);
    };

    // Empty State Component
    const EmptyState = () => (
        <div className="text-center py-12">
            <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 8v-4m0 4h4m-4 0h4" />
                </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Profile Found</h3>
            <p className="text-gray-500 mb-6 max-w-md mx-auto">
                No company profile has been set up yet. Click the button below to create your company profile and configure general settings.
            </p>
            <button
                onClick={handleAddProfile}
                className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors"
            >
                Add Profile
            </button>
        </div>
    );

    // Profile Display Component
    const ProfileDisplay = () => (
        <div className="space-y-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-xl font-medium text-gray-900">General Settings</h1>
                    <p className="text-gray-600 text-xs">Configure general system settings</p>
                </div>
                <button
                    onClick={handleEdit}
                    className="px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors"
                >
                    Edit Profile
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Company Information */}
                <div className="space-y-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Company Information</h3>
                        
                        {logoPreview && (
                            <div className="mb-4">
                                <div className="w-20 h-20 border border-gray-200 rounded-full overflow-hidden">
                                    <img
                                        src={logoPreview}
                                        alt="Company Logo"
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                            </div>
                        )}
                        
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">Company Name</label>
                                <p className="text-sm text-gray-900">{formData.companyName || 'Not set'}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">Company Address</label>
                                <p className="text-sm text-gray-900">{formData.companyAddress || 'Not set'}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">Domain</label>
                                <p className="text-sm text-gray-900">{formData.domain || 'Not set'}</p>
                            </div>
                        </div>
                    </div>

                    {/* Team Leads */}
                    <div className="bg-gray-50 rounded-lg p-6">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Team Leadership</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">Company Head</label>
                                <p className="text-sm text-gray-900">{formData.companyHead || 'Not set'}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">ICT Team Lead</label>
                                <p className="text-sm text-gray-900">{formData.ictTeamLead || 'Not set'}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">SVR Team Lead</label>
                                <p className="text-sm text-gray-900">{formData.svrTeamLead || 'Not set'}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Information */}
                <div className="space-y-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Contact Information</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">Contact Number</label>
                                <p className="text-sm text-gray-900">{formData.contactNumber || 'Not set'}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">Customer Care Email</label>
                                <p className="text-sm text-gray-900">{formData.customerCareEmail || 'Not set'}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    // Form Component
    const ProfileForm = () => (
        <div className="space-y-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-xl font-medium text-gray-900">
                        {hasProfile ? 'Edit Profile' : 'Create Profile'}
                    </h1>
                    <p className="text-gray-600 text-xs">
                        {hasProfile ? 'Update your company profile' : 'Create your company profile'}
                    </p>
                </div>
                {hasProfile && (
                    <button
                        onClick={handleCancel}
                        className="px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors"
                    >
                        Cancel
                    </button>
                )}
            </div>

            <div className="space-y-6">
                {/* Company Name and Address Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Company Name
                        </label>
                        <input
                            type="text"
                            name="companyName"
                            value={formData.companyName}
                            onChange={handleInputChange}
                            placeholder="Enter company name"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary placeholder-gray-400 text-sm"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Company Address
                        </label>
                        <input
                            type="text"
                            name="companyAddress"
                            value={formData.companyAddress}
                            onChange={handleInputChange}
                            placeholder="Enter company address"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary placeholder-gray-400 text-sm"
                        />
                    </div>
                </div>

                {/* Domain and Contact Number Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Domain
                        </label>
                        <input
                            type="text"
                            name="domain"
                            value={formData.domain}
                            onChange={handleInputChange}
                            placeholder="Enter domain"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary placeholder-gray-400 text-sm"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Contact Number
                        </label>
                        <input
                            type="text"
                            name="contactNumber"
                            value={formData.contactNumber}
                            onChange={handleInputChange}
                            placeholder="Enter contact number"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary placeholder-gray-400 text-sm"
                        />
                    </div>
                </div>

                {/* Customer Care Email and Company Head Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Customer Care Email
                        </label>
                        <input
                            type="email"
                            name="customerCareEmail"
                            value={formData.customerCareEmail}
                            onChange={handleInputChange}
                            placeholder="Enter customer care email"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary placeholder-gray-400 text-sm"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Company Head
                        </label>
                        <input
                            type="text"
                            name="companyHead"
                            value={formData.companyHead}
                            onChange={handleInputChange}
                            placeholder="Enter company head name"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary placeholder-gray-400 text-sm"
                        />
                    </div>
                </div>

                {/* SVR Team Lead and ICT Team Lead Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            SVR Team Lead
                        </label>
                        <input
                            type="text"
                            name="svrTeamLead"
                            value={formData.svrTeamLead}
                            onChange={handleInputChange}
                            placeholder="Enter SVR team lead name"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary placeholder-gray-400 text-sm"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            ICT Team Lead
                        </label>
                        <input
                            type="text"
                            name="ictTeamLead"
                            value={formData.ictTeamLead}
                            onChange={handleInputChange}
                            placeholder="Enter ICT team lead name"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary placeholder-gray-400 text-sm"
                        />
                    </div>
                </div>

                {/* Upload Logo Section */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Company Logo
                    </label>
                    <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-4">
                            {/* Logo Preview */}
                            {logoPreview && (
                                <div className="w-16 h-16 border border-gray-200 rounded-full overflow-hidden">
                                    <img
                                        src={logoPreview}
                                        alt="Company Logo"
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                            )}

                            <div>
                                <label className="cursor-pointer bg-gray-100 border border-gray-300 rounded-md px-4 py-2 text-xs text-gray-700 hover:bg-gray-50 focus-within:ring-2 focus-within:ring-primary focus-within:border-primary">
                                    <input
                                        type="file"
                                        onChange={handleFileChange}
                                        className="sr-only"
                                        accept="image/*"
                                    />
                                    Choose File
                                </label>
                                <p className="text-xs text-gray-500 mt-3">
                                    {formData.companyLogo instanceof File
                                        ? formData.companyLogo.name
                                        : 'PNG, JPG up to 2MB'}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end mt-8 space-x-3">
                {hasProfile && (
                    <button
                        onClick={handleCancel}
                        className="px-6 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors"
                    >
                        Cancel
                    </button>
                )}
                <button
                    onClick={handleSave}
                    disabled={isSubmitting}
                    className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isSubmitting ? 'Saving...' : hasProfile ? 'Update Profile' : 'Create Profile'}
                </button>
            </div>

            {isSubmitting && <Spinner />}
        </div>
    );

    return (
        <div className="p-4 rounded-lg border bg-white">
            {!hasProfile && !isEditing && <EmptyState />}
            {hasProfile && !isEditing && <ProfileDisplay />}
            {isEditing && <ProfileForm />}
        </div>
    );
};

export default GeneralSettings;