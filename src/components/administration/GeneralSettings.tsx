import React, { useState, ChangeEvent, useEffect } from 'react';
import { ClientProfileType } from '../../types/clientProfileType';
import { fileUpload } from '../../services/fileUpload';
import { ClientProfileService } from '../../services/Administration/ClientProfileService';
import { toast } from 'react-toastify';
import Spinner from '../../ui/Spinner';

interface FormDataState extends Omit<ClientProfileType, 'companyLogo'> {
    companyLogo: File | null;
}

const GeneralSettings: React.FC = () => {
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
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
                setFormData({
                    companyName: res?.companyName || '',
                    companyAddress: res?.companyAddress || '',
                    companyLogo: null, // Reset file input on load
                    contactNumber: res?.contactNumber || '',
                    customerCareEmail: res?.customerCareEmail || '',
                    domain: res?.domain || '',
                    companyHead: res?.companyHead || '',
                    ictTeamLead: res?.ictTeamLead || '',
                    svrTeamLead: res?.svrTeamLead || ''
                });
                // Set logo preview if logo URL exists
                if (res?.companyLogo) {
                    setLogoPreview(res.companyLogo);
                }
            } catch (error) {
                console.log(error);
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

            // Create preview URL for the selected file
            const previewUrl = URL.createObjectURL(file);
            setLogoPreview(previewUrl);
        } else {
            setFormData(prev => ({
                ...prev,
                companyLogo: null
            }));
            // Keep the existing logo if no new file is selected
        }
    };

    const handleSave = async (): Promise<void> => {
        setIsSubmitting(true);

        try {
            let logoUrl = logoPreview; // Default to existing logo URL

            // Only upload new logo if a file was selected
            if (formData.companyLogo instanceof File) {
                const logoData = new FormData();
                logoData.append("FolderName", "ClientProfile");
                logoData.append("Files", formData.companyLogo);

                const logoResponse = await fileUpload(logoData);
                logoUrl = logoResponse.fileUrl;
            }

            // Prepare the payload according to the API structure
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

            await ClientProfileService.create(payload);
            toast.success("General Settings saved successfully!");
            setRefetch(prev => !prev);
        } catch (error) {
            console.error("Error:", error);
            toast.error("Error saving General Settings. Please try again later.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="p-4 rounded-lg border bg-white">
            <div className="mb-8">
                <h1 className="text-xl font-medium text-gray-900">General Settings</h1>
                <p className="text-gray-600 text-xs">Configure general system settings</p>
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
            <div className="flex justify-end mt-8">
                <button
                    onClick={handleSave}
                    disabled={isSubmitting}
                    className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isSubmitting ? 'Saving...' : 'Save'}
                </button>
            </div>

            {isSubmitting && <Spinner />}
        </div>
    );
};

export default GeneralSettings;