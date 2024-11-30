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
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: "success" | "error" }>({
        open: false,
        message: '',
        severity: 'success',
    });

    useEffect(() => {
        const fetchBids = async () => {
            if (!projectId) {
                console.error('Project ID is undefined');
                return;
            }

            try {
                setLoading(true);
                setError(null);

                const response = await axios.get(`http://localhost:5001/api/bids/projects/${projectId}`);
                console.log('Fetched Bids:', response.data); // Debugging: Ensure bidId is part of the response
                setBids(response.data); // Store fetched bids in state
                setLoading(false);
            } catch (err: any) {
                console.error('Error fetching bids:', err.response || err.message);
                setError('Failed to fetch bids. Please try again later.');
                setLoading(false);
            }
        };

        fetchBids();
    }, [projectId]);

    const handleStatusChange = async (bidId: string, newStatus: string) => {
        try {
            const response = await axios.put(`http://localhost:5001/api/bids/${bidId}/status`, { status: newStatus });
            // Update the local state with the new status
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
            console.error('Error updating status:', err.response || err.message);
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
            <Typography variant="h4" sx={{ mb: 3, textAlign: 'center' }}>
                Bids Submitted for Project: {projectId}
            </Typography>
            {bids.length === 0 ? (
                <Typography variant="h6" sx={{ textAlign: 'center' }}>
                    No bids found for this project.
                </Typography>
            ) : (
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Freelancer ID</TableCell>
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
                                            sx={{
                                                height: '30px', // Compact dropdown height
                                                fontSize: '14px', // Adjust font size for compact display
                                            }}
                                            MenuProps={{
                                                PaperProps: {
                                                    sx: {
                                                        maxHeight: '200px', // Optional: Limit dropdown height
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
