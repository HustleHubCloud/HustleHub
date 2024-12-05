// Import necessary libraries and components
import React, { useEffect, useState } from 'react'; // Import React and useState hook for managing component state
import { TextField, Button, Box, Typography, Stack, Snackbar, Alert, AlertColor } from '@mui/material'; // Import Material UI components for UI design
import Rating from '@mui/material/Rating'; // Import Rating component from Material UI for user ratings
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { postReview } from '../controllers/reviewController';
import { resetSnackbar } from '../reducers/reviewReducer'; // Correct path to resetSnackbar
import { AppDispatch } from '../store';
import { useLocation, useMatch, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios'; // Import Axios for making HTTP requests to the server
import moment from 'moment-timezone'; // Import Moment.js for handling and formatting dates

type PropsType = {
    categories: string[];
    initialData?: {
        rating: number;
        comments: string; 
        clientId: string;
        freelancerId: string;

    };
};

const PostReviewForm: React.FC<PropsType> = ({ categories, initialData }) => {
    // const { freelancerId } = useParams<{ freelancerId: string }>(); // Fetch freelancerId from URL
    // console.log("Freelancer id from URL is :", freelancerId);

    // const location = useLocation();
    // const freelancerId = location.pathname.split('/')[2]; // Extract freelancerId from the URL
    // console.log("Freelancer id from URL is :", freelancerId);

    // const match = useMatch("/post-review/:freelancerId");

    // // You can access route params via match.params
    // const freelancerId = match?.params.freelancerId;
  
    // console.log(freelancerId); // Logs the freelancerId from the URL

    // const location = useLocation();
    // const freelancerId = location.pathname.split('/')[2]; // Adjust index based on URL structure
    // console.log('Freelancer ID from location:', freelancerId);
  
    // Extract freelancerId from the URL
    const freelancerIdFromURL = location.pathname.split('/')[2];


    const [formData, setFormData] = useState(
        initialData || {
            rating: 0,
            comments: '',
            clientId: localStorage.getItem('userId') || '',
            // freelancerId: freelancerId || '',
            freelancerId: freelancerIdFromURL || '',

        }
    );

    const dispatch = useDispatch<AppDispatch>();
    const snackbar = useSelector((state: RootState) => state.review.snackbar);
    const navigate = useNavigate();

     // Update freelancerId dynamically
     useEffect(() => {
        const freelancerIdFromURL = location.pathname.split('/')[2]; // Adjust index
        if (freelancerIdFromURL) {
            setFormData((prevFormData) => ({
                ...prevFormData,
                freelancerId: freelancerIdFromURL,
            }));
        }
    }, [location]);


    // Function to handle changes in the text fields
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target; // Destructure name and value from the event target
        // Update formData state with the new value for the corresponding field
        setFormData({ ...formData, [name]: value }); // Use computed property name to update the specific field
    };

    // Function to handle changes in the rating component
    const handleRatingChange = (event: React.ChangeEvent<{}>, value: number | null) => {
        setFormData({ ...formData, rating: value ?? 0 }); // Use 0 as fallback for null
      };

    // Function to handle form submission
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault(); // Prevent the default form submission behavior (page refresh)
        // Check if freelancerId exists
    if (!formData.freelancerId) {
        console.error('Freelancer ID is missing!');
        return;
    }

    console.log('Form Data before dispatch:', formData);
        dispatch(postReview(formData)); // Dispatching the thunk to post review
     //   navigate(`/freelancer-profiles/{freelancerIdFromURL}`)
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
                onClose={handleSnackbarClose} // Handler for closing the Snackbar
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }} // Position of the Snackbar
            >
                <Alert onClose={handleSnackbarClose} severity={snackbar.severity} sx={{ width: '100%' }}>
                    {snackbar.message}  
                </Alert>
            </Snackbar>
            <Box sx={{ textAlign: 'center', mt: 3 }}>
                <Button
                    variant="contained"
                    color="primary"
                    onClick={() => window.history.back()}
                    sx={{ width: '100px' }}  
                >
                    {('BACK')}
                </Button>
            </Box>
        </Box>
    );
};

// Export the ReviewForm component for use in other parts of the application
export default PostReviewForm;