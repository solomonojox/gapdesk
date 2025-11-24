import React, { useState, ChangeEvent, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import Select from 'react-select';
import { PriorityMatrixType } from '../../../types/priorityMatrix';
import { PriorityMatrixService } from '../../../services/Administration/PriorityMatrixService';
import { toast } from 'react-toastify';

type ContactFormProps = {
  editData: PriorityMatrixType;
  isOpen: boolean;
  onClose: () => void;
  setEditData?: (data: PriorityMatrixType | null) => void;
  refetch?: () => void;
};

// Options for select fields
const severityTypeOptions = [
  { value: "very-low", label: "Very Low" },
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
  { value: "critical", label: "Critical" },
];

const PriorityMatrixForm: React.FC<ContactFormProps> = ({ editData, isOpen, onClose, setEditData, refetch }) => {
  const [formData, setFormData] = useState<PriorityMatrixType>({
    priorityMatrixId: editData?.priorityMatrixId || 0,
    severityType: '',
    serviceTimeInHour: 0,
    targetResponseTimeInMinutes: 0,
    targetResolutionTimeInMinutes: 0,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (editData) {
      // Map editData labels to corresponding option values
      setFormData({
        ...editData,
        severityType: severityTypeOptions.find(option => option.label === editData.severityType)?.value || '',
      });
    }
  }, [editData]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.severityType) {
      newErrors.severityType = 'Severity type is required';
    }
    
    if (formData.serviceTimeInHour <= 0) {
      newErrors.serviceTimeInHour = 'Service time must be greater than 0';
    }
    
    if (formData.targetResponseTimeInMinutes <= 0) {
      newErrors.targetResponseTimeInMinutes = 'Response time must be greater than 0';
    }
    
    if (formData.targetResolutionTimeInMinutes <= 0) {
      newErrors.targetResolutionTimeInMinutes = 'Resolution time must be greater than 0';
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
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = {...prev};
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSelectChange = (name: string, selectedOption: any): void => {
    setFormData((prev) => ({
      ...prev,
      [name]: selectedOption ? selectedOption.value : '',
    }));
    
    // Clear error when user selects an option
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = {...prev};
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleCancel = (): void => {
    onClose();
    setEditData?.(null);
    setErrors({});
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      if (editData?.priorityMatrixId) {
        await PriorityMatrixService.update(editData.priorityMatrixId, formData);
        toast.success('Priority matrix updated successfully');
      } else {
        await PriorityMatrixService.create(formData);
        toast.success('Priority matrix created successfully');
      }
      refetch?.();
      onClose();
      setEditData?.(null);
    } catch (error) {
      console.error(error);
      toast.error('Something went wrong');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Helper function to get the current selected option
  const getSelectedOption = (options: any[], value: string) => {
    return options.find((option) => option.value === value) || null;
  };

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center mb-8">
        <button
          onClick={handleCancel}
          className="mr-4 p-1 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-xl font-medium text-gray-900">
            {editData?.priorityMatrixId ? 'Edit' : 'Add'} Priority Level
          </h1>
          <p className="text-gray-600 text-xs">
            {editData?.priorityMatrixId ? 'Edit the priority level' : 'Create a new priority level'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Severity Type*</label>
          <Select
            name="severityType"
            value={getSelectedOption(severityTypeOptions, formData.severityType)}
            onChange={(selectedOption) => handleSelectChange("severityType", selectedOption)}
            options={severityTypeOptions}
            placeholder="Select Severity Type"
            className="text-sm"
            classNamePrefix="react-select"
          />
          {errors.severityType && (
            <p className="mt-1 text-sm text-red-600">{errors.severityType}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Service Time (hours)*
          </label>
          <input
            type="number"
            name="serviceTimeInHour"
            min="1"
            value={formData.serviceTimeInHour}
            onChange={handleInputChange}
            placeholder="Enter Service Time in Hours"
            className={`w-full px-3 py-2 border ${errors.serviceTimeInHour ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary placeholder-gray-400 text-sm`}
          />
          {errors.serviceTimeInHour && (
            <p className="mt-1 text-sm text-red-600">{errors.serviceTimeInHour}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Target Response Time (minutes)*
          </label>
          <input
            type="number"
            name="targetResponseTimeInMinutes"
            min="1"
            value={formData.targetResponseTimeInMinutes}
            onChange={handleInputChange}
            placeholder="Enter Target Response Time"
            className={`w-full px-3 py-2 border ${errors.targetResponseTimeInMinutes ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary placeholder-gray-400 text-sm`}
          />
          {errors.targetResponseTimeInMinutes && (
            <p className="mt-1 text-sm text-red-600">{errors.targetResponseTimeInMinutes}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Target Resolution Time (minutes)*
          </label>
          <input
            type="number"
            name="targetResolutionTimeInMinutes"
            min="1"
            value={formData.targetResolutionTimeInMinutes}
            onChange={handleInputChange}
            placeholder="Enter Target Resolution Time"
            className={`w-full px-3 py-2 border ${errors.targetResolutionTimeInMinutes ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary placeholder-gray-400 text-sm`}
          />
          {errors.targetResolutionTimeInMinutes && (
            <p className="mt-1 text-sm text-red-600">{errors.targetResolutionTimeInMinutes}</p>
          )}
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
            className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primaryHover focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors text-sm disabled:opacity-50"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Processing...' : editData?.priorityMatrixId ? 'Update' : 'Create'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PriorityMatrixForm;