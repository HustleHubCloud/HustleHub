import React , { useState, useEffect }  from 'react';
import { AppBar, Toolbar, Typography, Button} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/HustleHubLogo.png';

const Navbar = () => {
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false); // State to track login status
    const navigate = useNavigate();

    /**
     *  Logout handler function which removes the token and navigates user back to homepage on logout
     */
    const handleLogout = () => {
        localStorage.removeItem('token');
        // localStorage.removeItem('userRole');
        // localStorage.removeItem('isLoggedIn');
        window.dispatchEvent(new Event('authChange')); 
        navigate('/'); // Redirect to login page
    };

    /**
     * userEffect to listen to authchange events 
     */
    useEffect(() => {
        const handleAuthChange = () => {
            const token = localStorage.getItem('token');
            console.log('Token in Navbar:', token);
            setIsLoggedIn(!!token);
        };
    
        handleAuthChange();
    
        window.addEventListener('authChange', handleAuthChange);
    
        return () => {
            window.removeEventListener('authChange', handleAuthChange);
        };
    }, []);
    

    return (
        <AppBar position="static" color="primary">
            <Toolbar>
                {/* <img src={logo} alt="HustleHub logo"  /> */}
                
                
                <Typography variant="h6" sx={{ flexGrow: 1 }}>
                    HustleHub
                </Typography>
                <Button color="inherit" component={Link} to="/">Home</Button>
                {isLoggedIn ? (
                    <>
                     <Button color="inherit" onClick={handleLogout}>Logout</Button>
                    </>
                     
                ) : (
                    <>
                    <Button color="inherit" component={Link} to="/login">Login</Button>
                    <Button color="inherit" component={Link} to="/register">Register</Button>
                   </>
                  
                )}
            </Toolbar>
        </AppBar>
    );
};

export default Navbar;
