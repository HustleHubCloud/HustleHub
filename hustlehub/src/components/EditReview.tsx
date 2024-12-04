import React, { useEffect, useState } from 'react';
import { Box, TextField, Button, Typography, Stack, Snackbar, Alert } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { fetchReviewById, editReviewById } from '../controllers/reviewController';
import { useParams, useNavigate } from 'react-router-dom';
import { resetSnackbar } from '../reducers/reviewReducer'; // Correct path to resetSnackbar
import { AppDispatch, RootState } from '../store';
import { useLocation} from 'react-router-dom';
import { Rating } from '@mui/material';


type PropsType = {
    categories: string[];
};

const EditReviewForm: React.FC<PropsType> = ({ categories }) => {

    const location = useLocation();
    const reviewData = location.state;
    const [formData, setFormData] = useState(reviewData);

    const dispatch = useDispatch<AppDispatch>();
    const snackbar = useSelector((state: RootState) => state.project.snackbar);
    const navigate = useNavigate();

    useEffect(() => {
        setFormData(reviewData); // Pre-populate form with the existing project data when component mounts or projectData changes
    }, [reviewData]);


    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    // Function to handle changes in the rating component
    // const handleRatingChange = (e: React.ChangeEvent<{}>, value: number | null) => {
    //     // Update the rating in formData, defaulting to 0 if value is null
    //     setFormData({ ...formData, rating: value || 0 }); // Ensure rating is always a number
    // };

    const handleRatingChange = (e: React.SyntheticEvent<Element>, value: number | null) => {
        setFormData({ ...formData, rating: value || 0 });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        dispatch(editReviewById(formData)); // Dispatching the thunk to update review
        navigate('/Home-Review');
    };

    const handleSnackbarClose = () => {
        dispatch(resetSnackbar()); // Reset snackbar state when closed
    };

    // Render the form component
    return (
        <Box sx={{ maxWidth: 600, mx: 'auto', mt: 5, p: 3, boxShadow: 3, borderRadius: 2 }}>
            {/* Box component to contain the form with styling */}
            <Typography variant="h4" sx={{ mb: 2, textAlign: 'center' }}>
                Submit a Review
            </Typography>
            {/* Form element with onSubmit handler */}
            <form onSubmit={handleSubmit}>
                <Stack spacing={2}> {/* Stack component for vertical spacing between elements */}
                    <Typography component="legend">Rating</Typography> {/* Label for the rating input */}
                    <Rating
                        name="rating" // Name for the rating input
                        value={formData.rating} // Current rating value from formData
                        onChange={handleRatingChange} // Change handler for rating input
                        size="large" // Size of the rating component
                    />
                    <TextField
                        label="Comments" // Label for the comments input
                        name="comments" // Name for the comments input
                        value={formData.comments} // Current comments value from formData
                        onChange={handleChange} // Change handler for comments input
                        fullWidth // Make the input take the full width of the container
                        multiline // Allow multiple lines of input
                        rows={4} // Set the number of rows for the textarea
                        required // Make this field required for submission
                    />
                    <Button
                        type="submit" // Button type set to submit
                        variant="contained" // Button style variant
                        color="primary" // Button color
                        size="large" // Button size
                        fullWidth // Make the button take the full width of the container
                        sx={{
                            backgroundColor: 'primary.main', // Background color of the button
                            color: 'black', // Text color of the button
                            fontWeight: 'bold', // Bold font weight
                            borderRadius: '8px', // Rounded corners
                            padding: '12px 16px', // Padding inside the button
                            boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)', // Box shadow for depth
                        }}
                    >
                        Submit 
                    </Button>
                </Stack>
            </form>
            {/* Snackbar component for notifications */}
            <Snackbar
                open={snackbar.open} // Control Snackbar visibility based on state
                autoHideDuration={6000} // Duration before the Snackbar auto-hides
                onClose={handleSnackbarClose} // Handler for closing the Snackbar
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }} // Position of the Snackbar
            >
                <Alert onClose={handleSnackbarClose} severity={snackbar.severity} sx={{ width: '100%' }}>
                    {snackbar.message}  
                </Alert>
            </Snackbar>
        </Box>
    );
};


export default EditReviewForm;
