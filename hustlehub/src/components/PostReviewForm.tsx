// // Import necessary libraries and components
// import React, { useState } from 'react'; // Import React and useState hook for managing component state
// import { TextField, Button, Box, Typography, Stack, Snackbar, Alert, AlertColor } from '@mui/material'; // Import Material UI components for UI design
// import Rating from '@mui/material/Rating'; // Import Rating component from Material UI for user ratings
// import axios from 'axios'; // Import Axios for making HTTP requests to the server
// import moment from 'moment-timezone'; // Import Moment.js for handling and formatting dates

// // Define the ReviewForm functional component
// const ReviewForm: React.FC = () => {
//     // State to hold form data, initialized with default values
//     const [formData, setFormData] = useState({
//         rating: 0, // Initial rating set to 0
//         comments: '', // Initial comments set to an empty string
//     });

//     // State to manage Snackbar notifications, initialized with default values
//     const [snackbar, setSnackbar] = useState<{
//         open: boolean; // Boolean to control Snackbar visibility
//         message: string; // Message to display in the Snackbar
//         severity: AlertColor; // Severity level of the Snackbar (success, error, etc.)
//     }>({
//         open: false, // Snackbar starts closed
//         message: '', // Initial message is empty
//         severity: 'success', // Default severity is set to 'success'
//     });

//     // Function to handle changes in the text fields
//     const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//         const { name, value } = e.target; // Destructure name and value from the event target
//         // Update formData state with the new value for the corresponding field
//         setFormData({ ...formData, [name]: value }); // Use computed property name to update the specific field
//     };

//     // Function to handle changes in the rating component
//     const handleRatingChange = (event: React.ChangeEvent<{}>, value: number | null) => {
//         // Update the rating in formData, defaulting to 0 if value is null
//         setFormData({ ...formData, rating: value || 0 }); // Ensure rating is always a number
//     };

//     // Function to handle form submission
//     const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//         e.preventDefault(); // Prevent the default form submission behavior (page refresh)

//         // Prepare the payload for submission to the server
//         const payload = {
//             ...formData, // Spread existing form data (rating and comments)
//             rating: Math.floor(formData.rating), // Ensure rating is an integer by flooring the value
//             postedAt: moment(new Date()).format('MMM-DD-YYYY hh:mm A'), // Format the current date and time
//         };

//         console.log('Payload being sent:', payload); // Log the payload for debugging purposes

//         try {
//             // Send the review data to the server using a POST request
//             await axios.post('http://localhost:5000/api/reviews', payload);

//             // If the request is successful, show a success Snackbar
//             setSnackbar({
//                 open: true, // Set Snackbar to open
//                 message: 'Review submitted successfully!', // Success message
//                 severity: 'success', // Set severity to success
//             });

//             // Reset form data after successful submission
//             setFormData({
//                 rating: 0, // Reset rating to 0
//                 comments: '', // Reset comments to an empty string
//             });
//         } catch (error) {
//             console.error('Error submitting review:', error); // Log any errors that occur during submission

//             // If an error occurs, show an error Snackbar
//             setSnackbar({
//                 open: true, // Set Snackbar to open
//                 message: 'Failed to submit review. Please try again.', // Error message
//                 severity: 'error', // Set severity to error
//             });
//         }
//     };

//     // Function to handle closing of the Snackbar
//     const handleSnackbarClose = () => {
//         // Update Snackbar state to close it
//         setSnackbar({ ...snackbar, open: false }); // Set open to false to hide the Snackbar
//     };

//     // Render the form component
//     return (
//         <Box sx={{ maxWidth: 600, mx: 'auto', mt: 5, p: 3, boxShadow: 3, borderRadius: 2 }}>
//             {/* Box component to contain the form with styling */}
//             <Typography variant="h4" sx={{ mb: 2, textAlign: 'center' }}>
//                 Submit a Review
//             </Typography>
//             {/* Form element with onSubmit handler */}
//             <form onSubmit={handleSubmit}>
//                 <Stack spacing={2}> {/* Stack component for vertical spacing between elements */}
//                     <Typography component="legend">Rating</Typography> {/* Label for the rating input */}
//                     <Rating
//                         name="rating" // Name for the rating input
//                         value={formData.rating} // Current rating value from formData
//                         onChange={handleRatingChange} // Change handler for rating input
//                         size="large" // Size of the rating component
//                     />
//                     <TextField
//                         label="Comments" // Label for the comments input
//                         name="comments" // Name for the comments input
//                         value={formData.comments} // Current comments value from formData
//                         onChange={handleChange} // Change handler for comments input
//                         fullWidth // Make the input take the full width of the container
//                         multiline // Allow multiple lines of input
//                         rows={4} // Set the number of rows for the textarea
//                         required // Make this field required for submission
//                     />
//                     <Button
//                         type="submit" // Button type set to submit
//                         variant="contained" // Button style variant
//                         color="primary" // Button color
//                         size="large" // Button size
//                         fullWidth // Make the button take the full width of the container
//                         sx={{
//                             backgroundColor: 'primary.main', // Background color of the button
//                             color: 'black', // Text color of the button
//                             fontWeight: 'bold', // Bold font weight
//                             borderRadius: '8px', // Rounded corners
//                             padding: '12px 16px', // Padding inside the button
//                             boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)', // Box shadow for depth
//                         }}
//                     >
//                         Submit 
//                     </Button>
//                 </Stack>
//             </form>
//             {/* Snackbar component for notifications */}
//             <Snackbar
//                 open={snackbar.open} // Control Snackbar visibility based on state
//                 autoHideDuration={6000} // Duration before the Snackbar auto-hides
//                 onClose={handleSnackbarClose} // Handler for closing the Snackbar
//                 anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }} // Position of the Snackbar
//             >
//                 <Alert onClose={handleSnackbarClose} severity={snackbar.severity} sx={{ width: '100%' }}>
//                     {snackbar.message}  
//                 </Alert>
//             </Snackbar>
//         </Box>
//     );
// };

// // Export the ReviewForm component for use in other parts of the application
// export default ReviewForm;