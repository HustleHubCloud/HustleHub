import React from 'react';
import { Box, Typography, Link } from '@mui/material';

const Footer = () => {
    return (
        <Box
            component="footer"
            sx={{
                backgroundColor: 'rgba(0, 0, 0, 0.8)', // Black with transparency
                color: 'white',
                textAlign: 'center',
                py: 1, // Padding on Y-axis
                px: 3, // Padding on X-axis
                position: 'relative',
                bottom: 0,
            }}
        >
            <Typography variant="body2" sx={{ mb: 1, color: 'white' }}>
                © {new Date().getFullYear()} HustleHub. All Rights Reserved.
            </Typography>
            <Box>
                <Link
                    href="/about"
                    color="inherit"
                    underline="hover"
                    sx={{ mx: 1 }}
                >
                    About
                </Link>
                <Link
                    href="/privacy"
                    color="inherit"
                    underline="hover"
                    sx={{ mx: 1 }}
                >
                    Privacy Policy
                </Link>
                <Link
                    href="/ContactUs"
                    color="inherit"
                    underline="hover"
                    sx={{ mx: 1 }}
                >
                    Contact
                </Link>
            </Box>
        </Box>
    );
};

export default Footer;
