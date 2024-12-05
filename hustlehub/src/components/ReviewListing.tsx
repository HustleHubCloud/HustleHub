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
const ReviewListing: React.FC<ReviewListingProps> = ({ freelancerId }) => {
    const dispatch = useDispatch<AppDispatch>();
    const { reviews, loading, error } = useSelector((state: RootState) => state.review);
    const navigate = useNavigate();

    useEffect(() => {
        if (freelancerId) {
            dispatch(fetchReviewsByFreelancerId(freelancerId)); // Fetch reviews for the specific freelancer
        }
    }, [dispatch, freelancerId]);


    const handleEdit = (review: any) => {
        navigate(`/edit-review/${review._id}`, { state: review });
        
    };

    const handleDelete = (reviewId: string) => {
        if (window.confirm('Are you sure you want to delete this review?')) {
            dispatch(deleteReviewById(reviewId));
        }
    };

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box padding="16px">
            <Typography variant="h5" gutterBottom>
                Reviews
            </Typography>
            {reviews.length > 0 ? (
                reviews.map((review) => (
                    <Card key={review._id} sx={{ marginBottom: '16px', display: 'flex', alignItems: 'center' }}>
                    <CardContent sx={{ flex: 1 }}>
                      {/* Rating and Comments Section */}
                      <Typography variant="h6" sx={{ marginBottom: 1 }}>Rating: {review.rating}</Typography>
                      <Typography variant="body1">{review.comments}</Typography>
                    </CardContent>
                  
                    {/* Icons Section */}
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
                      <IconButton onClick={() => handleEdit(review)} color="primary" sx={{ mr: 1 }}>
                        <EditIcon />
                      </IconButton>
                      <IconButton onClick={() => handleDelete(review._id)} color="error">
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                  </Card>
                  
                ))
            ) : (
                <Typography>No reviews found.</Typography>
            )}
        </Box>
    );
};

export default ReviewListing;
