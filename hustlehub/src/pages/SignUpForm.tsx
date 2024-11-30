import React, { useState, useEffect } from 'react';
import { TextField, Button, MenuItem, Box, Typography, Stack, Snackbar, Alert, AlertColor, IconButton, InputAdornment } from '@mui/material';
import axios from 'axios';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import signupimage from './../assets/Creative team-pana.svg';
// Define Props Type
type PropsType = {
    roles: string[];
    initialData?: {
        fullName: string;
        email: string;
        password: string | number;
        role: string;
    };
};

const SignUpForm: React.FC<PropsType> = ({ roles, initialData }) => {
    const [formData, setFormData] = useState(
        initialData || {
            fullName: '',
            email: '',
            password: '',
            role: '',
        }
    );

    const [errors, setErrors] = useState({
        fullName: '',
        email: '',
        password: '',
        role: '',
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
    const [showPassword, setShowPassword] = useState(false);


    /**
     * Validate form fields, check for empty fields, valid email and password strengh
     */
    const validate = () => {
        const newErrors: any = {};

        if (!formData.fullName) {
            newErrors.fullName = 'Full Name is required';
        }

        if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        if (formData.password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters long';
        } else {
            newErrors.password = '';
        }

        if (!formData.role) {
            newErrors.role = 'Please select a role';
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
     * Handles form submission, prevents default submission, validates the form fields,
     * and registers the user based on the form data if the values are valid else prevent submission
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
            fullname: formData.fullName,
            email: formData.email,
            password: formData.password,
            role: formData.role,
        };

        try {
            console.log('Form Data:', formData);
            console.log('Payload:', payload);
            const response = await axios.post('http://localhost:5000/api/user/signup', payload, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            setSnackbar({
                open: true,
                message: 'Register successfully!',
                severity: 'success',
            });

            setFormData({
                fullName: '',
                email: '',
                password: '',
                role: '',
            });
        } catch (error) {
            console.error('Error signing up:', error);
            if (axios.isAxiosError(error) && error.response) {
                console.error('Backend response data:', error.response.data); // Log server-side error message
                console.error('Backend response status:', error.response.status); // Log status code
            } else {
                console.error('Unexpected error:', error);
            }
            if (error.response.data.message.includes('Email already exists')) {
                setErrors((prevErrors) => ({
                    ...prevErrors,
                    email: 'This email is already registered.',
                }));
            }
            setSnackbar({
                open: true,
                message: 'Failed to register. Please try again.',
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
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px' }}>

            <Box
                component="img"
                src={signupimage}
                alt="Signup Image"
                sx={{
                    width: 'auto',
                    height: 'auto',
                    maxWidth: '50%',
                    marginRight: '40px',
                    flex: 1
                }}
            />

            <Box sx={{ maxWidth: 600, mx: 'auto', mt: 5, mb: 5, p: 3, boxShadow: 3, borderRadius: 2, flex: 1 }}>
                <Typography variant="h4" sx={{ mb: 2, textAlign: 'center' }}>
                    SignUp
                </Typography>
                <form onSubmit={handleSubmit}>
                    <Stack spacing={2}>
                        {/* Full Name */}
                        <TextField
                            label="FullName"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            fullWidth
                            required
                            error={!!errors.fullName}
                            helperText={errors.fullName}
                        />

                        {/* Email */}
                        <TextField
                            label="Email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            fullWidth
                            required
                            error={!!errors.email}
                            helperText={errors.email}
                        />

                        <TextField
                            label="Password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            fullWidth
                            required
                            error={!!errors.password}
                            helperText={errors.password}
                            type={showPassword ? 'text' : 'password'}
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton onClick={() => setShowPassword(!showPassword)}>
                                            {showPassword ? <Visibility /> : <VisibilityOff />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <TextField
                            label="Role"
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                            select
                            fullWidth
                            required
                            error={!!errors.role}
                            helperText={errors.role}
                        >
                            {roles && roles.length > 0 ? (
                                roles.map((role) => (
                                    <MenuItem key={role} value={role}>
                                        {role}
                                    </MenuItem>
                                ))
                            ) : (
                                <MenuItem disabled>No roles available</MenuItem>
                            )}
                        </TextField>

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
                            disabled={!!Object.values(errors).find((error) => error !== '') || !formData.fullName || !formData.email || !formData.password || !formData.role}
                        >
                            SignUp
                        </Button>

                        <p>Already have an account? </p>
                        <Button
                            type="button"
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
                            component={Link} to="/login"
                        >
                            Login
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
        </div>


    );
};

export default SignUpForm;
