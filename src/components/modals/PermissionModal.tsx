import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
  Box,
  Chip,
  Divider,
  Paper
} from '@mui/material';
import { CheckCircle, Cancel } from '@mui/icons-material';
import Spinner from '../../ui/Spinner';

// Define the interface for a permission object
interface Permission {
  roleId: string;
  claimType: string;
  claimValue: string;
  description: string;
  group: string;
  isAssignedToRole: boolean;
}

// Define the props interface for the component
interface PermissionModalProps {
  open: boolean;
  onClose: () => void;
  permissions?: Permission[];
  isLoading?: boolean;
}

// Type for grouped permissions
type GroupedPermissions = Record<string, Permission[]>;

const PermissionModal: React.FC<PermissionModalProps> = ({ 
  open, 
  onClose, 
  permissions = [] ,
  isLoading = false
}) => {
  // Group permissions by their group with proper typing
  const groupedPermissions: GroupedPermissions = permissions.reduce((acc: GroupedPermissions, permission: Permission) => {
    const group = permission.group || 'Other';
    if (!acc[group]) {
      acc[group] = [];
    }
    acc[group].push(permission);
    return acc;
  }, {});

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      scroll="paper"
    >
      <DialogTitle>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" component="h2">
            Role Permissions
          </Typography>
          <Chip 
            label={`${permissions.length} permissions`} 
            color="primary" 
            variant="outlined" 
            size="small"
          />
        </Box>
      </DialogTitle>
      
      <DialogContent dividers>
        {Object.keys(groupedPermissions).length === 0 ? (
          <Typography color="textSecondary" align="center">
            No permissions assigned to this role.
          </Typography>
        ) : (
          Object.entries(groupedPermissions).map(([group, groupPermissions]) => (
            <Paper 
              key={group} 
              variant="outlined" 
              sx={{ mb: 2, p: 0 }}
            >
              <Box sx={{ p: 2, backgroundColor: 'grey.50' }}>
                <Typography variant="subtitle1" fontWeight="bold" color="primary">
                  {group}
                </Typography>
                <Typography variant="caption" color="textSecondary">
                  {groupPermissions.length} permission(s)
                </Typography>
              </Box>
              
              <Divider />
              
              <List dense>
                {groupPermissions.map((permission: Permission, index: number) => (
                  <React.Fragment key={permission.claimValue}>
                    <ListItem>
                      <ListItemIcon>
                        {permission.isAssignedToRole ? (
                          <CheckCircle color="success" />
                        ) : (
                          <Cancel color="error" />
                        )}
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Typography variant="body2" fontWeight="medium">
                            {permission.description}
                          </Typography>
                        }
                        secondary={
                          <Typography variant="caption" color="textSecondary">
                            {permission.claimValue}
                          </Typography>
                        }
                      />
                    </ListItem>
                    {index < groupPermissions.length - 1 && <Divider variant="inset" component="li" />}
                  </React.Fragment>
                ))}
              </List>
            </Paper>
          ))
        )}
      </DialogContent>
      
      <DialogActions>
        <Button onClick={onClose} color="primary">
          Close
        </Button>
      </DialogActions>

      {isLoading && <Spinner />}
    </Dialog>
  );
};

export default PermissionModal;