import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { fetchAllProjects } from '../controllers/projectController';
import { AppDispatch } from '../store';
import {
    Box,
    Typography,
    Card,
    CardContent,
    CardActions,
    Button,
    Stack,
    CircularProgress,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Home() {
    const { t } = useTranslation(); // Initialize i18next
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const { projects, loading, error } = useSelector((state: RootState) => state.project);

    useEffect(() => {
        dispatch(fetchAllProjects()); // Fetch projects when component mounts
    }, [dispatch]);

    const handleViewDetails = (projectId: string) => {
        navigate(`/view-project-freelancer/${projectId}`);
    };

    const handleSubmitBid = (projectId: string) => {
        navigate(`/postbid/${projectId}`);
    };

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (error) {
        return (
            <Typography variant="h6" color="error" sx={{ textAlign: 'center', mt: 5 }}>
                {t('loadingError', { error })}
            </Typography>
        );
    }

    return (
        <>
            {/* View All Profiles and Submitted Bids Section */}
            <Box
                display="flex"
                alignItems="center"
                justifyContent="space-between"
                padding="16px"
                sx={{
                    backgroundColor: 'primary.main',
                    color: '#FFF',
                    fontWeight: 'bold',
                    borderRadius: '8px',
                    padding: '12px 10px',
                    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
                }}
            >
                <Button
                    variant="contained"
                    onClick={() => navigate(`/profile-list`)}
                    sx={{
                        backgroundColor: '#FFF',
                        color: 'primary.main',
                        fontWeight: 'bold',
                    }}
                >
                    {t('viewfreelancerprofile')}
                </Button>
                <Button
                    variant="contained"
                    onClick={() => navigate('/retrieve-freelancer-bids')}
                    sx={{
                        backgroundColor: '#FFF',
                        color: 'primary.main',
                        fontWeight: 'bold',
                    }}
                >
                    Submitted Bids
                </Button>
            </Box>

            {/* Project Listings Section */}
            <Box sx={{ maxWidth: 800, mx: 'auto', mt: 5 }}>
                <Typography variant="h4" sx={{ mb: 3, textAlign: 'center' }}>
                    {t('projectListings')}
                </Typography>
                <Stack spacing={3}>
                    {projects.map((project) => (
                        <Card key={project._id} sx={{ boxShadow: 3 }}>
                            <CardContent>
                                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                    <Typography variant="h5" sx={{ flexGrow: 1 }}>
                                        {project.title}
                                    </Typography>
                                </Box>
                                <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
                                    {project.description}
                                </Typography>
                                <Typography variant="body2" sx={{ mt: 1 }}>
                                    {t('budgets', { budget: project.budget })}
                                </Typography>
                                <Typography variant="body2">
                                    {t('deadlines', { deadline: new Date(project.deadline).toLocaleDateString() })}
                                </Typography>
                            </CardContent>
                            <CardActions>
                                <Button onClick={() => handleViewDetails(project._id)} variant="contained" size="small">
                                    {t('viewDetails')}
                                </Button>
                                <Button onClick={() => handleSubmitBid(project._id)} variant="contained" size="small">
                                    {t('submitBid')}
                                </Button>
                            </CardActions>
                        </Card>
                    ))}
                </Stack>
            </Box>
        </>
    );
}
