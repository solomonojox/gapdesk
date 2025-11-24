import React, { useState, ChangeEvent, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { issueCategoryEditType, issueCategoryType } from '../../../types/issueCategoryType';
import { IssueCategoryService } from '../../../services/Administration/IssueCategoryService';
import Spinner from '../../../ui/Spinner';
import { toast } from 'react-toastify';

type ContactFormProps = {
    editData: issueCategoryEditType;
    isOpen: boolean;
    onClose: () => void;
    setEditData?: (data: issueCategoryType | null) => void;
    refetch?: () => void;
};

const IssueCategoryForm: React.FC<ContactFormProps> = ({ editData, isOpen, onClose, setEditData, refetch }) => {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState<issueCategoryType>({
        CategoryName: '',
    });
    const [errors, setErrors] = useState<{ CategoryName?: string }>({});

    useEffect(() => {
        if (editData) {
            setFormData({
                CategoryName: editData.name,
            });
            setErrors({});
        }
    }, [editData]);

    const validateForm = (): boolean => {
        const newErrors: { CategoryName?: string } = {};

        if (!formData.CategoryName.trim()) {
            newErrors.CategoryName = 'Category name is required';
        } else if (formData.CategoryName.length > 100) {
            newErrors.CategoryName = 'Category name must be less than 100 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleInputChange = (e: ChangeEvent<HTMLInputElement>): void => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        // Clear error when user starts typing
        if (errors[name as keyof typeof errors]) {
            setErrors(prev => ({ ...prev, [name]: undefined }));
        }
    };

    const handleCancel = (): void => {
        onClose();
        setFormData({ CategoryName: '' });
        setErrors({});
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setLoading(true);
        try {
            if (editData) {
                await IssueCategoryService.update(editData.issueCategoryId, formData);
                toast.success('Category updated successfully');
            } else {
                await IssueCategoryService.create(formData);
                toast.success('Category created successfully');
            }
            refetch?.();
            onClose();
            setFormData({ CategoryName: '' });
        } catch (error) {
            console.error(error);
            toast.error('Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-4">
            {/* Header */}
            <div className="flex items-center mb-8">
                <button
                    onClick={() => { onClose(); setEditData?.(null); }}
                    className="mr-4 p-1 hover:bg-gray-100 rounded-full transition-colors"
                    type="button"
                >
                    <ArrowLeft className="w-5 h-5 text-gray-600" />
                </button>
                <div>
                    <h1 className="text-xl font-medium text-gray-900">
                        {editData ? 'Edit Category' : 'Add Category'}
                    </h1>
                    <p className="text-gray-600 text-xs">
                        {editData ? 'Update the issue category' : 'Create a new issue category'}
                    </p>
                </div>
            </div>

            <form onSubmit={handleSubmit} noValidate>
                <div className="space-y-4">
                    <div>
                        <label htmlFor="CategoryName" className="block text-sm font-medium text-gray-700 mb-2">
                            Issue Category Name *
                        </label>
                        <input
                            type="text"
                            id="CategoryName"
                            name="CategoryName"
                            required
                            value={formData.CategoryName}
                            onChange={handleInputChange}
                            placeholder="Enter category name"
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary placeholder-gray-400 text-sm ${errors.CategoryName ? 'border-red-500' : 'border-gray-300 focus:border-primary'
                                }`}
                            aria-invalid={!!errors.CategoryName}
                            aria-describedby={errors.CategoryName ? 'CategoryName-error' : undefined}
                        />
                        {errors.CategoryName && (
                            <p id="CategoryName-error" className="mt-1 text-sm text-red-600">
                                {errors.CategoryName}
                            </p>
                        )}
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end space-x-4 mt-8">
                    <button
                        type="button"
                        onClick={handleCancel}
                        className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors text-sm"
                        disabled={loading}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primaryHover focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors text-sm disabled:opacity-70"
                        disabled={loading}
                    >
                        {editData ? 'Update' : 'Create'}
                    </button>
                </div>
            </form>
            {loading && <Spinner />}
        </div>
    );
};

export default IssueCategoryForm;