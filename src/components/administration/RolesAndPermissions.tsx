import React, { useEffect, useState } from 'react'
import { PriorityMatrixType } from '../../types/priorityMatrix';
import PriorityMatrixList from './priorityMatrix/PriorityMatrixList';
import PriorityMatrixForm from './priorityMatrix/PriorityMatrixForm';
import ClipLoader from 'react-spinners/ClipLoader';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPriorityMatrixFailure, fetchPriorityMatrixStart, fetchPriorityMatrixSuccess } from '../../Store/Administration/PriorityMatrix';
import { PriorityMatrixService } from '../../services/Administration/PriorityMatrixService';
import { toast } from 'react-toastify';
import RoleForm from './roles/RoleForm';
import RoleLists from './roles/RoleLists';
import { RoleAndPermissionsService } from '../../services/RoleAndPermissions/permissionService';
import { fetchRoleFailure, fetchRoleStart, fetchRoleSuccess } from '../../Store/Administration/RoleSlice';
import PermissionModal from '../modals/PermissionModal';
import Spinner from '../../ui/Spinner';

const RolesAndPermissions = () => {
    const dispatch = useDispatch();
    // Redux state
    const {
        recordData: roles = [],
        loading: isLoading,
        error: fetchError,
    } = useSelector((state: any) => state.getRoles);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchRoles();
    }, [dispatch]);

    const fetchRoles = async () => {
        setLoading(true);
        dispatch(fetchRoleStart());
        try {
            const allRoles = await RoleAndPermissionsService.getAllRoles();
            dispatch(fetchRoleSuccess(allRoles));
        } catch (error: any) {
            console.log('Error fetching content:', error);
            dispatch(fetchRoleFailure(error.message));
        } finally {
            setLoading(false);
        }
    }

    const [groupedPermissions, setGroupedPermissions] = useState<Record<string, any[]>>({});
    // console.log(groupedPermissions)

    useEffect(() => {
        const fetchUnassignedPermissions = async () => {
            try {
                const res = await RoleAndPermissionsService.getAllUnAssignedClaims();

                // Group permissions by their group
                const grouped = res.reduce((acc: Record<string, any[]>, permission: any) => {
                    const group = permission.group || 'Other';
                    if (!acc[group]) {
                        acc[group] = [];
                    }
                    acc[group].push(permission);
                    return acc;
                }, {});

                setGroupedPermissions(grouped);
            } catch (error) {
                console.log(error);
            }
        };

        fetchUnassignedPermissions();
    }, []);

    const [openPermissionModal, setOpenPermissionModal] = useState(false);
    const [deleteId, setDeleteId] = useState('');
    const [deleteLoading, setDeleteLoading] = useState(false);

    const [permissionsData, setPermissionsData] = useState<any[]>([]);
    const [isPermissionLoading, setIsPermissionLoading] = useState(false);

    const handleCloseModal = () => {
        setOpenPermissionModal(false);
        setPermissionsData([]);
    };

    const fetchUnassignedPermissions = async (roleId: string) => {
        setIsPermissionLoading(true);
        try {
            const res = await RoleAndPermissionsService.getRoleClaimsById(roleId);

            // Group permissions by their group
            // const grouped = res.reduce((acc: Record<string, any[]>, permission: any) => {
            //     const group = permission.group || 'Other';
            //     if (!acc[group]) {
            //         acc[group] = [];
            //     }
            //     acc[group].push(permission);
            //     return acc;
            // }, {});

            setPermissionsData(res.filter((item: any) => item.isAssignedToRole === true));
        } catch (error) {
            console.log(error);
        } finally {
            setIsPermissionLoading(false);
        }
    };

    // const handleDeleteModal = (id: string) => {
    //     setIsDeleteModalOpen(true);
    //     setDeleteId(id);
    // }

    // const handleDelete = async (id: string) => {
    //     setDeleteLoading(true);
    //     try {
    //         await PriorityMatrixService.delete(id);
    //         setIsDeleteModalOpen(false);
    //         fetchRoles();
    //         toast.success("Role deleted successfully");
    //     } catch (error) {
    //         console.log(error);
    //         toast.error('Something went wrong');
    //     } finally {
    //         setDeleteLoading(false);
    //     }
    // }


    const [createMode, setCreateMode] = useState(false);
    const [editData, setEditData] = useState<any>(null);

    return (
        <div className="p-4 bg-white rounded-lg border space-y-6">
            {createMode ? (
                <RoleForm
                    editData={editData}
                    groupedPermissions={groupedPermissions}
                    isOpen={!!editData}
                    onClose={() => {setEditData(null); setCreateMode(false);}}
                    refetch={fetchRoles}
                />
            ) : (
                <RoleLists
                    onOpenPermissionsModal={() => setOpenPermissionModal(true)}
                    setEditData={setEditData}
                    data={roles}
                    onEdit={setEditData}
                    fetchePermissions={fetchUnassignedPermissions}
                    setCreateMode={() => setCreateMode(true)}
                // onDelete={handleDeleteModal}
                />
            )}

            <PermissionModal
                open={openPermissionModal}
                onClose={handleCloseModal}
                permissions={permissionsData}
                isLoading={isPermissionLoading}
            />

            {/* {isDeleteModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-96">
                        <h2 className="text-lg font-semibold mb-4">Delete Role</h2>
                        <p className="mb-4">
                            Are you sure you want to delete this role?
                        </p>
                        <div className="flex justify-end gap-4">
                            <button
                                onClick={() => setIsDeleteModalOpen(false)}
                                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-md"
                            >
                                Cancel
                            </button>
                            <button
                                // onClick={() => handleDelete(deleteId)}
                                className="px-4 py-2 bg-red-500 hover:bg-red-700 text-white rounded-md"
                            >
                                {deleteLoading ? (
                                    <div className="flex items-center justify-center gap-2">
                                        <ClipLoader
                                            size={25}
                                            color="#ffffff"
                                            aria-label="Loading Spinner"
                                            data-testid="loader"
                                        />
                                        Deleting
                                    </div>
                                ) : (
                                    "Delete"
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )} */}

            {/* {isPermissionLoading && <Spinner />} */}
        </div>
    )
}

export default RolesAndPermissions