import React, { useState, useEffect } from 'react';
import { TextField, Button, Box, Typography, Stack, Snackbar, Alert } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import axios from 'axios';
import { useTranslation } from 'react-i18next';

const PostBid: React.FC = () => {
    const { projectId } = useParams<{ projectId: string }>();
    const navigate = useNavigate();
    const loggedInUser = useSelector((state: RootState) => state.auth); // Fetch logged-in user details
    const freelancerName = loggedInUser.name; // Extract Freelancer Name

    const { t } = useTranslation(); // Hook to get translations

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

        if (!projectId || !freelancerName) {
            setSnackbar({
                open: true,
                message: t('projectError'),
                severity: 'error',
            });
            return;
        }

        const payload = {
            freelancerId: freelancerName, // Post the freelancer name instead of ID
            bidAmount: Number(bidAmount),
            deliveryTime: Number(deliveryTime),
        };

        try {
            await axios.post(`http://localhost:5000/api/bids/projects/${projectId}`, payload);

            setSnackbar({
                open: true,
                message: t('successMessage'),
                severity: 'success',
            });

            handleClear();
        } catch (error) {
            console.error('Error submitting bid:', error);

            setSnackbar({
                open: true,
                message: t('errorMessage'),
                severity: 'error',
            });
        }
    };

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    const handleBack = () => {
        navigate(-1); // Navigate back to the previous page
    };

    return (
        <Box sx={{ maxWidth: 600, mx: 'auto', mt: 5, p: 3, boxShadow: 3, borderRadius: 2 }}>
            <Typography variant="h4" sx={{ mb: 2, textAlign: 'center' }}>
                {t('submitBid')}
            </Typography>
            <form onSubmit={handleSubmit}>
                <Stack spacing={2}>
                    {/* Display Project Name */}
                    <TextField label={t('projectName')} value={projectName} fullWidth disabled />

                    {/* Display Freelancer Name */}
                    <TextField label={t('freelancerName')} value={freelancerName} fullWidth disabled />

                    <TextField
                        label={t('bidAmount')}
                        name="bidAmount"
                        type="text"
                        value={formData.bidAmount}
                        onChange={handleChange}
                        fullWidth
                        required
                        disabled={isBidSubmitted} // Disable after bid is submitted
                    />
                    <TextField
                        label={t('deliveryTime')}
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
                            {t('clear')}
                        </Button>
                        <Button
                            type="submit"
                            variant="contained"
                            color="primary"
                            size="large"
                            fullWidth
                        >
                            {t('submitBid')}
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
                    {t('back')}
                </Button>
            </Box>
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
