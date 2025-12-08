import React, { useState } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    TextField,
    Button,
    FormControlLabel,
    Switch,
    Box,
    IconButton,
    InputAdornment,
} from "@mui/material";
import { AdminUserService } from "../../services/Administration/AdminUserService";
import { X, Eye, EyeOff } from "lucide-react";
import { toast } from "react-toastify";

interface ResetPasswordAdminModalProps {
    userId: string | null;
    open: boolean;
    onClose: () => void;
}

const ResetPasswordAdminModal: React.FC<ResetPasswordAdminModalProps> = ({
    userId,
    open,
    onClose,
}) => {
    const [newPassword, setNewPassword] = useState("");
    const [enforceChangePassword, setEnforceChangePassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = async () => {
        if (!newPassword.trim()) {
            alert("Password is required");
            return;
        }

        setLoading(true);

        try {
            await AdminUserService.resetPasswordByAdmin({
                newPassword,
                userId: userId || "",
                enforceChangePassword,
            });

            toast.success("Password reset successfully!");
            onClose();
            setNewPassword("");
            setEnforceChangePassword(false);
        } catch (err: any) {
            console.error(err);
            toast.error(err.response?.data?.message || "Failed to reset password");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>Reset User Password</DialogTitle>

            <X
                className="absolute right-4 top-4 cursor-pointer"
                onClick={onClose}
                size={20}
            />

            <DialogContent>
                <Box display="flex" flexDirection="column" mt={2} gap={3}>
                    
                    {/* PASSWORD FIELD WITH SHOW/HIDE */}
                    <TextField
                        label="New Password"
                        type={showPassword ? "text" : "password"}
                        fullWidth
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                    />

                    <FormControlLabel
                        control={
                            <Switch
                                checked={enforceChangePassword}
                                onChange={(e) =>
                                    setEnforceChangePassword(e.target.checked)
                                }
                            />
                        }
                        label="Enforce password change on next login"
                    />

                    <Button
                        fullWidth
                        variant="contained"
                        disabled={loading}
                        onClick={handleSubmit}
                    >
                        {loading ? "Processing..." : "Reset Password"}
                    </Button>
                </Box>
            </DialogContent>
        </Dialog>
    );
};

export default ResetPasswordAdminModal;
