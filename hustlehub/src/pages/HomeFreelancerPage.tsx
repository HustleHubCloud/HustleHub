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

    const handleSubmitBid = (projectId: string) => {
        // Redirect to the PostBid page with the project ID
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
                Failed to load projects: {error}
            </Typography>
        );
    }

    return (
        <>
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
                                <Button
                                    onClick={() => handleSubmitBid(project._id)}
                                    variant="contained"
                                    size="small"
                                >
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
