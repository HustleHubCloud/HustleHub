import React, { useState } from 'react';
import { TextField, Button, Box, Typography, Stack, Snackbar, Alert, AlertColor } from '@mui/material';
import axios from 'axios';

const PostBid: React.FC = () => {
    const [formData, setFormData] = useState({
        projectId: '', // Passed in the URL
        freelancerId: '', // New field for the request body
        bidAmount: '',
        deliveryTime: '',
    });

    const [snackbar, setSnackbar] = useState<{
        open: boolean;
        message: string;
        severity: AlertColor;
    }>({
        open: false,
        message: '',
        severity: 'success',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        // Restrict numeric fields to numeric values only
        if (name === 'bidAmount' || name === 'deliveryTime') {
            if (!/^\d*$/.test(value)) return; // Prevent invalid input
        }

        setFormData({ ...formData, [name]: value });
    };

    const handleClear = () => {
        setFormData({
            projectId: '',
            freelancerId: '',
            bidAmount: '',
            deliveryTime: '',
        });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const { projectId, freelancerId, bidAmount, deliveryTime } = formData;

        // Ensure required fields are provided
        if (!projectId || !freelancerId) {
            setSnackbar({
                open: true,
                message: 'Project ID and Freelancer ID are required.',
                severity: 'error',
            });
            return;
        }

        const payload = {
            freelancerId, // Add freelancerId to the request body
            bidAmount: Number(bidAmount),
            deliveryTime: Number(deliveryTime),
        };

        try {
            await axios.post(`http://localhost:5001/api/bids/projects/${projectId}`, payload); // Correct API endpoint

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

    return (
        <Box sx={{ maxWidth: 600, mx: 'auto', mt: 5, p: 3, boxShadow: 3, borderRadius: 2 }}>
            <Typography variant="h4" sx={{ mb: 2, textAlign: 'center' }}>
                Submit Bid
            </Typography>
            <form onSubmit={handleSubmit}>
                <Stack spacing={2}>
                    <TextField
                        label="Project ID"
                        name="projectId"
                        value={formData.projectId}
                        onChange={handleChange}
                        fullWidth
                        required
                    />
                    <TextField
                        label="Freelancer ID"
                        name="freelancerId"
                        value={formData.freelancerId}
                        onChange={handleChange}
                        fullWidth
                        required
                    />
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
