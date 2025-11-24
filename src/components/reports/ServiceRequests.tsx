import React, { useState, useMemo } from 'react';
import { Search, Copy, Download, FileText, Printer, Check } from 'lucide-react';

interface ServiceRequest {
    id: string;
    issueNum: string;
    title: string;
    category: string;
    from: string;
    takenBy: string;
    status: 'Completed' | 'In Progress' | 'Pending';
    date: string;
    responseTime: string;
}

interface ServiceRequestsProps {
    data?: ServiceRequest[];
}

const ServiceRequests: React.FC<ServiceRequestsProps> = ({
    data = [
        {
            id: '1',
            issueNum: 'REQ001',
            title: 'Password Reset Request',
            category: 'IT Support',
            from: 'John Doe',
            takenBy: 'Admin1',
            status: 'Completed',
            date: '2024-01-15',
            responseTime: '2h 30m'
        },
        {
            id: '2',
            issueNum: 'REQ002',
            title: 'Equipment Request',
            category: 'Operations',
            from: 'Jane Smith',
            takenBy: 'Admin2',
            status: 'In Progress',
            date: '2024-01-14',
            responseTime: '1h 45m'
        },
        {
            id: '3',
            issueNum: 'REQ003',
            title: 'Leave Application',
            category: 'HR',
            from: 'Bob Johnson',
            takenBy: 'Admin1',
            status: 'Pending',
            date: '2024-01-13',
            responseTime: '30m'
        }
    ]
}) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [copiedText, setCopiedText] = useState<string>('');

    // Filter data based on search query
    const filteredData = useMemo(() => {
        if (!searchQuery) return data;

        return data.filter(request =>
            Object.values(request).some(value =>
                value.toString().toLowerCase().includes(searchQuery.toLowerCase())
            )
        );
    }, [data, searchQuery]);

    // Get status styling
    const getStatusStyling = (status: string) => {
        switch (status) {
            case 'Completed':
                return 'bg-green-100 text-green-800 border-green-200';
            case 'In Progress':
                return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'Pending':
                return 'bg-red-100 text-red-800 border-red-200';
            default:
                return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    // Copy table data to clipboard
    const handleCopy = async () => {
        const headers = ['S/N', 'Issue Num', 'Title', 'Category', 'From', 'Taken By', 'Status', 'Date', 'Response Time'];
        const rows = filteredData.map((request, index) => [
            (index + 1).toString(),
            request.issueNum,
            request.title,
            request.category,
            request.from,
            request.takenBy,
            request.status,
            request.date,
            request.responseTime
        ]);

        const tableText = [headers, ...rows].map(row => row.join('\t')).join('\n');

        try {
            await navigator.clipboard.writeText(tableText);
            setCopiedText('Copied!');
            setTimeout(() => setCopiedText(''), 2000);
        } catch (err) {
            console.error('Failed to copy text: ', err);
        }
    };

    // Export to CSV
    const handleExportCSV = () => {
        const headers = ['S/N', 'Issue Num', 'Title', 'Category', 'From', 'Taken By', 'Status', 'Date', 'Response Time'];
        const rows = filteredData.map((request, index) => [
            (index + 1).toString(),
            request.issueNum,
            request.title,
            request.category,
            request.from,
            request.takenBy,
            request.status,
            request.date,
            request.responseTime
        ]);

        const csvContent = [headers, ...rows].map(row =>
            row.map(field => `"${field}"`).join(',')
        ).join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'service-requests.csv';
        a.click();
        window.URL.revokeObjectURL(url);
    };

    // Export to Excel (CSV format with .xlsx extension)
    const handleExportExcel = () => {
        const headers = ['S/N', 'Issue Num', 'Title', 'Category', 'From', 'Taken By', 'Status', 'Date', 'Response Time'];
        const rows = filteredData.map((request, index) => [
            (index + 1).toString(),
            request.issueNum,
            request.title,
            request.category,
            request.from,
            request.takenBy,
            request.status,
            request.date,
            request.responseTime
        ]);

        const csvContent = [headers, ...rows].map(row =>
            row.map(field => `"${field}"`).join(',')
        ).join('\n');

        const blob = new Blob([csvContent], { type: 'application/vnd.ms-excel' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'service-requests.xlsx';
        a.click();
        window.URL.revokeObjectURL(url);
    };

    // Export to PDF (basic implementation)
    const handleExportPDF = () => {
        const printContent = document.getElementById('service-requests-table')?.outerHTML || '';
        const printWindow = window.open('', '_blank');
        if (printWindow) {
            printWindow.document.write(`
        <html>
          <head>
            <title>Service Requests</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; }
              table { width: 100%; border-collapse: collapse; }
              th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
              th { background-color: #f5f5f5; }
              .status-badge { padding: 2px 8px; border-radius: 12px; font-size: 12px; }
              .status-completed { background-color: #dcfce7; color: #166534; }
              .status-progress { background-color: #fef3c7; color: #92400e; }
              .status-pending { background-color: #fee2e2; color: #991b1b; }
            </style>
          </head>
          <body>
            <h1>Service Requests</h1>
            ${printContent}
            <script>window.print(); window.close();</script>
          </body>
        </html>
      `);
        }
    };

    // Print table
    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row gap-4 items center justify-between mb-6">
                <div >
                    <h2 className="text-xl font-semibold text-gray-900">
                        Service Requests
                    </h2>
                    <p className="text-sm text-gray-500">
                        Manage and track all service requests
                    </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-2">
                    <button
                        onClick={handleCopy}
                        className="flex items-center gap-1 px-3 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    >
                        {copiedText ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                        {copiedText || 'Copy'}
                    </button>

                    <button
                        onClick={handleExportCSV}
                        className="flex items-center gap-1 px-3 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    >
                        <FileText className="h-4 w-4" />
                        CSV
                    </button>

                    <button
                        onClick={handleExportExcel}
                        className="flex items-center gap-1 px-3 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    >
                        <Download className="h-4 w-4" />
                        Excel
                    </button>

                    <button
                        onClick={handleExportPDF}
                        className="flex items-center gap-1 px-3 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    >
                        <FileText className="h-4 w-4" />
                        PDF
                    </button>

                    <button
                        onClick={handlePrint}
                        className="flex items-center gap-1 px-3 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    >
                        <Printer className="h-4 w-4" />
                        Print
                    </button>
                </div>
            </div>

            {/* Action Buttons and Search */}
            <div className="mb-6 w-full">
                {/* Search */}
                <div className="relative w-full">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search requests..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary w-full"
                    />
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table id="service-requests-table" className="w-full border-collapse">
                    <thead>
                        <tr className="bg-gray-50">
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                                S/N
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                                Issue Num
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                                Title
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                                Category
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                                From
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                                Taken By
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                                Status
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                                Date
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                                Response Time
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {filteredData.map((request, index) => (
                            <tr key={request.id} className="hover:bg-gray-50">
                                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                                    {index + 1}
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                                    {request.issueNum}
                                </td>
                                <td className="px-4 py-4 text-sm text-gray-900">
                                    {request.title}
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                                    {request.category}
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                                    {request.from}
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                                    {request.takenBy}
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap">
                                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getStatusStyling(request.status)}`}>
                                        {request.status}
                                    </span>
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                                    {request.date}
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                                    {request.responseTime}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* No results message */}
            {filteredData.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                    No service requests found matching your search.
                </div>
            )}
        </div>
    );
};

export default ServiceRequests;