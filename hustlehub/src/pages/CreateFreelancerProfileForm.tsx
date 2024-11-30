import React, { useState, useEffect } from 'react';
import { TextField, Button, MenuItem, Box, Typography, Stack, Snackbar, Alert, AlertColor } from '@mui/material';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import moment from 'moment-timezone';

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

const CreateFreelancerProfileForm: React.FC<PropsType> = ({ categories, initialData }) => {
    const { userId } = useParams(); // Extract userId from the URL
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

    const [errors, setErrors] = useState({
        description: '',
        skills:  [] as string[],
        category: '',
        pricing: '',
        noOfDaysToComplete: '',
        previousCompanies:  [] as string[],
        portfolio:'',
    });

    const [snackbar, setSnackbar] = useState<{
        open: boolean;
        message: string;
        severity: AlertColor;
    }>({
        open: false,
        message: '',
        severity: 'success',
    });
 
    
    /**
     * Validate form fields
     */
    const validate = () => {
        const newErrors: any = {};

        if (!formData.description) {
            newErrors.description = 'description is required';
        }

        if (!formData.pricing) {
            newErrors.pricing = 'price is required';
        }

        if (!formData.noOfDaysToComplete) {
            newErrors.noOfDaysToComplete = 'no of days to complete is required';
        }
        setErrors(newErrors); 
    };

    
    /**
     * Handles change in form fields. Updates the corresponding form data state and triggers validation.
     * @param e - event object for input chnage
     */
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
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
        validate(); 

       
        if (Object.values(errors).some((error) => error !== '')) {
            return; 
        }

        const payload = {
            ...formData,
            pricing: Number(formData.pricing),
            noOfDaysToComplete: Number(formData.noOfDaysToComplete),
           // postedAt: moment(new Date()).format('MMM-DD-YYYY hh:mm A'),
        };

        try {
            console.log('Form Data:', formData);
            console.log('Payload:', payload);

            const authToken = localStorage.getItem('token'); // Retrieve the token
            console.log("***Token ??"+authToken);
            console.log("***userId ??"+userId);
            if (!authToken) {
                throw new Error('Authorization token is missing');
            }

            const url = `http://localhost:5001/api/user/${encodeURIComponent(userId)}/profile`;

            const response =await axios.post(url, payload, {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${authToken}`, // Include token in header
            
                },
            });

            setSnackbar({
                open: true,
                message: 'Profile created successfully!',
                severity: 'success',
            });

            setFormData({
                description: '',
                skills:  [] as string[],
                category: '',
                pricing: '',
                noOfDaysToComplete: '',
                previousCompanies:  [] as string[],
                portfolio:'',
            });
        } catch (error) {
            console.error('Error creating profile :', error);
            if (axios.isAxiosError(error) && error.response) {
                console.error('Backend response data:', error.response.data); // Log server-side error message
                console.error('Backend response status:', error.response.status); // Log status code
            } else {
                console.error('Unexpected error:', error);
            }
            setSnackbar({
                open: true,
                message: 'Failed to create. Please try again.',
                severity: 'error',
            });
        }
    };

    /** 
     * Handles closing the snackbar notification
     */
    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    /**
     * Validate the form whenever formData changes
     */
    useEffect(() => {
        validate();
    }, [formData]);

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
                        error={!!errors.description}
                        helperText={errors.description}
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
                        error={!!errors.pricing}
                        helperText={errors.pricing}
                    />
                    <TextField
                        label="Days to Complete"
                        name="noOfDaysToComplete"
                        type="number"
                        value={formData.noOfDaysToComplete}
                        onChange={handleChange}
                        fullWidth
                        required
                        error={!!errors.noOfDaysToComplete}
                        helperText={errors.noOfDaysToComplete}
                    />
                    <TextField
                        label="Companies (Comma separated)"
                        name="previousCompanies"
                        value={formData.previousCompanies.join(',')}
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
                   //     disabled={!!Object.values(errors).find((error) => error !== '') || !formData.fullName || !formData.email || !formData.password || !formData.role}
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

export default CreateFreelancerProfileForm;
