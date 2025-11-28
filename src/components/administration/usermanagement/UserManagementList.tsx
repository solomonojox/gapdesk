import React, { useState, useMemo, useRef } from 'react';
import { Search, Download, FileText, Printer, Plus, Edit, Trash2, Key, Upload } from 'lucide-react';
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import * as XLSX from 'xlsx';
import { AdminUserListType, AdminUserType } from '../../../types/adminUserType';

interface ServiceRequestsProps {
    data?: AdminUserListType[];
    onOpenUploadModal?: () => void;
    onDelete?: (id: string) => void;
    onEdit?: (data: any) => void;
    setEditData?: (data: AdminUserType | null) => void;
    onOpenResetPasswordModal?: (userId: string) => void;
    onOpenBulkUploadModal?: () => void;
}

const UserManagementList: React.FC<ServiceRequestsProps> = ({ data = [], onOpenUploadModal, onDelete, onEdit, setEditData, onOpenResetPasswordModal, onOpenBulkUploadModal }) => {
    const [openUploadModal, setOpenUploadModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(10);
    const tableRef = useRef<HTMLTableElement>(null);

    // Filter data based on search query
    const filteredData = useMemo(() => {
        if (!searchQuery) return data;

        return data?.filter((request) =>
            Object.values(request).some((value) =>
                value.toString()?.toLowerCase().includes(searchQuery.toLowerCase())
            )
        );
    }, []);

    // Pagination logic
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);

    // Change page
    const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

    // Export to CSV
    const handleExportCSV = () => {
        const headers = ["S/N", "Name", "PFN", "Email"];
        const rows = currentItems.map((user, index) => [
            (index + 1).toString(),
            user.fullName,
            user.companyRegCode,
            user.email,
            user.contactPhoneNumber,
        ]);

        const csvContent = [headers, ...rows]
            .map((row) => row.map((field) => `"${field}"`).join(","))
            .join("\n");

        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "service-requests.csv";
        a.click();
        window.URL.revokeObjectURL(url);
    };

    // Export to Excel (proper XLSX format)
    const handleExportExcel = () => {
        const headers = ["S/N", "Name", "PFN", "Email"];
        const rows = currentItems.map((user, index) => [
            index + 1,
            user.fullName,
            user.companyRegCode,
            user.email,
            user.contactPhoneNumber,
        ]);

        const worksheet = XLSX.utils.aoa_to_sheet([headers, ...rows]);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "User Management");
        XLSX.writeFile(workbook, "user-management.xlsx");
    };

    // Export to PDF using jsPDF and html2canvas
    const handleExportPDF = async () => {
        if (!tableRef.current) return;

        try {
            const canvas = await html2canvas(tableRef.current);
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const imgProps = pdf.getImageProperties(imgData);
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save("user-management.pdf");
        } catch (error) {
            console.error('Error generating PDF:', error);
        }
    };

    // Print table only
    const handlePrint = () => {
        const printWindow = window.open('', '_blank');
        if (printWindow && tableRef.current) {
            printWindow.document.write(`
                <html>
                    <head>
                        <title>Service Requests</title>
                        <style>
                            body { font-family: Arial, sans-serif; margin: 20px; }
                            table { width: 100%; border-collapse: collapse; }
                            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                            th { background-color: #f5f5f5; }
                        </style>
                    </head>
                    <body>
                        <h1>Service Requests</h1>
                        ${tableRef.current.outerHTML}
                        <script>
                            window.onload = function() {
                                window.print();
                                setTimeout(function() {
                                    window.close();
                                }, 100);
                            };
                        </script>
                    </body>
                </html>
            `);
            printWindow.document.close();
        }
    };

    return (
        <div>
            {/* Header */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-6">
                <div>
                    <h2 className="text-xl font-semibold text-gray-900">User Management</h2>
                    <p className="text-sm text-gray-500">
                        Manage and system and users and their permissions.
                    </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-2">
                    {/* <button
                        onClick={() => setOpenUploadModal(true)}
                        className="flex items-center gap-1 px-3 py-2 text-xs border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    >
                        <Upload className="h-3 w-3" />
                        Upload
                    </button> */}

                    <button
                        onClick={handleExportCSV}
                        className="flex items-center gap-1 px-3 py-2 text-xs border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    >
                        <FileText className="h-3 w-3" />
                        CSV
                    </button>

                    <button
                        onClick={handleExportExcel}
                        className="flex items-center gap-1 px-3 py-2 text-xs border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    >
                        <Download className="h-3 w-3" />
                        Excel
                    </button>

                    <button
                        onClick={handleExportPDF}
                        className="flex items-center gap-1 px-3 py-2 text-xs border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    >
                        <FileText className="h-3 w-3" />
                        PDF
                    </button>

                    <button
                        onClick={handlePrint}
                        className="flex items-center gap-1 px-3 py-2 text-xs border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    >
                        <Printer className="h-3 w-3" />
                        Print
                    </button>
                </div>
            </div>

            {/* Action Buttons and Search */}
            <div className="mb-6 w-full flex flex-col md:flex-row gap-4 md:items-center justify-between">
                {/* Search */}
                <div className="relative md:w-[80%] w-full">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search requests..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary w-full"
                    />
                </div>

                <button
                    className="flex gap-2 items-center justify-center text-xs bg-primary text-white hover:bg-primaryHover py-3 px-4 rounded-lg w-40"
                    onClick={() => { onOpenBulkUploadModal?.() }}
                >
                    <Upload className="w-4 h-4" />
                    Bulk Create
                </button>

                <button
                    className="flex gap-2 items-center justify-center text-xs bg-primary text-white hover:bg-primaryHover py-3 px-4 rounded-lg w-40"
                    onClick={() => { onOpenUploadModal?.(); setEditData?.(null); }}
                >
                    <Plus className="w-4 h-4" />
                    New Contact
                </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table ref={tableRef} id="service-requests-table" className="w-full border-collapse">
                    <thead>
                        <tr className="bg-gray-50">
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                                S/N
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                                Name
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                                Reg Code
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                                Email
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {currentItems.map((user, index) => (
                            <tr key={user.adminUserProfileId} className="hover:bg-gray-50">
                                <td className="px-4 py-4 whitespace-nowrap text-xs text-gray-900">
                                    {indexOfFirstItem + index + 1}
                                </td>
                                <td className="px-4 py-4 text-sm text-gray-900">{user.fullName}</td>
                                <td className="px-4 py-4 whitespace-nowrap text-xs text-gray-900">{user.companyRegCode}</td>
                                <td className="px-4 py-4 whitespace-nowrap text-xs text-gray-900">{user.email}</td>
                                <td className="px-4 py-4 whitespace-nowrap text-xs text-gray-900">{user.contactPhoneNumber}</td>
                                <td className="px-4 py-4 whitespace-nowrap text-xs text-gray-900">
                                    <div className="flex items-center gap-2">
                                        <button
                                            className="text-blue-600 hover:text-blue-800 flex items-center gap-1"
                                        // onClick={() => { onEdit?.(user); onOpenUploadModal?.() }}
                                        >
                                            <Edit className="w-4 h-4" />
                                        </button>
                                        <button className="text-red-600 hover:text-red-800 flex items-center gap-1">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                        <button className="text-gray-600 hover:text-gray-800 flex items-center gap-1" onClick={() => onOpenResetPasswordModal?.(user.applicationUserId)}>
                                            <Key className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {filteredData.length > itemsPerPage && (
                <div className="flex items-center justify-between mt-4">
                    <div className="text-sm text-gray-500">
                        Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredData.length)} of {filteredData.length} entries
                    </div>
                    <div className="flex gap-1">
                        <button
                            onClick={() => paginate(Math.max(1, currentPage - 1))}
                            disabled={currentPage === 1}
                            className="px-3 py-1 border rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Previous
                        </button>

                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
                            <button
                                key={number}
                                onClick={() => paginate(number)}
                                className={`px-3 py-1 border rounded-md text-sm ${currentPage === number ? 'bg-primary text-white' : ''}`}
                            >
                                {number}
                            </button>
                        ))}

                        <button
                            onClick={() => paginate(Math.min(totalPages, currentPage + 1))}
                            disabled={currentPage === totalPages}
                            className="px-3 py-1 border rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Next
                        </button>
                    </div>
                </div>
            )}

            {/* No results message */}
            {filteredData.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                    No service requests found matching your search.
                </div>
            )}
        </div>
    );
};

export default UserManagementList;