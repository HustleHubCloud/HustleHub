import React, { useState, useEffect } from 'react';
import { TextField, Button, Box, Typography, Stack, Snackbar, Alert } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import axios from 'axios';

const PostBid: React.FC = () => {
    const { projectId } = useParams<{ projectId: string }>();
    const navigate = useNavigate();
    const loggedInUser = useSelector((state: RootState) => state.auth); // Fetch logged-in user details
    const freelancerName = loggedInUser.name; // Extract Freelancer Name

    const [formData, setFormData] = useState({
        bidAmount: '',
        deliveryTime: '',
    });

    const [projectName, setProjectName] = useState<string>('Loading...');
    const [isBidSubmitted, setIsBidSubmitted] = useState<boolean>(false); // Track if bid is submitted
    const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({
        open: false,
        message: '',
        severity: 'success',
    });

    useEffect(() => {
        const fetchProjectDetails = async () => {
            try {
                const projectResponse = await axios.get(`http://localhost:5000/api/projects/${projectId}`);
                setProjectName(projectResponse.data.title || 'Unknown Project');

                // Check if a bid already exists for this project by the freelancer
                const bidResponse = await axios.get(
                    `http://localhost:5000/api/bids/${freelancerName}/projects/${projectId}`
                );
                if (bidResponse.data) {
                    setIsBidSubmitted(true); // Bid already exists
                    setSnackbar({
                        open: true,
                        message: 'Bid already submitted for this project.',
                        severity: 'error',
                    });
                }
            } catch (err: any) {
                if (err.response?.status === 404) {
                    setIsBidSubmitted(false); // No bid found
                } else {
                    console.error('Error:', err);
                }
            }
        };

        fetchProjectDetails();
    }, [projectId, freelancerName]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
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

        const payload = {
            freelancerId: freelancerName, // Post the freelancer name instead of ID
            bidAmount: Number(bidAmount),
            deliveryTime: Number(deliveryTime),
        };

        try {
            await axios.post(`http://localhost:5000/api/bids/projects/${projectId}`, payload);
            setIsBidSubmitted(true); // Disable the button after successful submission
            setSnackbar({ open: true, message: 'Bid submitted successfully!', severity: 'success' });

            // Clear and disable the form fields
            setFormData({
                bidAmount: '',
                deliveryTime: '',
            });
        } catch (error) {
            console.error('Error submitting bid:', error);
            setSnackbar({ open: true, message: 'Failed to submit bid. Please try again.', severity: 'error' });
        }
    };

    const handleBack = () => {
        navigate(-1); // Navigate back to the previous page
    };

    return (
        <Box sx={{ maxWidth: 600, mx: 'auto', mt: 5, p: 3, boxShadow: 3, borderRadius: 2 }}>
            <Typography variant="h4" sx={{ mb: 2, textAlign: 'center' }}>
                Submit Bid
            </Typography>
            <form onSubmit={handleSubmit}>
                <Stack spacing={2}>
                    <TextField label="Project Name" value={projectName} fullWidth disabled />
                    <TextField
                        label="Bid Amount"
                        name="bidAmount"
                        type="text"
                        value={formData.bidAmount}
                        onChange={handleChange}
                        fullWidth
                        required
                        disabled={isBidSubmitted} // Disable after bid is submitted
                    />
                    <TextField
                        label="Delivery Time (Days)"
                        name="deliveryTime"
                        type="text"
                        value={formData.deliveryTime}
                        onChange={handleChange}
                        fullWidth
                        required
                        disabled={isBidSubmitted} // Disable after bid is submitted
                    />
                    <Stack direction="row" spacing={2}>
                        <Button
                            type="submit"
                            variant="contained"
                            color="primary"
                            fullWidth
                            disabled={isBidSubmitted} // Disable if bid already submitted
                        >
                            {isBidSubmitted ? 'Bid Submitted' : 'Submit Bid'}
                        </Button>
                        <Button
                            type="button"
                            variant="outlined"
                            color="secondary"
                            fullWidth
                            onClick={handleClear}
                            disabled={isBidSubmitted} // Disable if bid already submitted
                        >
                            Clear
                        </Button>
                    </Stack>
                    <Button
                        type="button"
                        variant="contained"
                        color="primary" // Match Submit button style
                        fullWidth
                        onClick={handleBack}
                    >
                        Back
                    </Button>
                </Stack>
            </form>
            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }} // Set position to bottom center
            >
                <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
            </Snackbar>
        </Box>
    );
};

export default PostBid;
