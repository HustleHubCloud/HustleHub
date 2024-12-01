// src/components/ProjectListing.tsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { deleteProjectById, fetchProjects } from '../controllers/projectController'; // Thunk for fetching projects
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
    IconButton,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import PaymentIcon from '@mui/icons-material/Payment'; // Import Payment Icon
import { useNavigate } from 'react-router-dom';
const ProjectListing: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { projects, loading, error } = useSelector((state: RootState) => state.project);
    const navigate = useNavigate(); // Initialize navigate hook

    useEffect(() => {
        dispatch(fetchProjects()); // Fetch projects when component mounts
    }, [dispatch]);

    const handleEdit = (project: any) => {
        // Handle the edit action
        console.log(`Edit project with ID: ${project._id}`);
        navigate(`/edit-project/${project._id}`, { state: project });
    };

    const handleDelete = (projectId: string) => {
        // Handle the delete action
        if (window.confirm('Are you sure you want to delete this project?')) {
            dispatch(deleteProjectById(projectId));
        }
    };

    const handleViewDetails = (projectId: string) => {
        // Redirect to the ProjectDetail page with the project ID
        navigate(`/view-project/${projectId}`);
    };

    //remove this if error
    const handlePayment = (project: any) => {
        // Pass project details via state when navigating to payment page
        navigate(`/payment/${project._id}`, { state: { project } });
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
                                <Box>
                                    <IconButton onClick={() => handleEdit(project)} key={project._id} color="primary" sx={{ mr: 1 }}>
                                        <EditIcon />
                                    </IconButton>
                                    <IconButton onClick={() => handleDelete(project._id)} color="error">
                                        <DeleteIcon />
                                    </IconButton>
                                </Box>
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
                            <Typography variant="body2">
                                Status: {project.status}
                            </Typography>
                        </CardContent>
                        <CardActions>
                            <Button onClick={() => handleViewDetails(project._id)} variant="contained" size="small">
                                View Details
                            </Button>
                            <Button onClick={() => navigate(`/bids/projects/${project._id}`)} variant="contained"
                                color="primary"
                                size="small"
                            >
                                View Bids
                            </Button>
                            {project.status === 'completed' && (
                                <Button
                                    variant="contained"
                                    color="success"
                                    size="small"
                                    startIcon={<PaymentIcon />}
                                 //   onClick={() => navigate(`/payment/${project._id}`)}
                                 onClick={() => handlePayment(project)}
                                >
                                    Make Payment
                                </Button>
                            )}
                        </CardActions>
                    </Card>
                ))}
            </Stack>
        </Box>
    );
};

export default ProjectListing;
