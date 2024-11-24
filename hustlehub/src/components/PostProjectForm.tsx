import React, { useState } from 'react';
import { TextField, Button, MenuItem, Box, Typography, Stack, Snackbar, Alert, AlertColor } from '@mui/material';
import axios from 'axios';

const categories = ['Web Development', 'Design', 'Writing', 'Marketing', 'Other'];

const PostProjectForm = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        budget: '',
        daysToComplete: '',
        deadline: '',
        tags: [] as string[],
        category: '',
    });

    const [snackbar, setSnackbar] = useState<{
        open: boolean;
        message: string;
        severity: AlertColor; // Explicitly type severity
    }>({
        open: false,
        message: '',
        severity: 'success', // Default value
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleTagsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, tags: e.target.value.split(',') });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const payload = {
            ...formData,
            budget: Number(formData.budget),
            daysToComplete: Number(formData.daysToComplete),
            postedAt: new Date(),
            status: 'open', // default status
        };

        try {
            await axios.post('http://localhost:5000/api/projects', payload);

            // Show success snackbar
            setSnackbar({
                open: true,
                message: 'Project posted successfully!',
                severity: 'success',
            });

            // Reset form fields
            setFormData({
                title: '',
                description: '',
                budget: '',
                daysToComplete: '',
                deadline: '',
                tags: [] as string[],
                category: '',
            });
        } catch (error) {
            console.error('Error posting project:', error);

            // Show error snackbar
            setSnackbar({
                open: true,
                message: 'Failed to post project. Please try again.',
                severity: 'error',
            });
        }
    };

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    return (
        <Box sx={{ maxWidth: 600, mx: 'auto', mt: 5, p: 3, boxShadow: 3, borderRadius: 2 }}>
            <Typography variant="h4" sx={{ mb: 2, textAlign: 'center' }}>
                Post Project
            </Typography>
            <form onSubmit={handleSubmit}>
                <Stack spacing={2}>
                    <TextField
                        label="Title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        fullWidth
                        required
                    />
                    <TextField
                        label="Description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        fullWidth
                        multiline
                        rows={4}
                        required
                    />
                    <TextField
                        label="Budget ($)"
                        name="budget"
                        type="number"
                        value={formData.budget}
                        onChange={handleChange}
                        fullWidth
                        required
                    />
                    <TextField
                        label="Days to Complete"
                        name="daysToComplete"
                        type="number"
                        value={formData.daysToComplete}
                        onChange={handleChange}
                        fullWidth
                        required
                    />
                    <TextField
                        label="Deadline"
                        name="deadline"
                        type="date"
                        value={formData.deadline}
                        onChange={handleChange}
                        fullWidth
                        InputLabelProps={{ shrink: true }}
                        required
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
                        {categories.map((category) => (
                            <MenuItem key={category} value={category}>
                                {category}
                            </MenuItem>
                        ))}
                    </TextField>
                    <TextField
                        label="Tags (Comma separated)"
                        name="tags"
                        value={formData.tags.join(',')}
                        onChange={handleTagsChange}
                        fullWidth
                    />
                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        size="large"
                        fullWidth
                        sx={{
                            backgroundColor: "primary.main", // Custom color
                            color: '#FFF',
                            fontWeight: 'bold',
                            borderRadius: '8px',
                            padding: '12px 16px',
                            boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
                        }}
                    >
                        Post Project
                    </Button>

                </Stack>
            </form>

            {/* Snackbar for success/error messages */}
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

export default PostProjectForm;
