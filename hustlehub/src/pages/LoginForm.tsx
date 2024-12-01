import React, { useState, useEffect } from 'react';
import { TextField, Button, Box, Typography, Stack, Snackbar, Alert, IconButton, InputAdornment } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import loginimage from '../assets/Team spirit-pana.svg';
import { useDispatch } from 'react-redux';
import { login } from '../store';

type PropsType = {
    initialData?: {
        email: string;
        password: string;
    };
};

const LoginForm: React.FC<PropsType> = ({ initialData }) => {
    const dispatch = useDispatch();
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

    const validate = () => {
        const newErrors: any = {};

        if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        } else {
            newErrors.email = '';
        }

        if (formData.password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters long';
        } else {
            newErrors.password = '';
        }

        setErrors(newErrors);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleBlur = () => {
        validate();
    };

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

            // Store user data in Redux
            dispatch(
                login({
                    id: user.id, // Freelancer ID
                    name: user.fullname, // Map fullname to name in Redux
                    email: user.email,
                    role: user.role,
                })
            );

            // Optionally store token and user in localStorage
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));
            localStorage.setItem('userId', user.id);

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
        } catch (error: any) {
            console.error('Login error:', error);
            setSnackbar({
                open: true,
                message: error.response?.data?.message || 'Failed to login. Please try again.',
                severity: 'error',
            });
        }
    };


    useEffect(() => {
        validate();
    }, [formData.email, formData.password]);

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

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
                            onBlur={handleBlur}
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
                            onBlur={handleBlur}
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
                    flex: 1,
                }}
            />
        </div>
    );
};

export default LoginForm;
