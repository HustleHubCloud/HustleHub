import React, { useState, useEffect } from 'react';
import { TextField, Button, Box, Typography, Stack, Snackbar, Alert } from '@mui/material';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import axios from 'axios';

const PostBid: React.FC = () => {
    const { projectId } = useParams<{ projectId: string }>();
    const loggedInUser = useSelector((state: RootState) => state.auth); // Fetch logged-in user details
    const freelancerName = loggedInUser.name; // Extract Freelancer Name

    const [formData, setFormData] = useState({
        bidAmount: '',
        deliveryTime: '',
    });

    const [projectName, setProjectName] = useState<string>('Loading...');
    const [snackbar, setSnackbar] = useState<{
        open: boolean;
        message: string;
        severity: 'success' | 'error';
    }>({
        open: false,
        message: '',
        severity: 'success',
    });

    useEffect(() => {
        const fetchProjectDetails = async () => {
            if (projectId) {
                try {
                    const response = await axios.get(`http://localhost:5000/api/projects/${projectId}`);
                    setProjectName(response.data.title || 'Unknown Project');
                } catch (err: any) {
                    console.error('Error fetching project details:', {
                        message: err.message,
                        response: err.response?.data || 'No response from server',
                    });
                    setProjectName('Error loading project name');
                }
            }
        };

        fetchProjectDetails();
    }, [projectId]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        if (name === 'bidAmount' || name === 'deliveryTime') {
            if (!/^\d*$/.test(value)) return; // Ensure only numeric input
        }

        setFormData({ ...formData, [name]: value });
    };

    const handleClear = () => {
        setFormData({
            bidAmount: '',
            deliveryTime: '',
        });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const { bidAmount, deliveryTime } = formData;

        if (!projectId || !freelancerName) {
            setSnackbar({
                open: true,
                message: 'Project ID and Freelancer Name are required.',
                severity: 'error',
            });
            return;
        }

        const payload = {
            freelancerId: freelancerName, // Keep the key as "freelancerId" but send the freelancer name as its value
            bidAmount: Number(bidAmount),
            deliveryTime: Number(deliveryTime),
        };

        try {
            await axios.post(`http://localhost:5000/api/bids/projects/${projectId}`, payload);

            setSnackbar({
                open: true,
                message: 'Bid submitted successfully!',
                severity: 'success',
            });

            handleClear();
        } catch (error) {
            console.error('Error submitting bid:', error);

            setSnackbar({
                open: true,
                message: 'Failed to submit bid. Please try again.',
                severity: 'error',
            });
        }
    };

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    const handleBack = () => {
        window.history.back();
    };

    return (
        <Box sx={{ maxWidth: 600, mx: 'auto', mt: 5, p: 3, boxShadow: 3, borderRadius: 2 }}>
            <Typography variant="h4" sx={{ mb: 2, textAlign: 'center' }}>
                Submit Bid
            </Typography>
            <form onSubmit={handleSubmit}>
                <Stack spacing={2}>
                    {/* Display Project Name */}
                    <TextField label="Project Name" value={projectName} fullWidth disabled />

                    {/* Display Freelancer Name */}
                    <TextField label="Freelancer Name" value={freelancerName} fullWidth disabled />

                    <TextField
                        label="Bid Amount"
                        name="bidAmount"
                        type="text"
                        value={formData.bidAmount}
                        onChange={handleChange}
                        fullWidth
                        required
                    />
                    <TextField
                        label="Delivery Time (Days)"
                        name="deliveryTime"
                        type="text"
                        value={formData.deliveryTime}
                        onChange={handleChange}
                        fullWidth
                        required
                    />
                    <Stack direction="row" spacing={2}>
                        <Button
                            type="button"
                            variant="outlined"
                            color="secondary"
                            size="large"
                            fullWidth
                            onClick={handleClear}
                        >
                            Clear
                        </Button>
                        <Button
                            type="submit"
                            variant="contained"
                            color="primary"
                            size="large"
                            fullWidth
                        >
                            Submit
                        </Button>
                    </Stack>
                </Stack>
            </form>
            <Box sx={{ mt: 3, textAlign: 'center' }}>
                <Button
                    variant="contained" // Match Submit button style
                    color="primary" // Match Submit button color
                    size="large"
                    fullWidth
                    onClick={handleBack}
                >
                    Back
                </Button>
            </Box>
            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={handleSnackbarClose}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert onClose={handleSnackbarClose} severity={snackbar.severity} sx={{ width: '100%' }}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
};

export default PostBid;
