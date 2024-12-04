import React, { useState } from 'react';
import { Box, TextField, Button, Typography } from '@mui/material';
import { useDispatch } from 'react-redux';
import { postReview } from '../controllers/reviewController';
import { useNavigate } from 'react-router-dom';

export default function CreateReview() {
    const [rating, setRating] = useState<number>(0);
    const [comment, setComment] = useState<string>('');
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const clientId = localStorage.getItem('userId');

    const handleSubmit = () => {
        if (clientId && rating && comment) {
            dispatch(postReview(clientId, { rating, comment }) as any);
            navigate('/view-reviews');
        } else {
            alert('Please fill out all fields!');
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
                Create Review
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
                Submit Review
            </Button>
        </Box>
    );
}
