import React, { useState} from 'react';
import { TextField, Button, MenuItem, Box, Typography, Stack, Snackbar, Alert} from '@mui/material';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { resetSnackbar } from '../reducers/freelancerReducer'; // Correct path to resetSnackbar
import { AppDispatch } from '../store';
import { useNavigate } from 'react-router-dom';
import {postFreelancerProfile} from '../controllers/freelancerprofileController';

// Define Props Type
type PropsType = {
    categories: string[];
    initialData?: {
        description: string;
        skills: string[];
        category: string;
        pricing: string | number;
        noOfDaysToComplete: string | number;
        previousCompanies: string[];
        portfolio:string;
    };
};

const PostFreelancerProfileForm: React.FC<PropsType> = ({ categories, initialData }) => {
    const { userId } = useParams<{userId:string}>(); // Extract userId from the URL
    const [formData, setFormData] = useState(
        initialData || {
            description: '',
            skills:  [] as string[],
            category: '',
            pricing: '',
            noOfDaysToComplete: '',
            previousCompanies:  [] as string[],
            portfolio:'',
        }
    );

    const dispatch = useDispatch<AppDispatch>();
    const snackbar = useSelector((state: RootState) => state.freelancerprofile.snackbar);
    const navigate = useNavigate();

    /**
     * Handles change in form fields. Updates the corresponding form data state and triggers validation.
     * @param e - event object for input chnage
     */
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    /**
     * handles the change in skills field  Updates the corresponding form data state and triggers validation.
     * @param e - event object for input chnage
     */
    const handleSkillsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, skills: e.target.value.split(',') });
    };

    /**
     * handles the change in previous companies field  Updates the corresponding form data state and triggers validation.
     * @param e - event object for input chnage
     */
    const handleCompaniesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData,previousCompanies : e.target.value.split(',') });
    };

    /**
     * Handles form submission, prevents default submission, validates the form fields,
     * and creates the user profile based on the form data if the values are valid else prevent submission
     * @param e The event object for the form submission.
     * @returns 
     */
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!userId) {
            console.error('User ID is missing from URL');
            return;
        }
        dispatch(postFreelancerProfile(userId,formData)); // Dispatching the thunk to post project
        // navigate('/profile-list');
    };

    /** 
     * Handles closing the snackbar notification
     */
    const handleSnackbarClose = () => {
        dispatch(resetSnackbar()); // Reset snackbar state when closed
    };

    return (
        <Box sx={{ maxWidth: 600, mx: 'auto', mt: 5, p: 3, boxShadow: 3, borderRadius: 2 }}>
            <Typography variant="h4" sx={{ mb: 2, textAlign: 'center' }}>
                Create Profile
            </Typography>
            <form onSubmit={handleSubmit}>
                <Stack spacing={2}>
                    {/* Full Name */}
                    <TextField
                        label="Description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        fullWidth
                        required
                    />
                    <TextField
                        label="Skills (Comma separated)"
                        name="skills"
                        value={formData.skills.join(',')}
                        onChange={handleSkillsChange}
                        fullWidth
                    />
                    <TextField
                        label="Category"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        select
                        fullWidth
                        required
                    >
                        {categories && categories.length > 0 ? (
                            categories.map((category) => (
                                <MenuItem key={category} value={category}>
                                    {category}
                                </MenuItem>
                            ))
                        ) : (
                            <MenuItem disabled>No categories available</MenuItem>
                        )}
                    </TextField>
                    <TextField
                        label="Pricing ($)"
                        name="pricing"
                        type="number"
                        value={formData.pricing}
                        onChange={handleChange}
                        fullWidth
                        required
                    />
                    <TextField
                        label="Days to Complete"
                        name="noOfDaysToComplete"
                        type="number"
                        value={formData.noOfDaysToComplete}
                        onChange={handleChange}
                        fullWidth
                        required
                    />
                    <TextField
                        label="Companies (Comma separated)"
                        name="previousCompanies"
                        value={formData.previousCompanies.join('')}
                        onChange={ handleCompaniesChange}
                        fullWidth
                    />
                    <TextField
                        label="portfolio"
                        name="portfolio"
                        value={formData.portfolio}
                        onChange={handleChange}
                        fullWidth
                        required
                    />
    
                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        size="large"
                        fullWidth
                        sx={{
                            backgroundColor: 'primary.main',
                            color: '#FFF',
                            fontWeight: 'bold',
                            borderRadius: '8px',
                            padding: '12px 16px',
                            boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
                        }}
                       >
                        Create Profile
                    </Button>
    
                </Stack>
            </form>
    
            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={handleSnackbarClose}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert onClose={handleSnackbarClose} severity={snackbar.severity} sx={{ width: '100%' }}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
};
    


export default PostFreelancerProfileForm;

