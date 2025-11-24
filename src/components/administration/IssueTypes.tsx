import React, { useEffect, useState } from 'react'
import IssueTypeList from './issueTypes/IssueTypeLists';
import IssueTypeForm from './issueTypes/IssueTypeForm';
import { useDispatch, useSelector } from 'react-redux';
import { IssueTypeService } from '../../services/Administration/IssueTypeService';
import { fetchIssueTypeFailure, fetchIssueTypeStart, fetchIssueTypeSuccess } from '../../Store/Administration/IssueTypeSlice';
import ClipLoader from 'react-spinners/ClipLoader';
import { toast } from 'react-toastify';
import { PriorityMatrixService } from '../../services/Administration/PriorityMatrixService';
import { fetchPriorityMatrixFailure, fetchPriorityMatrixStart, fetchPriorityMatrixSuccess } from '../../Store/Administration/PriorityMatrix';
import { fetchIssueCategoryFailure, fetchIssueCategoryStart, fetchIssueCategorySuccess } from '../../Store/Administration/IssueCategorySlice';
import { IssueCategoryService } from '../../services/Administration/IssueCategoryService';

const IssueTypes = () => {
    const dispatch = useDispatch();
    // Redux state
    const {
        recordData: issueTypes = [],
        loading: isLoading,
        error: fetchError,
    } = useSelector((state: any) => state.getIssueType);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchIssueType();
    }, [dispatch]);

    const fetchIssueType = async () => {
        setLoading(true);
        dispatch(fetchIssueTypeStart());
        dispatch(fetchPriorityMatrixStart());
        dispatch(fetchIssueCategoryStart());
        try {
            const issueTypes = await IssueTypeService.getAll();
            const priorityMatrixs = await PriorityMatrixService.getAll();
            const issueCategories = await IssueCategoryService.getAll();
            dispatch(fetchIssueTypeSuccess(issueTypes));
            dispatch(fetchPriorityMatrixSuccess(priorityMatrixs));
            dispatch(fetchIssueCategorySuccess(issueCategories));
        } catch (error: any) {
            console.log('Error fetching content:', error);
            dispatch(fetchIssueTypeFailure(error.message));
            dispatch(fetchPriorityMatrixFailure(error.message));
            dispatch(fetchIssueCategoryFailure(error.message));
        } finally {
            setLoading(false);
        }
    }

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
            await IssueTypeService.delete(id);
            setIsDeleteModalOpen(false);
            fetchIssueType();
            toast.success("Issue type deleted successfully");
        } catch (error) {
            console.log(error);
            toast.error('Something went wrong');
        } finally {
            setDeleteLoading(false);
        }
    }

    const [openUploadModal, setOpenUploadModal] = useState(false);
    const [editData, setEditData] = useState<any | any>(null);

    return (
        <div className="p-4 bg-white rounded-lg border space-y-6">


            {openUploadModal ? (
                <IssueTypeForm
                    isOpen={openUploadModal}
                    onClose={() => setOpenUploadModal(false)}
                    editData={editData}
                    setEditData={setEditData}
                    refetch={fetchIssueType}
                />
            ) : (
                <IssueTypeList
                    onOpenUploadModal={() => setOpenUploadModal(true)}
                    setEditData={setEditData}
                    data={issueTypes}
                    onEdit={setEditData}
                    onDelete={handleDeleteModal}
                />
            )}

            {isDeleteModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-96">
                        <h2 className="text-lg font-semibold mb-4">Delete Issue Type</h2>
                        <p className="mb-4">
                            Are you sure you want to delete this Issue Type?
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

export default IssueTypes