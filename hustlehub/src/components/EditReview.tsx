import React, { useEffect, useState } from 'react';
import { Box, TextField, Button, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { fetchReviewById, editReviewById } from '../controllers/reviewController';
import { useParams, useNavigate } from 'react-router-dom';
import { RootState } from '../store';

export default function EditReview() {
    const { reviewId } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { review } = useSelector((state: RootState) => state.review);

    const [rating, setRating] = useState<number>(0);
    const [comment, setComment] = useState<string>('');

    useEffect(() => {
        if (reviewId) {
            dispatch(fetchReviewById(reviewId) as any);
        }
    }, [dispatch, reviewId]);

    useEffect(() => {
        if (review) {
            setRating(review.rating);
            setComment(review.comment);
        }
    }, [review]);

    const handleSubmit = () => {
        if (review && reviewId) {
            dispatch(editReviewById({ _id: reviewId, rating, comment }) as any);
            navigate('/view-reviews');
        } else {
            alert('Unable to update review. Please try again.');
        }
    };

    return (
        <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            padding="16px"
            sx={{ maxWidth: 500, margin: '0 auto' }}
        >
            <Typography variant="h4" gutterBottom>
                Edit Review
            </Typography>
            <TextField
                label="Rating"
                type="number"
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                fullWidth
                margin="normal"
            />
            <TextField
                label="Comment"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                multiline
                rows={4}
                fullWidth
                margin="normal"
            />
            <Button
                variant="contained"
                color="primary"
                onClick={handleSubmit}
                sx={{
                    mt: 2,
                    backgroundColor: 'primary.main',
                    color: '#FFF',
                }}
            >
                Update Review
            </Button>
        </Box>
    );
}
