import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Box,
    CircularProgress,
    Select,
    MenuItem,
    Snackbar,
    Alert,
    Button,
} from '@mui/material';
import axios from 'axios';

type Bid = {
    bidId: string; // Unique bid identifier provided by the API
    freelancerId: string;
    bidAmount: number;
    deliveryTime: number;
    status: string;
};

const ListAllBids: React.FC = () => {
    const { projectId } = useParams<{ projectId: string }>();
    const [bids, setBids] = useState<Bid[]>([]);
    const [projectName, setProjectName] = useState<string>('Loading...');
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({
        open: false,
        message: '',
        severity: 'success',
    });

    useEffect(() => {
        const fetchProjectDetails = async () => {
            if (!projectId) {
                setError('Project ID is missing. Unable to fetch project details.');
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setError(null);

                // Fetch project name
                const projectResponse = await axios.get(`http://localhost:5000/api/projects/${projectId}`);
                setProjectName(projectResponse.data.title || 'Unknown Project');

                // Fetch bids for the project
                const bidsResponse = await axios.get(`http://localhost:5000/api/bids/projects/${projectId}`);

                setBids(bidsResponse.data); // This will set an empty array if no bids are found
                setLoading(false);
            } catch (err: any) {
                console.error('Error fetching data:', {
                    message: err.message,
                    response: err.response?.data || 'No response from server',
                });

                // Check for 404 status code and handle no bids scenario
                if (err.response?.status === 404) {
                    setBids([]); // No bids submitted, handle gracefully
                    setLoading(false);
                } else {
                    setError('Failed to fetch project details or bids. Please try again later.');
                    setLoading(false);
                }
            }
        };

        fetchProjectDetails();
    }, [projectId]);

    const handleStatusChange = async (bidId: string, newStatus: string) => {
        try {
            const response = await axios.put(`http://localhost:5000/api/bids/${bidId}/status`, { status: newStatus });
            setBids((prevBids) =>
                prevBids.map((bid) =>
                    bid.bidId === bidId ? { ...bid, status: response.data.status } : bid
                )
            );
            setSnackbar({
                open: true,
                message: `Status updated to ${newStatus}`,
                severity: 'success',
            });
        } catch (err: any) {
            console.error('Error updating status:', {
                message: err.message,
                response: err.response?.data || 'No response from server',
            });
            setSnackbar({
                open: true,
                message: 'Failed to update status. Please try again.',
                severity: 'error',
            });
        }
    };

    const handleCloseSnackbar = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    const handleBack = () => {
        window.history.back(); // Navigate to the previous page
    };

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
                <CircularProgress />
            </Box>
        );
    }

    if (error) {
        return (
            <Box sx={{ textAlign: 'center', mt: 5 }}>
                <Typography variant="h6" color="error">
                    {error}
                </Typography>
            </Box>
        );
    }

    return (
        <Box sx={{ maxWidth: 800, mx: 'auto', mt: 5, p: 3 }}>
            {bids.length === 0 ? (
                <Typography variant="h6" sx={{ textAlign: 'center' }}>
                    No bids submitted for this project.
                </Typography>
            ) : (
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Freelancer Name</TableCell>
                                <TableCell align="right">Bid Amount ($)</TableCell>
                                <TableCell align="right">Delivery Time (Days)</TableCell>
                                <TableCell align="center">Status</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {bids.map((bid) => (
                                <TableRow key={bid.bidId}>
                                    <TableCell>{bid.freelancerId}</TableCell>
                                    <TableCell align="right">{bid.bidAmount}</TableCell>
                                    <TableCell align="right">{bid.deliveryTime}</TableCell>
                                    <TableCell align="center">
                                        <Select
                                            value={bid.status}
                                            onChange={(e) => handleStatusChange(bid.bidId, e.target.value)}
                                            disabled={bid.status !== 'pending'} // Disable if status is accepted/rejected
                                            sx={{
                                                height: '30px',
                                                fontSize: '14px',
                                            }}
                                            MenuProps={{
                                                PaperProps: {
                                                    sx: {
                                                        maxHeight: '200px',
                                                    },
                                                },
                                            }}
                                        >
                                            <MenuItem value="pending">Pending</MenuItem>
                                            <MenuItem value="accepted">Accepted</MenuItem>
                                            <MenuItem value="rejected">Rejected</MenuItem>
                                        </Select>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
            <Box sx={{ mt: 3, textAlign: 'center' }}>
                <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    size="large"
                    onClick={handleBack}
                >
                    Back
                </Button>
            </Box>
            <Snackbar
                open={snackbar.open}
                autoHideDuration={4000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
};

export default ListAllBids;
