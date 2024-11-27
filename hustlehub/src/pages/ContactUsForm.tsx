import React, { useState, useEffect} from 'react';
import { TextField, Button, Box, Typography, Stack, Snackbar, Alert} from '@mui/material';
import axios from 'axios';
import contactImage from '../assets/Connected world-pana.svg';
import Grid from '@mui/material/Grid';

// Define Props Type
type PropsType = {
    initialData?: {
        name:string,
        email_from: string;
        message: string;
    };
};

const ContactForm: React.FC<PropsType> = ({ initialData }) => {
    const [formData, setFormData] = useState(
        initialData || {
            name:'',
            email_from: '',
            message: '',
        }
    );

    const [errors, setErrors] = useState({
        name:'',
        email_from: '',
        message: '',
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

    /**
     *  Validate name, email and message based on formData
     */
    const validate = () => {
        const newErrors: any = {};
        if (formData.name.length < 5) {
            newErrors.name = 'Name must be at least 5 characters long';
        } else {
            newErrors.name = ''; 
        }

        if (!formData.email_from || !/\S+@\S+\.\S+/.test(formData.email_from)) {
            newErrors.email = 'Please enter a valid email address';
        } else {
            newErrors.email_from = ''; // Clear email error if valid
        }

        if (formData.message.length < 20) {
            newErrors.message = 'Message must be at least 20 characters long';
        } else {
            newErrors.message = ''; 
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

        const serviceId= import.meta.env.VITE_SERVICE_ID as string;
        const templateId= import.meta.env.VITE_TEMPLATE_ID as string;
        const publicKey = import.meta.env.VITE_PUBLIC_KEY as string;

        const data = {
            service_id:serviceId,
            template_id: templateId,
            user_id:publicKey,
            template_params :{
                from_name:formData.name,
                email_from:formData.email_from,
                message:formData.message
            }
        };


        if (!serviceId || !templateId || !publicKey) {
            console.error("Environment variables are missing.");
        }
        
        try {
            //first way
            // emailjs.send(serviceId,templateId,templateParams,publicKey)

            //second way using restapi
            const response = await axios.post("https://api.emailjs.com/api/v1.0/email/send", data);

            setSnackbar({
                open: true,
                message: 'Message sent successful!',
                severity: 'success',
            });

            setFormData({
               name:'',
                email_from: '',
                message: '',
               
            });

        } catch (error) {
            console.error('Message send failed error:', error);
            setSnackbar({
                open: true,
                message: error.response?.data?.message || 'Failed to send message. Please try again.',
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
    }, [formData.email_from, formData.message]); // Validate on formData change
    
    return (
        <>
        <Grid container spacing={2}>
            <Grid item xs={12}>
                <Typography variant="h2" align="center">
                Get in touch
                </Typography>
                <Typography variant="h2" align="center">
                with us!!
                </Typography>
            </Grid>
            </Grid>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px' }}>
      
        <Box sx={{ maxWidth: 600, mx: 'auto', mt: 5, p: 3, boxShadow: 3, borderRadius: 2 }}>
            
            <form onSubmit={handleSubmit}>
                <Stack spacing={2}>
                <TextField
                        label="Name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur} // Validate on blur for email
                        fullWidth
                        required
                        error={!!errors.name}
                        helperText={errors.name}
                    />
                    <TextField
                        label="Email"
                        name="email_from"
                        type="email"
                        value={formData.email_from}
                        onChange={handleChange}
                        onBlur={handleBlur} // Validate on blur for email
                        fullWidth
                        required
                        error={!!errors.email_from}
                        helperText={errors.email_from}
                    />

                    <TextField
                        label="Message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        fullWidth
                        required                       
                        multiline
                        rows={4}
                        error={!!errors.message}
                        helperText={errors.message}
                    />

                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        size="large"
                        fullWidth
                        disabled={!formData.email_from || !formData.message || !!errors.email_from || !!errors.message}
                    >
                        Send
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
                src={contactImage}
                alt="Signup Image"
                sx={{
                    width: 'auto',
                    height: 'auto',
                    maxWidth:'50%',
                    marginRight:'40px',
                    flex:1
                }}
            />
         
        </div>
        </>
    );
};

export default ContactForm;
