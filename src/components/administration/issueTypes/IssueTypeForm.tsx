import React, { useState, ChangeEvent, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import Select from 'react-select';
import { IssueType } from '../../../types/issueType';
import { IssueTypeService } from '../../../services/Administration/IssueTypeService';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { fetchIssueCategoryFailure, fetchIssueCategoryStart, fetchIssueCategorySuccess } from '../../../Store/Administration/IssueCategorySlice';
import { IssueCategoryService } from '../../../services/Administration/IssueCategoryService';

type ContactFormProps = {
  editData: IssueType;
  isOpen: boolean;
  onClose: () => void;
  setEditData?: (data: IssueType | null) => void;
  refetch?: () => void;
};

// const priorityOptions = [
//   { value: 'low', label: 'Low' },
//   { value: 'medium', label: 'Medium' },
//   { value: 'high', label: 'High' },
//   { value: 'critical', label: 'Critical' },
// ];

const IssueTypeForm: React.FC<ContactFormProps> = ({ editData, isOpen, onClose, setEditData, refetch }) => {
  const dispatch = useDispatch();
  const {
    recordData: issueCategories = [],
    loading: isLoadingCategories,
    error: issueCategoryError,
  } = useSelector((state: any) => state.getIssueCategory);

  const {
    recordData: priorityMatrixs = [],
    loading: isLoadingPriority,
    error: priorityError,
  } = useSelector((state: any) => state.getPriorityMatrix);

  // Transform issue categories to select options
  const categoryOptions = issueCategories.map((category: any) => ({
    value: category.issueCategoryId,
    label: category.name
  }));

  // Transform priority matrix to select options
  const priorityOptions = priorityMatrixs.map((priority: any) => ({
    value: priority.severityType,
    label: priority.severityType
  }));

  useEffect(() => {
    fetchIssueCategory();
  }, [dispatch]);

  const fetchIssueCategory = async () => {
    dispatch(fetchIssueCategoryStart());
    try {
      const issueCategories = await IssueCategoryService.getAll();
      dispatch(fetchIssueCategorySuccess(issueCategories));
    } catch (error: any) {
      console.log('Error fetching issue categories:', error);
      dispatch(fetchIssueCategoryFailure(error.message));
    }
  }

  const [formData, setFormData] = useState<IssueType>({
    issueTypeId: editData?.issueTypeId || 0,
    title: '',
    routeTo: '',
    // severityType: '',
    priorityCode: '',
    issueCategoryId: 0,
  });

  const [errors, setErrors] = useState<Partial<IssueType>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (editData) {
      setFormData({
        ...editData,
        // Set the initial selected category if editing
        issueCategoryId: editData.issueCategoryId || 0,
        // For other select fields
        // severityType: editData.severityType || '',
        priorityCode: editData.priorityCode || '',
      });
    }
  }, [editData, issueCategories]);

  const validateForm = (): boolean => {
    const newErrors: Partial<any> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Issue type is required';
    }

    if (!formData.routeTo.trim()) {
      newErrors.routeTo = 'Route to is required';
    }

    // if (!formData.severityType) {
    //   newErrors.severityType = 'Severity type is required';
    // }

    if (!formData.priorityCode) {
      newErrors.priorityCode = 'Priority is required';
    }

    if (!formData.issueCategoryId) {
      newErrors.issueCategoryId = 'Category is required';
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

    if (errors[name as keyof IssueType]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSelectChange = (name: string, selectedOption: any): void => {
    setFormData((prev) => ({
      ...prev,
      [name]: selectedOption ? selectedOption.value : '',
    }));

    if (errors[name as keyof IssueType]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleCancel = (): void => {
    onClose();
    setErrors({});
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      if (editData?.issueTypeId) {
        await IssueTypeService.update(editData.issueTypeId, formData);
        toast.success('Issue type updated successfully');
      } else {
        await IssueTypeService.create(formData);
        toast.success('Issue type created successfully');
      }
      refetch?.();
      onClose();
    } catch (error) {
      console.error(error);
      toast.error('Something went wrong');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getSelectedOption = (options: any[], value: any) => {
    return options.find((option) => option.value === value) || null;
  };

  return (
    <form onSubmit={handleSubmit} className="p-4">
      {/* Header */}
      <div className="flex items-center mb-8">
        <button
          type="button"
          onClick={() => {
            onClose();
            setEditData?.(null);
          }}
          className="mr-4 p-1 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-xl font-medium text-gray-900">
            {editData?.issueTypeId ? 'Edit' : 'Add'} Issue Type
          </h1>
          <p className="text-gray-600 text-xs">
            {editData?.issueTypeId ? 'Edit existing' : 'Create new'} issue type
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Issue Type*</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            placeholder="Enter Issue Type"
            className={`w-full px-3 py-2 border ${errors.title ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary placeholder-gray-400 text-sm`}
          />
          {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Route To*</label>
          <input
            type="text"
            name="routeTo"
            value={formData.routeTo}
            onChange={handleInputChange}
            placeholder="Route To Department/Person"
            className={`w-full px-3 py-2 border ${errors.routeTo ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary placeholder-gray-400 text-sm`}
          />
          {errors.routeTo && <p className="mt-1 text-sm text-red-600">{errors.routeTo}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Category*</label>
          <Select
            name="issueCategoryId"
            value={getSelectedOption(categoryOptions, formData.issueCategoryId)}
            onChange={(selectedOption) => handleSelectChange("issueCategoryId", selectedOption)}
            options={categoryOptions}
            placeholder="Select category"
            isLoading={isLoadingCategories}
            className={`text-sm ${errors.issueCategoryId ? 'border-red-500 rounded-md' : ''}`}
            classNamePrefix="select"
          />
          {errors.issueCategoryId && <p className="mt-1 text-sm text-red-600">{errors.issueCategoryId}</p>}
        </div>

        {/* <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Severity Type*</label>
          <Select
            name="severityType"
            value={getSelectedOption([
              { value: 'Low', label: 'Low' },
              { value: 'Medium', label: 'Medium' },
              { value: 'High', label: 'High' }
            ], formData.severityType)}
            onChange={(selectedOption) => handleSelectChange("severityType", selectedOption)}
            options={[
              { value: 'Low', label: 'Low' },
              { value: 'Medium', label: 'Medium' },
              { value: 'High', label: 'High' }
            ]}
            placeholder="Select severity"
            className={`text-sm ${errors.severityType ? 'border-red-500 rounded-md' : ''}`}
            classNamePrefix="select"
          />
          {errors.severityType && <p className="mt-1 text-sm text-red-600">{errors.severityType}</p>}
        </div> */}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Priority*</label>
          <Select
            name="priorityCode"
            value={getSelectedOption(priorityOptions, formData.priorityCode)}
            onChange={(selectedOption) => handleSelectChange("priorityCode", selectedOption)}
            options={priorityOptions}
            placeholder="Select priority"
            className={`text-sm ${errors.priorityCode ? 'border-red-500 rounded-md' : ''}`}
            classNamePrefix="select"
          />
          {errors.priorityCode && <p className="mt-1 text-sm text-red-600">{errors.priorityCode}</p>}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end space-x-4 mt-8">
        <button
          type="button"
          onClick={handleCancel}
          className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors text-sm"
          disabled={isSubmitting}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primaryHover focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors text-sm disabled:opacity-70"
          disabled={isSubmitting || isLoadingCategories}
        >
          {isSubmitting ? 'Processing...' : editData?.issueTypeId ? 'Update' : 'Create'}
        </button>
      </div>
    </form>
  );
};

export default IssueTypeForm;