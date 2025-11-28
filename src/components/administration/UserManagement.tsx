import React, { useEffect, useState } from 'react'
import ContactForm from './usermanagement/ContactForm';
import UserManagementList from './usermanagement/UserManagementList';
import { ContactFormData } from '../../types/contactFormType';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAdminUserFailure, fetchAdminUserStart, fetchAdminUserSuccess } from '../../Store/Administration/AdminUserSlice';
import { AdminUserService } from '../../services/Administration/AdminUserService';
import { toast } from 'react-toastify';
import { AdminUserType, AdminUserTypeCreate } from '../../types/adminUserType';
import ResetPasswordAdminModal from '../modals/ResetPasswordAdminModal';
import BulkCreateContactModal from '../modals/BulkCreateContactModal';

const UserManagement = () => {
    const dispatch = useDispatch();
    // Redux state
    const {
        recordData: adminUsers = [],
        loading: isLoading,
        error: fetchError,
    } = useSelector((state: any) => state.getAdminUser);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAdminUsers();
    }, [dispatch]);

    const fetchAdminUsers = async () => {
        setLoading(true);
        dispatch(fetchAdminUserStart());
        try {
            const adminUsers = await AdminUserService.getAll();
            dispatch(fetchAdminUserSuccess(adminUsers));
        } catch (error: any) {
            console.log('Error fetching content:', error);
            dispatch(fetchAdminUserFailure(error.message));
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
            await AdminUserService.delete(id);
            setIsDeleteModalOpen(false);
            fetchAdminUsers();
            toast.success("Issue type deleted successfully");
        } catch (error) {
            console.log(error);
            toast.error('Something went wrong');
        } finally {
            setDeleteLoading(false);
        }
    }


    const [openUploadModal, setOpenUploadModal] = useState(false);
    const [editData, setEditData] = useState<AdminUserTypeCreate | any>(null);
    const [isPasswordResetModalOpen, setIsPasswordResetModalOpen] = useState(false);
    const [userId, setUserId] = useState<string | null>(null);
    const handleOpenResetPasswordModal = (userId: string) => {
        setUserId(userId);
        setIsPasswordResetModalOpen(true);
    }

    const [bulkUploadModalOpen, setBulkUploadModalOpen] = useState(false);

    return (
        <div className="p-4 bg-white rounded-lg border space-y-6">


            {openUploadModal ? (
                <ContactForm
                    isOpen={openUploadModal}
                    onClose={() => setOpenUploadModal(false)}
                    editData={editData}
                    setEditData={setEditData}
                    refetch={fetchAdminUsers}
                />
            ) : (
                <UserManagementList
                    onOpenUploadModal={() => setOpenUploadModal(true)}
                    setEditData={setEditData}
                    data={adminUsers}
                    onEdit={setEditData}
                    onDelete={() => { }}
                    onOpenResetPasswordModal={handleOpenResetPasswordModal}
                    onOpenBulkUploadModal={() => setBulkUploadModalOpen(true)}
                />
            )}

            <ResetPasswordAdminModal
                userId={userId} open={isPasswordResetModalOpen}
                onClose={() => { setIsPasswordResetModalOpen(false); setUserId(null); }}
            />

            <BulkCreateContactModal
                isOpen={bulkUploadModalOpen}
                onClose={() => setBulkUploadModalOpen(false)}
            />
        </div>
    )
}

export default UserManagement