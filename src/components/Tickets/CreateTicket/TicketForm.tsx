import React, { useState, useCallback, useEffect, useMemo } from 'react';
import Select from 'react-select';
import { TicketFormData } from '../../../types/ticketFormData';
import { fileUpload } from '../../../services/fileUpload';
import { TicketService } from "../../../services/Ticket/TicketService";
import { TicketType } from '../../../types/ticketType';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAdminUserFailure, fetchAdminUserStart, fetchAdminUserSuccess } from '../../../Store/Administration/AdminUserSlice';
import { AdminUserService } from '../../../services/Administration/AdminUserService';
import { IssueTypeService } from '../../../services/Administration/IssueTypeService';
import { fetchIssueTypeFailure, fetchIssueTypeStart, fetchIssueTypeSuccess } from '../../../Store/Administration/IssueTypeSlice';
import Spinner from '../../../ui/Spinner';
import { useNavigate } from 'react-router-dom';
import { X } from "lucide-react";
import { useAuth } from '../../../context/useAuth';

// Import React Quill
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

interface Attachment {
  attachmentUrl: string;
  description: string;
}

interface TicketFormPayload {
  customerId: string;
  subject: string;
  description: string;
  issueTypeId: number;
  assigneeUserId: string;
  tag: string;
  attachments: Attachment[];
  userType: 'Employee' | 'HelpDeskAdmin';
}

interface ticketFormProps {
  editData?: any | null;
  ticketId?: number;
  mode?: 'create' | 'edit';
}

const TicketForm: React.FC<ticketFormProps> = ({ editData, ticketId, mode = 'create' }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Form state
  const [formData, setFormData] = useState<TicketFormPayload>({
    customerId: '',
    subject: '',
    description: '',
    issueTypeId: 0,
    assigneeUserId: '',
    tag: '',
    attachments: [],
    userType: user?.role === 'GapDeskAdmin' ? 'HelpDeskAdmin' : 'Employee'
  });

  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [uploadingFiles, setUploadingFiles] = useState<{ [key: number]: boolean }>({});
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [existingAttachments, setExistingAttachments] = useState<Attachment[]>([]);

  const dispatch = useDispatch();
  // Redux state
  const {
    recordData: adminUsers = [],
    loading: isLoadingAssignee,
    error: assigneeError,
  } = useSelector((state: any) => state.getAdminUser);

  const {
    recordData: issueTypes = [],
    loading: isLoadingIssue,
    error: issueError,
  } = useSelector((state: any) => state.getIssueType);
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  // React Quill modules configuration
  const quillModules = useMemo(() => ({
    toolbar: {
      container: [
        [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
        ['bold', 'italic', 'underline', 'strike'],
        [{ 'list': 'ordered' }, { 'list': 'bullet' }],
        [{ 'indent': '-1' }, { 'indent': '+1' }],
        ['link', 'image'],
        ['clean']
      ],
    },
  }), []);

  const quillFormats = [
    'header',
    'bold', 'italic', 'underline', 'strike',
    'list', 'bullet', 'indent',
    'link', 'image'
  ];

  // Prepare options for select components
  const customerOptions = adminUsers.map((user: any) => ({
    value: user.applicationUserId,
    label: user.fullName,
  }));

  const assigneeOptions = adminUsers.map((user: any) => ({
    value: user.applicationUserId,
    label: user.fullName,
  }));

  const issueTypeOptions = issueTypes.map((issue: any) => ({
    value: issue.issueTypeId,
    label: issue.title,
  }));

  useEffect(() => {
    fetchData();
  }, [dispatch]);

  useEffect(() => {
    if (editData && mode === 'edit') {
      initializeEditForm();
    }
  }, [editData, mode, adminUsers, issueTypes]);

  const initializeEditForm = () => {
    if (!editData) return;

    // console.log('Initializing edit form with data:', editData);

    // Set basic form values
    setFormData(prev => ({
      ...prev,
      customerId: editData.ApplicationUserId || '',
      subject: editData.Subject || '',
      description: editData.Description || '',
      issueTypeId: editData.IssueTypeId || 0,
      assigneeUserId: editData.AssigneeUserId || '',
      userType: (editData.UserType as 'Employee' | 'HelpDeskAdmin') || 'Employee'
    }));

    // Set tags
    if (editData.Tag) {
      const tagArray = editData.Tag.split(',').map((tag: string) => tag.trim()).filter((tag: string) => tag);
      setTags(tagArray);
      setFormData(prev => ({ ...prev, tag: editData.Tag }));
    }

    // Set existing attachments (if any)
    if (editData.attachments) {
      setExistingAttachments(editData.attachments);
    }
  };

  const fetchData = async () => {
    setLoading(true);
    dispatch(fetchAdminUserStart());
    dispatch(fetchIssueTypeStart());
    try {
      const adminUsers = await AdminUserService.getAll();
      const issueTypes = await IssueTypeService.getAll();
      dispatch(fetchAdminUserSuccess(adminUsers));
      dispatch(fetchIssueTypeSuccess(issueTypes));
    } catch (error: any) {
      console.log('Error fetching content:', error);
      dispatch(fetchAdminUserFailure(error.message));
      dispatch(fetchIssueTypeFailure(error.message));
    } finally {
      setLoading(false);
    }
  }

  const validateForm = (data: TicketFormPayload): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!data.subject?.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!data.description?.trim() || data.description === '<p><br></p>') {
      newErrors.description = 'Description is required';
    }

    if (tags.length === 0) {
      newErrors.tag = 'At least one tag is required';
    }

    setFormErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof TicketFormPayload, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));

    // Clear error when user starts typing/selecting
    if (formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const addTag = () => {
    if (!tagInput.trim()) return;
    if (tags.includes(tagInput.trim())) return;

    const newTags = [...tags, tagInput.trim()];
    setTags(newTags);
    setFormData(prev => ({ ...prev, tag: newTags.join(', ') }));
    setTagInput('');

    // Clear tag error when adding a tag
    if (formErrors.tag) {
      setFormErrors(prev => ({ ...prev, tag: '' }));
    }
  };

  const removeTag = (tagToRemove: string) => {
    const newTags = tags.filter(tag => tag !== tagToRemove);
    setTags(newTags);
    setFormData(prev => ({ ...prev, tag: newTags.join(', ') }));
  };

  const handleDescriptionChange = (value: string) => {
    setFormData(prev => ({ ...prev, description: value }));

    // Clear description error when user starts typing
    if (formErrors.description) {
      setFormErrors(prev => ({ ...prev, description: '' }));
    }
  };

  const handleFileUpload = async (file: File, index: number, description: string) => {
    if (!file) return;

    const formData = new FormData();
    formData.append('FolderName', 'TicketAttachments');
    formData.append('Files', file);

    setUploadingFiles(prev => ({ ...prev, [index]: true }));

    try {
      const uploadResponse = await fileUpload(formData);
      const newAttachment = {
        attachmentUrl: uploadResponse.fileUrl,
        description: description
      };

      setAttachments(prev => {
        const updatedAttachments = [...prev];
        updatedAttachments[index] = newAttachment;
        return updatedAttachments;
      });

      setFormData(prev => ({
        ...prev,
        attachments: [...attachments.filter((_, i) => i !== index), newAttachment]
      }));
    } catch (error) {
      console.error('File upload failed:', error);
    } finally {
      setUploadingFiles(prev => ({ ...prev, [index]: false }));
    }
  };

  const addAttachmentSection = () => {
    setAttachments(prev => [...prev, { attachmentUrl: '', description: '' }]);
  };

  const removeAttachmentSection = (index: number) => {
    setAttachments(prev => prev.filter((_, i) => i !== index));
    setFormData(prev => ({
      ...prev,
      attachments: attachments.filter((_, i) => i !== index)
    }));
  };

  const removeExistingAttachment = (index: number) => {
    setExistingAttachments(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm(formData)) {
      toast.error('Please fix the form errors before submitting');
      return;
    }

    setSubmitLoading(true);
    const payload: TicketFormPayload = {
      ...formData,
      attachments: [...attachments.filter(att => att.attachmentUrl), ...existingAttachments],
      tag: tags.join(', '),
      userType: user?.role === 'GapDeskAdmin' ? 'HelpDeskAdmin' : 'Employee'
    };

    try {
      let res;
      if (mode === 'edit' && ticketId) {
        // Update existing ticket
        res = await TicketService.update(ticketId, payload);
        if (res.success === false) {
          toast.error(res.message)
        } else {
          toast.success(res.message);
          setIsSuccess(true)
        }
      } else {
        console.log(mode)
        // Create new ticket
        res = await TicketService.create(payload);
        if (res.success === false) {
          toast.error(res.message)
        } else {
          toast.success(res.message);
          setIsSuccess(true)

          if (mode === 'create') {
            // Reset form only for create mode
            resetForm();
          }
        }
      }

    } catch (err) {
      console.log(err);
      toast.error(mode === 'edit' ? 'Failed to update ticket' : 'Failed to create ticket');
    } finally {
      setSubmitLoading(false);
    }
  };

  const getSelectedOption = (options: any[], value: any) => {
    return options.find((option) => option.value === value) || null;
  };

  const resetForm = () => {
    setFormData({
      customerId: '',
      subject: '',
      description: '',
      issueTypeId: 0,
      assigneeUserId: '',
      tag: '',
      attachments: [],
      userType: user?.role === 'GapDeskAdmin' ? 'HelpDeskAdmin' : 'Employee'
    });
    setTags([]);
    setAttachments([]);
    setExistingAttachments([]);
    setFormErrors({});
    setTagInput('');
  };

  const handleCancel = () => {
    if (mode === 'edit') {
      navigate(-1); // Go back to previous page
    } else {
      resetForm();
      window.history.back();
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="mx-auto p-4 flex gap-4">
        <div className="md:w-[70%]">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">
              {mode === 'edit' ? 'Edit Ticket' : 'New Ticket'}
            </h2>
            <p className="text-xs text-gray-500">
              {mode === 'edit'
                ? 'Update the ticket information as needed.'
                : 'Provide the necessary information to create a support ticket.'}
            </p>

            <div className={`grid ${user?.role === 'GapDeskAdmin' ? 'grid-cols-2' : 'grid-cols-1'} gap-4`}>
              {user?.role === 'GapDeskAdmin' && (
                <div>
                  <label htmlFor="customerId" className="block text-sm font-medium text-gray-700 mb-1">
                    Customer
                  </label>
                  <Select
                    id="customerId"
                    options={customerOptions}
                    isLoading={isLoadingAssignee}
                    value={getSelectedOption(customerOptions, formData.customerId)}
                    onChange={(selectedOption) => {
                      handleInputChange("customerId", selectedOption?.value || "");
                    }}
                    className="react-select-container"
                    classNamePrefix="react-select"
                    placeholder="Select customer"
                    isClearable
                  />
                </div>
              )}

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                  Subject
                </label>
                <input
                  id="subject"
                  value={formData.subject}
                  onChange={(e) => handleInputChange("subject", e.target.value)}
                  placeholder="Enter ticket subject"
                  className={`w-full px-4 py-2.5 border rounded-lg outline-none focus:ring-2 transition-all text-sm ${formErrors.subject
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:ring-primary focus:border-primary"
                    }`}
                />
                {formErrors.subject && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.subject}</p>
                )}
              </div>

              {user?.role === 'GapDeskAdmin' && (
                <div>
                  <label htmlFor="assigneeUserId" className="block text-sm font-medium text-gray-700 mb-1">
                    Assign To
                  </label>
                  <Select
                    id="assigneeUserId"
                    options={assigneeOptions}
                    isLoading={isLoadingAssignee}
                    value={getSelectedOption(assigneeOptions, formData.assigneeUserId)}
                    onChange={(selectedOption) => {
                      handleInputChange("assigneeUserId", selectedOption?.value || "");
                    }}
                    className="react-select-container"
                    classNamePrefix="react-select"
                    placeholder="Select assignee"
                    isClearable
                  />
                </div>
              )}

              {user?.role === 'GapDeskAdmin' && (
                <div>
                  <label htmlFor="issueTypeId" className="block text-sm font-medium text-gray-700 mb-1">
                    Issue Type
                  </label>
                  <Select
                    id="issueTypeId"
                    options={issueTypeOptions}
                    isLoading={isLoadingIssue}
                    value={getSelectedOption(issueTypeOptions, formData.issueTypeId)}
                    onChange={(selectedOption) => {
                      handleInputChange("issueTypeId", selectedOption?.value || 0);
                    }}
                    className="react-select-container"
                    classNamePrefix="react-select"
                    placeholder="Select issue type"
                    isClearable
                  />
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tags</label>
              <div className="flex gap-2 mb-2">
                <div className="flex-1">
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                    placeholder="Add a tag..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                  <input type="hidden" value={formData.tag} />
                </div>
                <button
                  type="button"
                  onClick={addTag}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                >
                  +
                </button>
              </div>
              {formErrors.tag && <p className="mt-1 text-sm text-red-600">{formErrors.tag}</p>}
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-primary"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      className="ml-2 text-red-600 hover:text-red-800"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <ReactQuill
                value={formData.description}
                onChange={handleDescriptionChange}
                modules={quillModules}
                formats={quillFormats}
                theme="snow"
                placeholder="Enter ticket description..."
                className={`rounded-md overflow-hidden h-80 ${formErrors.description ? "border border-red-500" : ""
                  }`}
              />
              {formErrors.description && (
                <p className="mt-1 text-sm text-red-600">{formErrors.description}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Attachments</label>

              {/* Existing Attachments */}
              {existingAttachments.length > 0 && (
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Existing Attachments</h4>
                  {existingAttachments.map((attachment, index) => (
                    <div key={`existing-${index}`} className="mb-3 p-3 border border-gray-200 rounded-lg bg-gray-50">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-sm font-medium text-gray-700">
                            {attachment.description || 'No description'}
                          </p>
                          <p className="text-xs text-gray-500 truncate max-w-md">
                            {attachment.attachmentUrl}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeExistingAttachment(index)}
                          className="text-sm text-red-600 hover:text-red-800"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* New Attachments */}
              {attachments.map((attachment, index) => (
                <div key={index} className="mb-4 p-3 border border-gray-200 rounded-lg">
                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div>
                      <label
                        htmlFor={`description-${index}`}
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Description
                      </label>
                      <input
                        id={`description-${index}`}
                        type="text"
                        value={attachment.description}
                        onChange={(e) => {
                          const updatedAttachments = [...attachments];
                          updatedAttachments[index].description = e.target.value;
                          setAttachments(updatedAttachments);
                        }}
                        placeholder="File description"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={`file-${index}`}
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        File
                      </label>
                      <input
                        id={`file-${index}`}
                        type="file"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const description = attachments[index]?.description || "";
                            handleFileUpload(file, index, description);
                          }
                        }}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                        disabled={uploadingFiles[index]}
                      />
                      {uploadingFiles[index] && (
                        <p className="mt-1 text-sm text-blue-600">Uploading...</p>
                      )}
                      {attachments[index]?.attachmentUrl && (
                        <p className="mt-1 text-sm text-green-600">Uploaded successfully</p>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeAttachmentSection(index)}
                    className="text-sm text-red-600 hover:text-red-800"
                  >
                    Remove this attachment
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={addAttachmentSection}
                className="mt-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md text-sm"
              >
                + Add another attachment
              </button>
            </div>

            <div className="flex gap-4 items-center">
              <button
                type="submit"
                disabled={submitLoading}
                className="w-full bg-primary hover:bg-primaryHover text-white font-medium py-2.5 px-4 rounded-lg transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitLoading ? (
                  <span className="flex items-center justify-center">
                    {mode === 'edit' ? 'Updating...' : 'Creating...'}
                  </span>
                ) : (
                  mode === 'edit' ? 'Update Ticket' : 'Create Ticket'
                )}
              </button>
              <button
                type="button"
                onClick={handleCancel}
                disabled={submitLoading}
                className="w-full border hover:bg-gray-100 font-medium py-2.5 px-4 rounded-lg transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>

        <div className="w-full md:w-[30%] space-y-4">
          <div className="space-y-2 rounded-lg border p-4">
            <p className="text-xl font-light mb-2">Ticket Guidelines</p>
            <p className="text-xs">Priority Levels:</p>
            <p className="text-xs text-gray-500">
              <span className="text-purple-600">Urgent:</span> System down, critical bugs
            </p>
            <p className="text-xs text-gray-500">
              <span className="text-red-600">High:</span> Major functionality issues
            </p>
            <p className="text-xs text-gray-500">
              <span className="text-yellow-600">Medium:</span> Minor bugs, feature requests
            </p>
            <p className="text-xs text-gray-500">
              <span className="text-green-600">Low:</span> Documentation, enhancements
            </p>
          </div>

          <div className="space-y-4 rounded-lg border p-4">
            <div>
              <p className="text-xl font-light">Recent Tickets</p>
              <p className="text-xs text-gray-500">Latest support requests from customers</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-xs">#12345</p>
                <p className="text-xs text-red-600 bg-red-100 rounded-lg px-2 py-0.5">open</p>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-xs">#12344</p>
                <p className="text-xs text-yellow-600 bg-yellow-100 rounded-lg px-2 py-0.5">
                  pending
                </p>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-xs">#12344</p>
                <p className="text-xs text-green-600 bg-green-100 rounded-lg px-2 py-0.5">resolved</p>
              </div>
            </div>
          </div>

          <div className="space-y-4 rounded-lg border p-4">
            <div>
              <p className="text-xl font-light">Team Availability</p>
              <p className="text-xs text-gray-500">Current workload of support team members</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-xs">John Doe</p>
                <p className="text-xs text-green-600 bg-green-100 rounded-lg px-2 py-0.5">
                  Available
                </p>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-xs">Jane Smith</p>
                <p className="text-xs text-yellow-600 bg-yellow-100 rounded-lg px-2 py-0.5">Busy</p>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-xs">Bob Johnson</p>
                <p className="text-xs text-green-600 bg-green-100 rounded-lg px-2 py-0.5">
                  Available
                </p>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-xs">Alice Davis</p>
                <p className="text-xs text-red-600 bg-red-100 rounded-lg px-2 py-0.5">Offline</p>
              </div>
            </div>
          </div>
        </div>

      </form>

      {isSuccess && (
        <div className="fixed inset-0 bg-[#344054B2] bg-opacity-70 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl px-8 py-12 max-w-md w-full mx-4 relative shadow-2xl">
            <button
              onClick={() => {
                setIsSuccess(false);
              }}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={24} />
            </button>

            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <svg
                  width="84"
                  height="85"
                  viewBox="0 0 84 85"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="6"
                    y="6.44336"
                    width="72"
                    height="72"
                    rx="36"
                    fill="#D1FADF"
                  />
                  <rect
                    x="6"
                    y="6.44336"
                    width="72"
                    height="72"
                    rx="36"
                    stroke="#ECFDF3"
                    stroke-width="12"
                  />
                  <path
                    d="M57 41.0622V42.4422C56.9982 45.6768 55.9508 48.8242 54.014 51.4149C52.0773 54.0056 49.3549 55.9009 46.253 56.818C43.1511 57.7352 39.8359 57.625 36.8017 56.5041C33.7675 55.3831 31.177 53.3113 29.4164 50.5978C27.6559 47.8842 26.8197 44.6743 27.0325 41.4467C27.2453 38.219 28.4958 35.1467 30.5974 32.6878C32.699 30.2289 35.5392 28.5153 38.6943 27.8024C41.8494 27.0895 45.1504 27.4157 48.105 28.7322M57 30.4422L42 45.4572L37.5 40.9572"
                    stroke="#039855"
                    stroke-width="3"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>

            <div className="text-center">
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                {mode === 'edit' ? 'Success!' : 'Ticket Submitted!'}
              </h2>
              <p className="text-gray-600 text-base mb-8">
                {mode === 'edit' ? 'Ticket updated successfully' : 'Ticket created successfully'}
              </p>

              <div className="flex justify-center">
                <div className="relative w-12 h-12">
                  <div
                    className="absolute w-2 h-2 bg-blue-600 rounded-full"
                    style={{
                      top: "0px",
                      left: "50%",
                      transform: "translateX(-50%)",
                    }}
                  ></div>
                  <div
                    className="absolute w-2 h-2 bg-gray-300 rounded-full"
                    style={{ top: "14.6%", right: "14.6%" }}
                  ></div>
                  <div
                    className="absolute w-2 h-2 bg-gray-300 rounded-full"
                    style={{
                      top: "50%",
                      right: "0px",
                      transform: "translateY(-50%)",
                    }}
                  ></div>
                  <div
                    className="absolute w-2 h-2 bg-gray-300 rounded-full"
                    style={{ bottom: "14.6%", right: "14.6%" }}
                  ></div>
                  <div
                    className="absolute w-2 h-2 bg-gray-300 rounded-full"
                    style={{
                      bottom: "0px",
                      left: "50%",
                      transform: "translateX(-50%)",
                    }}
                  ></div>
                  <div
                    className="absolute w-2 h-2 bg-gray-300 rounded-full"
                    style={{ bottom: "14.6%", left: "14.6%" }}
                  ></div>
                  <div
                    className="absolute w-2 h-2 bg-gray-300 rounded-full"
                    style={{
                      top: "50%",
                      left: "0px",
                      transform: "translateY(-50%)",
                    }}
                  ></div>
                  <div
                    className="absolute w-2 h-2 bg-gray-300 rounded-full"
                    style={{ top: "14.6%", left: "14.6%" }}
                  ></div>
                </div>
              </div>

              <div className="mt-6 space-x-4">
                <button
                  type='button'
                  className="text-white bg-primary hover:bg-primaryHover focus:ring-4 focus:outline-none focus:ring-gray-200 rounded-lg text-sm px-5 py-2.5 font-semibold"
                  onClick={() => { navigate('/tickets') }}
                >
                  Go to Tickets
                </button>
                <button
                  type='button'
                  className="text-black bg-gray-100 hover:bg-gray-200 focus:ring-4 focus:outline-none focus:ring-gray-200 rounded-lg text-sm px-5 py-2.5"
                  onClick={() => {
                    setIsSuccess(false);
                    if (mode === 'create') {
                      resetForm();
                    }
                  }}
                >
                  {mode === 'edit' ? 'Close' : 'Continue Creating'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {submitLoading && <Spinner />}
    </div>
  );
};

export default TicketForm;