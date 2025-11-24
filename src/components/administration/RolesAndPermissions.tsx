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

const RolesAndPermissions = () => {
    const dispatch = useDispatch();
    // Redux state
    const {
        recordData: priorityMatrixs = [],
        loading: isLoading,
        error: fetchError,
    } = useSelector((state: any) => state.getPriorityMatrix);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPriorityMatrix();
    }, [dispatch]);

    const fetchPriorityMatrix = async () => {
        setLoading(true);
        dispatch(fetchPriorityMatrixStart());
        try {
            const priorityMatrixs = await PriorityMatrixService.getAll();
            dispatch(fetchPriorityMatrixSuccess(priorityMatrixs));
        } catch (error: any) {
            console.log('Error fetching content:', error);
            dispatch(fetchPriorityMatrixFailure(error.message));
        } finally {
            setLoading(false);
        }
    }

    const [groupedPermissions, setGroupedPermissions] = useState<Record<string, any[]>>({});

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

    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [deleteId, setDeleteId] = useState(0);
    const [deleteLoading, setDeleteLoading] = useState(false);
    const handleDeleteModal = (id: number) => {
        setIsDeleteModalOpen(true);
        setDeleteId(id);
    }

    const handleDelete = async (id: number) => {
        setDeleteLoading(true);
        try {
            await PriorityMatrixService.delete(id);
            setIsDeleteModalOpen(false);
            fetchPriorityMatrix();
            toast.success("Role deleted successfully");
        } catch (error) {
            console.log(error);
            toast.error('Something went wrong');
        } finally {
            setDeleteLoading(false);
        }
    }


    const [openUploadModal, setOpenUploadModal] = useState(false);
    const [editData, setEditData] = useState<PriorityMatrixType | any>(null);

    return (
        <div className="p-4 bg-white rounded-lg border space-y-6">


            {openUploadModal ? (
                <RoleForm
                    isOpen={openUploadModal}
                    onClose={() => setOpenUploadModal(false)}
                    editData={editData}
                    setEditData={setEditData}
                    refetch={fetchPriorityMatrix}
                    groupedPermissions={groupedPermissions}
                />
            ) : (
                <RoleLists
                    onOpenUploadModal={() => setOpenUploadModal(true)}
                    setEditData={setEditData}
                    data={priorityMatrixs}
                    onEdit={setEditData}
                    onDelete={handleDeleteModal}
                />
            )}

            {isDeleteModalOpen && (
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
                                onClick={() => handleDelete(deleteId)}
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
            )}
        </div>
    )
}

export default RolesAndPermissions