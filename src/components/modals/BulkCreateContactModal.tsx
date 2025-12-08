import React, { useState } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Box,
    Typography,
    IconButton,
} from "@mui/material";
import { X } from "lucide-react";
// Example service import — change to your own service file
import { AdminUserService } from "../../services/Administration/AdminUserService";

interface BulkCreateContactModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const BulkCreateContactModal: React.FC<BulkCreateContactModalProps> = ({
    isOpen,
    onClose,
}) => {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);

    const allowedTypes = [
        "text/csv",
        "application/vnd.ms-excel",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ];

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;

        if (file && !allowedTypes.includes(file.type)) {
            alert("Only CSV or Excel files are allowed!");
            setSelectedFile(null);
            return;
        }

        setSelectedFile(file);
    };

    const handleUpload = async () => {
        if (!selectedFile) {
            alert("Please select a file first.");
            return;
        }

        setLoading(true);

        try {
            const formData = new FormData();
            formData.append("file", selectedFile);

            await AdminUserService.import(formData);

            alert("Contacts uploaded successfully.");
            setSelectedFile(null);
            onClose();
        } catch (err: any) {
            console.error(err);
            alert(err.response?.data?.message || "Failed to upload contacts");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={isOpen} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>
                Upload Contacts in Bulk
                <IconButton
                    onClick={onClose}
                    sx={{ position: "absolute", right: 12, top: 12 }}
                >
                    <X size={20} />
                </IconButton>
            </DialogTitle>

            <DialogContent>
                <Box display="flex" flexDirection="column" gap={3} mt={2}>
                    <Typography variant="body1">
                        Upload a CSV or Excel file to create multiple contacts at once.
                    </Typography>

                    <Button variant="outlined" component="label">
                        Choose File
                        <input
                            type="file"
                            accept=".csv, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                            hidden
                            onChange={handleFileChange}
                        />
                    </Button>

                    {selectedFile && (
                        <Typography variant="body2">
                            Selected: <strong>{selectedFile.name}</strong>
                        </Typography>
                    )}
                </Box>
            </DialogContent>

            <DialogActions sx={{ px: 3, pb: 2 }}>
                <Button onClick={onClose} color="inherit">
                    Cancel
                </Button>

                <Button
                    variant="contained"
                    disabled={loading || !selectedFile}
                    onClick={handleUpload}
                >
                    {loading ? "Uploading..." : "Upload"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default BulkCreateContactModal;