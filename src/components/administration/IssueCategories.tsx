import React, { useEffect, useState } from 'react'
import { issueCategoryEditType } from '../../types/issueCategoryType';
import IssueCategoriesList from './issueCategories/IssueCategoriesList';
import IssueCategoryForm from './issueCategories/IssueCategoryForm';
import { useDispatch, useSelector } from 'react-redux';
import { fetchIssueCategoryFailure, fetchIssueCategoryStart, fetchIssueCategorySuccess } from '../../Store/Administration/IssueCategorySlice';
import { IssueCategoryService } from '../../services/Administration/IssueCategoryService';
import ClipLoader from 'react-spinners/ClipLoader';
import { toast } from 'react-toastify';
import Spinner from '../../ui/Spinner';

const IssueCategories = () => {
    const dispatch = useDispatch();
    // Redux state
    const {
        recordData: issueCategories = [],
        loading: isLoading,
        error: fetchError,
    } = useSelector((state: any) => state.getIssueCategory);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchIssueCategory();
    }, [dispatch]);

    const fetchIssueCategory = async () => {
        setLoading(true);
        dispatch(fetchIssueCategoryStart());
        try {
            const issueCategories = await IssueCategoryService.getAll();
            dispatch(fetchIssueCategorySuccess(issueCategories));
        } catch (error: any) {
            console.log('Error fetching course content:', error);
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
            await IssueCategoryService.delete(id);
            setIsDeleteModalOpen(false);
            fetchIssueCategory();
            toast.success('Category deleted successfully');
        } catch (error) {
            console.log(error);
            toast.error('Something went wrong');
        } finally {
            setDeleteLoading(false);
        }
    }

    const [openUploadModal, setOpenUploadModal] = useState(false);
    const [editData, setEditData] = useState<issueCategoryEditType | any>(null);

    // if (loading) {
    //     return <Spinner />
    // }

    return (
        <div className="p-4 bg-white rounded-lg border space-y-6">
            {openUploadModal ? (
                <IssueCategoryForm
                    isOpen={openUploadModal}
                    onClose={() => setOpenUploadModal(false)}
                    editData={editData}
                    refetch={fetchIssueCategory}
                />
            ) : (
                <IssueCategoriesList
                    onOpenUploadModal={() => setOpenUploadModal(true)}
                    setEditData={setEditData}
                    data={issueCategories}
                    onEdit={setEditData}
                    onDelete={handleDeleteModal}
                />
            )}

            {isDeleteModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-96">
                        <h2 className="text-lg font-semibold mb-4">Delete Issue Category</h2>
                        <p className="mb-4">
                            Are you sure you want to delete this Issue Category?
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

export default IssueCategories