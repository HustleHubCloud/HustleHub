// src/components/ProjectDetail.tsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchProjectById } from '../controllers/projectController'; // Thunk for fetching a single project
import { RootState } from '../store';
import { AppDispatch } from '../store';
import {
    Box,
    Typography,
    CircularProgress,
    Card,
    CardContent,
    Button,
} from '@mui/material';

const ProjectDetail: React.FC = () => {
    const { projectId } = useParams<{ projectId: string }>(); // Get the project ID from URL
    const dispatch = useDispatch<AppDispatch>();
    const { project, loading, error } = useSelector((state: RootState) => state.project);
    const navigate = useNavigate();

    useEffect(() => {
        if (projectId) {
            dispatch(fetchProjectById(projectId)); // Fetch project by ID
        }
    }, [dispatch, projectId]);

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
                Failed to load project details: {error}
            </Typography>
        );
    }

    if (!project) {
        return (
            <Typography variant="h6" color="textSecondary" sx={{ textAlign: 'center', mt: 5 }}>
                Project not found
            </Typography>
        );
    }

    return (
        <Box sx={{ maxWidth: 800, mx: 'auto', mt: 5 }}>
            <Card sx={{ boxShadow: 3 }}>
                <CardContent>
                    <Typography variant="h4" sx={{ mb: 3 }}>
                        {project.title}
                    </Typography>
                    <Typography variant="body1" color="textSecondary" sx={{ mb: 2 }}>
                        {project.description}
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 1 }}>
                        <strong>Budget:</strong> ${project.budget}
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 1 }}>
                        <strong>Deadline:</strong> {new Date(project.deadline).toLocaleDateString()}
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 1 }}>
                        <strong>Status:</strong> {project.status}
                    </Typography>
                    <Typography variant="body2">
                        <strong>Days To Complete:</strong> {project.daysToComplete}
                    </Typography>
                    <Typography variant="body2">
                        <strong> Tags:</strong> {project.tags}
                    </Typography>
                    <Typography variant="body2">
                        <strong> Category:</strong> {project.category}
                    </Typography>
                    <Typography variant="body2">
                        <strong> PostedAt:</strong> {project.postedAt}
                    </Typography>
                    <Typography variant="body2">
                        <strong> Current Bid Count:</strong> {project.currentBidCount}
                    </Typography>
                    <Typography variant="body2">
                        <strong> Minimum Bid:</strong> {project.minimumBid}
                    </Typography>
                    <Typography variant="body2">
                        <strong> Average Bid:</strong> {project.averageBid}
                    </Typography>
                    <Button onClick={() => navigate('/bid')} variant="contained"
                        color="primary"
                        size="large"
                    >
                        View Bids
                    </Button>
                </CardContent>
            </Card>
        </Box>
    );
};

export default ProjectDetail;
