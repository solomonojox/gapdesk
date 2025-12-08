import React, { useState, ChangeEvent, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'react-toastify';
import { RoleAndPermissionsService } from '../../../services/RoleAndPermissions/permissionService';
import Spinner from '../../../ui/Spinner';

type RoleFormProps = {
  editData: any;
  groupedPermissions: Record<string, any[]>;
  isOpen: boolean;
  onClose: () => void;
  setEditData?: (data: any | null) => void;
  refetch?: () => void;
};

const RoleForm: React.FC<RoleFormProps> = ({ editData, groupedPermissions, isOpen, onClose, setEditData, refetch }) => {
  const [rolePermissions, setRolePermissions] = useState<any[]>([]);
  const [loadingPermissions, setIsPermissionLoading] = useState(false);

  useEffect(() => {
    if (editData?.id && rolePermissions.length > 0) {
      const assignedClaims = rolePermissions.filter(p => p.isAssignedToRole);

      setFormData(prev => ({
        ...prev,
        roleClaims: assignedClaims
      }));
    }
  }, [editData, rolePermissions]);

  useEffect(() => {
    if (editData) {
      setIsPermissionLoading(true);
      const getRolePermissions = async () => {
        try {
          const res = await RoleAndPermissionsService.getRoleClaimsById(editData.id);
          setRolePermissions(res);
        } catch (error) {
          console.log(error);
        } finally {
          setIsPermissionLoading(false);
        }
      };

      getRolePermissions();
    }
  }, [editData]);

  const [formData, setFormData] = useState({
    id: editData?.id || '',
    name: editData?.name || '',
    description: editData?.description || '',
    roleClaims: editData?.roleClaims || [],
  });

  const [errors, setErrors] = useState({
    name: '',
    description: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (editData) {
      setFormData({
        id: editData.id || '',
        name: editData.name || '',
        description: editData.description || '',
        roleClaims: editData.roleClaims || [],
      });
    }
  }, [editData]);

  const validateForm = (): boolean => {
    const newErrors = {
      name: '',
      description: '',
    };
    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = 'Role name is required';
      isValid = false;
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handlePermissionChange = (permission: any, isChecked: boolean) => {
    setFormData(prev => {
      if (isChecked) {
        // Add permission to roleClaims
        return {
          ...prev,
          roleClaims: [
            ...prev.roleClaims,
            {
              roleId: prev.id,
              claimType: permission.claimType,
              claimValue: permission.claimValue,
              description: permission.description,
              group: permission.group,
              isAssignedToRole: true
            }
          ]
        };
      } else {
        // Remove permission from roleClaims
        return {
          ...prev,
          roleClaims: prev.roleClaims.filter(
            (claim: any) => claim.claimType !== permission.claimType || claim.claimValue !== permission.claimValue
          )
        };
      }
    });
  };

  const isPermissionChecked = (permission: any) => {
    return (
      formData.roleClaims.some(
        (claim: any) =>
          claim.claimType === permission.claimType &&
          claim.claimValue === permission.claimValue
      ) ||
      rolePermissions.some(
        (claim: any) =>
          claim.claimType === permission.claimType &&
          claim.claimValue === permission.claimValue &&
          claim.isAssignedToRole === true
      )
    );
  };


  const handleCancel = (): void => {
    onClose();
    setErrors({ name: '', description: '' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      // TODO: Replace with actual API call
      if (editData?.id) {
        await RoleAndPermissionsService.update(editData.id, formData);
        toast.success('Role updated successfully');
      } else {
        await RoleAndPermissionsService.create(formData);
        toast.success('Role created successfully');
      }
      console.log('Form data to submit:', formData);
      refetch?.();
      onClose();
    } catch (error) {
      console.error(error);
      toast.error('Something went wrong');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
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
              {editData?.id ? 'Edit' : 'Add'} Role
            </h1>
            <p className="text-gray-600 text-xs">
              {editData?.id ? 'Edit existing' : 'Create new'} role and permissions
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Role Name*</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter role name"
              className={`w-full px-3 py-2 border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary placeholder-gray-400 text-sm`}
            />
            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description*</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Enter role description"
              rows={3}
              className={`w-full px-3 py-2 border ${errors.description ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary placeholder-gray-400 text-sm`}
            />
            {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Permissions</label>
            <div className="space-y-4">
              {Object.entries(groupedPermissions).map(([group, permissions]) => (
                <div key={group} className="border rounded-md p-4">
                  <h3 className="font-medium text-gray-800 mb-3">{group}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {permissions.map((permission) => (
                      <div key={`${permission.claimType}-${permission.claimValue}`} className="flex items-center">
                        <input
                          type="checkbox"
                          id={`perm-${permission.claimType}-${permission.claimValue}`}
                          checked={isPermissionChecked(permission)}
                          onChange={(e) => handlePermissionChange(permission, e.target.checked)}
                          className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                        />
                        <label
                          htmlFor={`perm-${permission.claimType}-${permission.claimValue}`}
                          className="ml-2 text-sm text-gray-700"
                        >
                          {permission.description || `${permission.claimType}: ${permission.claimValue}`}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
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
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Processing...' : editData?.id ? 'Update' : 'Create'}
          </button>
        </div>
      </form>

      {loadingPermissions && <Spinner />}
    </>
  );
};

export default RoleForm;