import React, { useEffect } from 'react';
import { Box, Typography, Button, Card, CardContent } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { fetchReviews, deleteReviewById } from '../controllers/reviewController';
import { RootState } from '../store';
import { useNavigate } from 'react-router-dom';

export default function ViewReviews() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { reviews, loading, error } = useSelector((state: RootState) => state.review);

    useEffect(() => {
        dispatch(fetchReviews() as any);
    }, [dispatch]);

    const handleDelete = (reviewId: string) => {
        dispatch(deleteReviewById(reviewId) as any);
    };

    if (loading) {
        return <Typography>Loading...</Typography>;
    }

    if (error) {
        return <Typography>Error: {error}</Typography>;
    }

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
                            <Typography variant="body1">{review.comment}</Typography>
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
                        </CardContent>
                    </Card>
                ))
            ) : (
                <Typography>No reviews found.</Typography>
            )}
        </Box>
    );
}
