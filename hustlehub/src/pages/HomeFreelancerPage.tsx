import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { fetchAllProjects } from '../controllers/projectController'; // Thunk for fetching projects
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

export default function Home() {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const { projects, loading, error } = useSelector((state: RootState) => state.project);

    useEffect(() => {
        dispatch(fetchAllProjects()); // Fetch projects when component mounts
    }, [dispatch]);

    const handleViewDetails = (projectId: string) => {
        // Redirect to the ProjectDetail page with the project ID
        navigate(`/view-project-freelancer/${projectId}`);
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
                Failed to load projects: {error}
            </Typography>
        );
    }

    return (
        <>
            {/* View All Profiles Section */}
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
                    View All Profiles
                </Button>
            </Box>

            {/* Header Section */}
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mt: 2,
                    padding: '16px',
                    borderBottom: '1px solid #ddd',
                }}
            >
                <Typography variant="h5" sx={{ margin: 0 }}>
                    Hello Freelancer
                </Typography>
                <Button
                    variant="contained"
                    color="primary"
                    size="large"
                    sx={{
                        backgroundColor: 'primary.main',
                        color: '#FFF',
                        fontWeight: 'bold',
                        borderRadius: '8px',
                        padding: '12px 16px',
                        boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
                    }}
                    onClick={() => navigate(`/post-profile`)}
                >
                    Create New Profile
                </Button>
            </Box>

            {/* Project Listings Section */}
            <Box sx={{ maxWidth: 800, mx: 'auto', mt: 5 }}>
                <Typography variant="h4" sx={{ mb: 3, textAlign: 'center' }}>
                    Project Listings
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
                                    Budget: ${project.budget}
                                </Typography>
                                <Typography variant="body2">
                                    Deadline: {new Date(project.deadline).toLocaleDateString()}
                                </Typography>
                            </CardContent>
                            <CardActions>
                                <Button onClick={() => handleViewDetails(project._id)} variant="contained" size="small">
                                    View Details
                                </Button>
                                <Button variant="contained" size="small">
                                    Submit Bid
                                </Button>
                            </CardActions>
                        </Card>
                    ))}
                </Stack>
            </Box>
        </>
    );
}
