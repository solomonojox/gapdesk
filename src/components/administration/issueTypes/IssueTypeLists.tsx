import React, { useState, useMemo } from 'react';
import { Download, FileText, Printer, Plus, Edit, Trash2, Key, Upload } from 'lucide-react';
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { useRef } from "react";
import * as XLSX from 'xlsx';
import { IssueType } from '../../../types/issueType';

interface ServiceRequestsProps {
    data?: IssueType[];
    onOpenUploadModal?: () => void;
    onDelete?: (id: number) => void;
    onEdit?: (data: IssueType) => void;
    setEditData?: (data: IssueType | null) => void;
}

const IssueTypeList: React.FC<ServiceRequestsProps> = ({ data = [], onOpenUploadModal, onDelete, onEdit, setEditData }) => {
    const [openUploadModal, setOpenUploadModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(10);
    const tableRef = useRef<HTMLTableElement>(null);

    // Filter data based on search query
    const filteredData = useMemo(() => {
        if (!searchQuery) return data;

        return data.filter((request) =>
            Object.values(request).some((value) =>
                value.toString().toLowerCase().includes(searchQuery.toLowerCase())
            )
        );
    }, [data, searchQuery]);

    // Pagination logic
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);

    // Change page
    const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

    // Export to Excel (proper XLSX format)
    const handleExportExcel = () => {
        const headers = ["S/N", "Name", "PFN", "Email"];
        const rows = filteredData.map((issue, index) => [
            index + 1,
            issue.title,
            issue.routeTo,
            // issue.severityType,
            issue.priorityCode,
        ]);

        const worksheet = XLSX.utils.aoa_to_sheet([headers, ...rows]);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Issue Type");
        XLSX.writeFile(workbook, "issuetype.xlsx");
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
            pdf.save('issuetype.pdf');
        } catch (error) {
            console.error('Error generating PDF:', error);
        }
    };

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case "Low":
            case "low":
                return "text-green-600 bg-green-100";
            case "Medium":
            case "medium":
                return "text-yellow-600 bg-yellow-100";
            case "high":
            case "High":
                return "text-red-600 bg-red-100";
            case "Critical":
            case "critical":
                return "text-purple-600 bg-purple-100";
            default:
                return "text-gray-600 bg-gray-100";
        }
    };

    return (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-6">
                <div>
                    <h2 className="text-xl font-semibold text-gray-900">Issue Types</h2>
                    <p className="text-sm text-gray-500">
                        Manage issue types and their routing.
                    </p>
                </div>
            </div>

            {/* Action Buttons and Search */}
            <div className="mb-6 w-full flex flex-col md:flex-row gap-4 md:items-center justify-between">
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
                </div>

                <button
                    className="flex gap-2 items-center justify-center text-xs bg-primary text-white hover:bg-primaryHover py-2 px-4 rounded-lg w-40"
                    onClick={() => { onOpenUploadModal?.(); setEditData?.(null); }}
                >
                    <Plus className="w-3 h-3" />
                    Add Issue Type
                </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table ref={tableRef} id="service-requests-table" className="w-full border-collapse">
                    <thead>
                        <tr className="bg-gray-50">
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                                Issue Type
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                                Route To
                            </th>
                            {/* <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                                Category
                            </th> */}
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                                Priority
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {currentItems.map((issue, index) => (
                            <tr key={issue.issueTypeId} className="hover:bg-gray-50">
                                <td className="px-4 py-4 whitespace-nowrap text-xs text-gray-900">
                                    {issue.title}
                                </td>
                                <td className="px-4 py-4 text-sm text-gray-900">{issue.routeTo}</td>
                                {/* <td className="px-4 py-4 text-sm text-gray-900 ">
                                    <div
                                        className={`px-4 py-1 rounded-full flex justify-center items-center text-xs w-20 ${getPriorityColor(
                                            issue.severityType
                                        )}`}
                                    >
                                        {issue.severityType}
                                    </div>
                                </td> */}
                                <td className="px-4 py-4 text-sm ">
                                    <div
                                        className={`px-4 py-1 rounded-full flex justify-center text-center text-xs w-20 ${getPriorityColor(
                                            issue.priorityCode
                                        )}`}
                                    >
                                        {issue.priorityCode}
                                    </div>
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap text-xs text-gray-900">
                                    <div className="flex items-center gap-2">
                                        <button
                                            className="text-blue-600 hover:text-blue-800 flex items-center gap-1"
                                            onClick={() => { onEdit?.(issue); onOpenUploadModal?.() }}
                                        >
                                            <Edit className="w-4 h-4" />
                                        </button>
                                        <button className="text-red-600 hover:text-red-800 flex items-center gap-1" onClick={() => onDelete?.(issue.issueTypeId)}>
                                            <Trash2 className="w-4 h-4" />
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
                    No results found.
                </div>
            )}
        </div>
    );
};

export default IssueTypeList;