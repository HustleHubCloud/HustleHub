import React, { useState, useEffect } from 'react';
import { TextField, Button, Box, Typography, Stack, Snackbar, Alert, IconButton, InputAdornment } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import loginimage from '../assets/Team spirit-pana.svg'

// Define Props Type
type PropsType = {
    initialData?: {
        email: string;
        password: string;
    };
};

const LoginForm: React.FC<PropsType> = ({ initialData }) => {
    const [formData, setFormData] = useState(
        initialData || {
            email: '',
            password: '',
        }
    );

    const [errors, setErrors] = useState({
        email: '',
        password: '',
    });

    const [snackbar, setSnackbar] = useState<{
        open: boolean;
        message: string;
        severity: 'success' | 'error' | 'info' | 'warning';
    }>({
        open: false,
        message: '',
        severity: 'success',
    });

    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();

    /**
     *  Validate email and password based on formData
     */
    const validate = () => {
        const newErrors: any = {};

        if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        } else {
            newErrors.email = ''; // Clear email error if valid
        }

        if (formData.password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters long';
        } else {
            newErrors.password = '';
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

    // Handle input field blur (optional, for immediate feedback)
    const handleBlur = () => {
        validate();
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

        const payload = {
            email: formData.email,
            password: formData.password,
        };

        try {
            const response = await axios.post('http://localhost:5000/api/user/login', payload, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            const { token, user } = response.data;

            // Store the token and user details
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));
            localStorage.setItem('userId', user.id);

            // Notify the application of the login change
            window.dispatchEvent(new Event('authChange'));

            setSnackbar({
                open: true,
                message: 'Login successful!',
                severity: 'success',
            });

            setFormData({

                email: '',
                password: '',

            });

            switch (user.role) {
                case 'admin':
                    navigate('/HomeAdmin');
                    break;
                case 'client':
                    navigate('/HomeClient');
                    break;
                case 'freelancer':
                    navigate('/HomeFreelancer');
                    break;
                default:
                    navigate('/unauthorized');
            }
        } catch (error) {
            console.error('Login error:', error);
            setSnackbar({
                open: true,
                message: error.response?.data?.message || 'Failed to login. Please try again.',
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
    }, [formData.email, formData.password]); // Validate on formData change

    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px' }}>

            <Box sx={{ maxWidth: 600, mx: 'auto', mt: 5, p: 3, boxShadow: 3, borderRadius: 2 }}>
                <Typography variant="h4" sx={{ mb: 2, textAlign: 'center' }}>
                    Login
                </Typography>
                <form onSubmit={handleSubmit}>
                    <Stack spacing={2}>
                        <TextField
                            label="Email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            onBlur={handleBlur} // Validate on blur for email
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
                            onBlur={handleBlur} // Validate on blur for password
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

                        <Button
                            type="submit"
                            variant="contained"
                            color="primary"
                            size="large"
                            fullWidth
                            disabled={!formData.email || !formData.password || !!errors.email || !!errors.password}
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

            <Box
                component="img"
                src={loginimage}
                alt="Signup Image"
                sx={{
                    width: 'auto',
                    height: 'auto',
                    maxWidth: '50%',
                    marginRight: '40px',
                    flex: 1
                }}
            />

        </div>
    );
};

export default LoginForm;
