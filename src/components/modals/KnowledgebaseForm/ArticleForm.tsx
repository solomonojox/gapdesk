import React, { useState, useMemo, useEffect } from 'react';
import Select from 'react-select';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTicketFailure, fetchTicketStart, fetchTicketSuccess } from '../../../Store/Ticket/TicketSlice';
import { TicketService } from '../../../services/Ticket/TicketService';
import { X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ArticleFormData {
    title: string;
    description: string;
    content: string;
    ticketId: number;
    category: { value: string; label: string };
    featured: boolean;
    tags: string[];
}

interface ArticleFormProps {
    onSubmit: (data: ArticleFormData) => void;
    mode?: 'create' | 'edit';
    isSuccess?: boolean;
    setIsSuccess?: (isSuccess: boolean) => void;
    ticketId?: number | null;
    onClose?: () => void;
}

const ArticleForm: React.FC<ArticleFormProps> = ({ onSubmit, mode = 'create', isSuccess, setIsSuccess, ticketId, onClose }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [formData, setFormData] = useState<ArticleFormData>({
        title: '',
        description: '',
        content: '',
        ticketId: ticketId || 0,
        category: { value: 'open', label: 'Open' },
        featured: false,
        tags: [],
    });
    const [tagInput, setTagInput] = useState('');

    const {
        recordData: tickets = [],
        loading,
        error,
    } = useSelector((state: any) => state.getTicket);

    useEffect(() => {
        const fetchTickets = async () => {
            dispatch(fetchTicketStart());
            try {
                const tickets = await TicketService.getAll();
                dispatch(fetchTicketSuccess(tickets));
            } catch (err: any) {
                console.log(err);
                dispatch(fetchTicketFailure(err.message));
            }
        }

        fetchTickets()
    }, [])

    const categoryOptions = [
        { value: 'open', label: 'Open' },
        { value: 'pending', label: 'Pending' },
        { value: 'in-progress', label: 'In Progress' },
        { value: 'resolved', label: 'Resolved' },
    ];

    // Create ticket options for the select dropdown
    const ticketOptions = tickets.map((ticket: any) => ({
        value: ticket.TicketId,
        label: `#${ticket.TicketNumber} - ${ticket.Subject}`,
    }));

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

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleContentChange = (value: string) => {
        setFormData(prev => ({
            ...prev,
            content: value,
        }));
    };

    const handleTicketChange = (selectedOption: any) => {
        setFormData(prev => ({
            ...prev,
            ticketId: selectedOption?.value || 0,
        }));
    };

    const handleTagInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (['Enter', 'Tab', ',', ' '].includes(e.key)) {
            e.preventDefault();
            const newTag = tagInput.trim();
            if (newTag && !formData.tags.includes(newTag)) {
                setFormData(prev => ({
                    ...prev,
                    tags: [...prev.tags, newTag]
                }));
                setTagInput('');
            }
        }
    };

    const removeTag = (index: number) => {
        setFormData(prev => ({
            ...prev,
            tags: prev.tags.filter((_, i) => i !== index)
        }));
    };

    const selectedTicketOption = ticketOptions.find(
        (option: any) => option.value === formData.ticketId
    );

    return (
        <div className="mx-auto p-4">
            <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-6">
                {/* Left Column - Main Content */}
                <div className="w-full md:w-[100%] space-y-6">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <h2 className="text-xl font-semibold text-gray-800 mb-6">Article Content</h2>

                        <div className="space-y-4">
                            {/* Ticket Select Dropdown */}
                            <div>
                                <label htmlFor="ticketId" className="block text-sm font-medium text-gray-700 mb-1">
                                    Related Ticket
                                </label>
                                <Select
                                    id="ticketId"
                                    options={ticketOptions}
                                    value={selectedTicketOption}
                                    onChange={handleTicketChange}
                                    placeholder="Select a ticket"
                                    className="react-select-container"
                                    classNamePrefix="react-select"
                                    isSearchable={true}
                                />
                                <p className="mt-1 text-xs text-gray-500">
                                    Select the ticket this article is related to
                                </p>
                            </div>

                            <div>
                                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                                    Title
                                </label>
                                <input
                                    type="text"
                                    name="title"
                                    id="title"
                                    value={formData.title}
                                    onChange={handleInputChange}
                                    placeholder="Enter Article Title"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                                    Description
                                </label>
                                <input
                                    type="text"
                                    name="description"
                                    id="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    placeholder="Brief description of what this article covers"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Content
                                </label>
                                <ReactQuill
                                    value={formData.content}
                                    onChange={handleContentChange}
                                    modules={quillModules}
                                    formats={quillFormats}
                                    theme="snow"
                                    placeholder="Write your article content here..."
                                    className="rounded-md overflow-hidden bg-white"
                                />
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors shadow-sm"
                    >
                        Complete Task
                    </button>
                </div>

                {/* Right Column - Settings (Not used in payload but kept for UI) */}
                {/* <div className="w-full md:w-[30%] space-y-6">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <h2 className="text-xl font-semibold text-gray-800 mb-6">Article Settings</h2>

                        <div className="space-y-4">
                            <div>
                                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                                    Category
                                </label>
                                <Select
                                    id="category"
                                    options={categoryOptions}
                                    value={formData.category}
                                    onChange={(selectedOption) =>
                                        selectedOption && setFormData(prev => ({ ...prev, category: selectedOption }))
                                    }
                                    className="react-select-container"
                                    classNamePrefix="react-select"
                                    isSearchable={false}
                                />
                            </div>

                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    name="featured"
                                    id="featured"
                                    checked={formData.featured}
                                    onChange={handleInputChange}
                                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                />
                                <label htmlFor="featured" className="ml-2 block text-sm text-gray-700">
                                    Mark as Featured Article
                                </label>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <label htmlFor="tags" className="block text-sm font-medium text-gray-700 mb-1">
                            Tags
                        </label>
                        <div className="border border-gray-300 rounded-lg p-2 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500">
                            <div className="flex flex-wrap gap-2 mb-2">
                                {formData.tags.map((tag, index) => (
                                    <span
                                        key={index}
                                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                                    >
                                        {tag}
                                        <button
                                            type="button"
                                            onClick={() => removeTag(index)}
                                            className="ml-1.5 inline-flex text-blue-400 hover:text-blue-600 focus:outline-none"
                                        >
                                            &times;
                                        </button>
                                    </span>
                                ))}
                            </div>
                            <input
                                type="text"
                                value={tagInput}
                                onChange={(e) => setTagInput(e.target.value)}
                                onKeyDown={handleTagInput}
                                placeholder="Type and press enter, tab, comma or space to add tags"
                                className="w-full px-3 py-2 border-0 focus:ring-0 outline-none text-sm placeholder-gray-400"
                            />
                        </div>
                        <p className="mt-1 text-xs text-gray-500">Press enter, tab, comma or space to add tags</p>
                    </div>


                </div> */}
            </form>

            {isSuccess && (
                <div className="fixed inset-0 bg-[#344054B2] bg-opacity-70 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-2xl px-8 py-12 max-w-md w-full mx-4 relative shadow-2xl">
                        <button
                            onClick={() => {
                                setIsSuccess?.(false);
                                onClose?.();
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
                                {mode === 'edit' ? 'Success!' : 'Task Completed!'}
                            </h2>
                            <p className="text-gray-600 text-base mb-8">
                                {mode === 'create' ? 'Knowledge Base updated successfully' : 'Knowledge Base created successfully'}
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
                                    onClick={() => { setIsSuccess?.(false); onClose?.(); }}
                                >
                                    Go to Tickets
                                </button>
                                {/* <button
                                    type='button'
                                    className="text-black bg-gray-100 hover:bg-gray-200 focus:ring-4 focus:outline-none focus:ring-gray-200 rounded-lg text-sm px-5 py-2.5"
                                    onClick={() => {
                                        setIsSuccess?.(false);
                                        if (mode === 'create') {
                                            setFormData({
                                                title: '',
                                                description: '',
                                                content: '',
                                                ticketId: 0,
                                                category: { value: 'open', label: 'Open' },
                                                featured: false,
                                                tags: [],
                                            });
                                        }
                                    }}
                                >
                                    {mode === 'edit' ? 'Close' : 'Continue Creating'}
                                </button> */}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ArticleForm;