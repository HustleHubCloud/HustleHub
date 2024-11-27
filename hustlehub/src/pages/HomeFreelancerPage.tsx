import {  Button, Box} from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function Home() {
    const user = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user') as string) : null;
    const navigate = useNavigate();
    return (
        <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            padding="16px"
            sx={{
                borderBottom: '1px solid #ddd',
            }}
        >
            <h1 style={{ margin: 0 }}>Hello Freelancer</h1>
            <Button
                variant="contained"
                color="primary"
                size="large"
                sx={{
                    backgroundColor: 'primary.main',
                    color: '#FFF',
                    fontWeight: 'bold',
                    borderRadius: '8px',
                    padding: '12px 16px',
                    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
                }}
                onClick={() => navigate(`/post-profile/${user.id}`)}
            >
                Create New Profile
            </Button>
        </Box>
    );
}
