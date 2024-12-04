import React, { useEffect } from 'react';
import { Box, Typography, Button, Card, CardContent, CircularProgress, Stack, IconButton, CardActions } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch, useSelector } from 'react-redux';
import { fetchReviews, deleteReviewById } from '../controllers/reviewController';
import { AppDispatch, RootState } from '../store';
import { useNavigate } from 'react-router-dom';

const ReviewListing: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { reviews, loading, error } = useSelector((state: RootState) => state.review);
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(fetchReviews());
    }, [dispatch]);

    const handleEdit = (review: any) => {
        navigate(`/edit-review/${review._id}`, { state: review });
    };

    const handleDelete = (reviewId: string) => {
        if (window.confirm('Are you sure you want to delete this review?')) {
            dispatch(deleteReviewById(reviewId));
        }
    };

    const handleViewDetails = (reviewId: string) => {
        navigate(`/view-review/${reviewId}`);
    };

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
                <CircularProgress />
            </Box>
        );
    }

    // if (error) {
    //     return (
    //         <Typography variant="h6" color="error" sx={{ textAlign: 'center', mt: 5 }}>
    //             {t('projectListing.error')}: {error}
    //         </Typography>
    //     );
    // }

    return (
        <Box padding="16px">
            <Typography variant="h4" gutterBottom>
                Your Reviews
            </Typography>
            {reviews.length > 0 ? (
                reviews.map((review) => (
                    <Card key={review._id} sx={{ marginBottom: '16px' }}>
                        <CardContent>
                            <Typography variant="h6">Rating: {review.rating}</Typography>
                            <Typography variant="body1">{review.comments}</Typography>
                            <Box marginTop="16px">
                                <Button
                                    variant="contained"
                                    color="primary"
                                    onClick={() => navigate(`/edit-review/${review._id}`)}
                                    sx={{
                                        marginRight: '8px',
                                        backgroundColor: 'primary.main',
                                        color: '#FFF',
                                    }}
                                >
                                    Edit
                                </Button>
                                <Button
                                    variant="contained"
                                    color="error"
                                    onClick={() => handleDelete(review._id)}
                                >
                                    Delete
                                </Button>
                            </Box>
                                <Box>
                                    <IconButton onClick={() => handleEdit(review)} color="primary" sx={{ mr: 1 }}>
                                        <EditIcon />
                                    </IconButton>
                                    <IconButton onClick={() => handleDelete(review._id)} color="error">
                                        <DeleteIcon />
                                    </IconButton>
                                </Box>
                           
                            
                        </CardContent>
                    </Card>
                ))
            ) : (
                <Typography>No reviews found.</Typography>
            )}
        </Box>
    );
};

export default ReviewListing;