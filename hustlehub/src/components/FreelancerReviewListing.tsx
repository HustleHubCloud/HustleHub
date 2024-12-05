import React, { useEffect } from 'react';
import { Box, Typography, CircularProgress, IconButton, Card, CardContent } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch, useSelector } from 'react-redux';
import { fetchReviews, deleteReviewById, fetchReviewsByFreelancerId } from '../controllers/reviewController';
import { AppDispatch, RootState } from '../store';
import { useNavigate, useParams } from 'react-router-dom';
interface ReviewListingProps {
    freelancerId: string;
}
const FreelancerReviewListing: React.FC<ReviewListingProps> = ({ freelancerId }) => {
    const dispatch = useDispatch<AppDispatch>();
    const { reviews, loading, error } = useSelector((state: RootState) => state.review);
    const navigate = useNavigate();

    useEffect(() => {
        if (freelancerId) {
            dispatch(fetchReviewsByFreelancerId(freelancerId)); // Fetch reviews for the specific freelancer
        }
    }, [dispatch, freelancerId]);



    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
                <CircularProgress />
            </Box>
        );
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
                            <Typography variant="body1">{review.comments}</Typography>
                           
                        </CardContent>
                    </Card>
                ))
            ) : (
                <Typography>No reviews found.</Typography>
            )}
        </Box>
    );
};

export default FreelancerReviewListing;
