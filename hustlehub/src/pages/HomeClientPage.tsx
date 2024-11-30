import { Button } from "@mui/material"
import { useNavigate } from "react-router-dom"
import ProjectListing from "../components/ProjectListing";

export default function Home() {
    const navigate = useNavigate();
    return (
        <>
            <Button onClick={() => navigate('/post-project')} variant="contained"
                color="primary"
                size="large"
            >
                Post Project
            </Button>
            <ProjectListing />
        </>
    )

}