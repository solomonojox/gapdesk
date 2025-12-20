import React, { useEffect, useState } from 'react';
import {
    Card,
    CardContent,
    CardActions,
    Typography,
    Button,
    Grid,
    Box,
    Chip,
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { RoleAndPermissionsService } from '../services/RoleAndPermissions/permissionService';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRoleFailure, fetchRoleStart, fetchRoleSuccess } from '../Store/Administration/RoleSlice';
import { AppDispatch, RootState } from '../Store/store';
import { useNavigate } from 'react-router-dom';

type SupportTeam = {
    id: string;
    name: string;
    description: string;
    normalizedName: string;
    concurrencyStamp: string | null;
};

// type SupportTeamComponentProps = {
//     data: SupportTeam[];
//     onViewDetails?: (item: SupportTeam) => void;
// };

const SupportTeamComponent: React.FC = () => {
    const navigate = useNavigate();
    const onViewDetails = (item: SupportTeam) => {
        navigate('/support-team/details', { state: { roleId: item.id, roleName: item.name } });
    };

    const dispatch = useDispatch<AppDispatch>();
    // Redux state
    const data = useSelector((state: RootState) => state.getRoles).recordData;
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchRoles();
    }, [dispatch]);

    const fetchRoles = async () => {
        setLoading(true);
        dispatch(fetchRoleStart());
        try {
            const allRoles: SupportTeam[] = await RoleAndPermissionsService.getAllRoles();
            dispatch(fetchRoleSuccess(allRoles));
        } catch (error: any) {
            console.log('Error fetching content:', error);
            dispatch(fetchRoleFailure(error.message));
        } finally {
            setLoading(false);
        }
    }

    return (
        <Box sx={{ p: 3 }}>
            <Grid container spacing={3}>
                {data.map((item) => (
                    <Grid item xs={12} sm={6} md={4} key={item.id}>
                        <Card
                            elevation={4}
                            sx={{
                                borderRadius: 3,
                                boxShadow: 1,
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                transition: '0.3s',
                                '&:hover': {
                                    // transform: 'translateY(-4px)',
                                    boxShadow: 8,
                                },
                            }}
                        >
                            <CardContent sx={{ flexGrow: 1 }}>
                                <Typography variant="h6" fontWeight={600} gutterBottom>
                                    {item.name}
                                </Typography>

                                <Typography variant="body2" color="text.secondary" mb={2}>
                                    {item.description}
                                </Typography>

                                <Chip
                                    label={item.normalizedName}
                                    size="small"
                                    color="primary"
                                    variant="outlined"
                                />
                            </CardContent>

                            <CardActions sx={{ p: 2 }}>
                                <Button
                                    fullWidth
                                    variant="contained"
                                    startIcon={<VisibilityIcon />}
                                    onClick={() => onViewDetails?.(item)}
                                >
                                    View Details
                                </Button>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default SupportTeamComponent;