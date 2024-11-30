import React from "react";
import {
    AccountCircle,
    CheckCircle,
    Group,
    DirectionsRun,
    Payment
} from "@mui/icons-material";
import "./AboutUsPage.css"; // Import the corresponding CSS file

const AboutUsPage: React.FC = () => {
    return (
        <div className="about-us-page">
            {/* About Section */}
            <section className="about-section">
                <h1>About HustleHub</h1>
                <p>
                    HustleHub is a digital platform that connects clients and freelancers to work on projects seamlessly. Clients can post their project requirements, timelines, and budgets, while freelancers can browse listings, showcase their skills, and get selected for their desired projects.
                </p>
                <p>
                    Our goal is to create a hassle-free experience for both clients and freelancers, offering tools for contract management, secure payments, and timely reviews.
                </p>
            </section>

            {/* Mission Section */}
            <section className="mission-section">
                <h2><DirectionsRun /> Our Mission</h2>
                <p>
                    At HustleHub, we aim to revolutionize the way businesses and freelancers collaborate. By offering a transparent, reliable, and efficient platform, we empower clients to find the best talent for their projects, while helping freelancers to grow and succeed in their careers.
                </p>
            </section>

            {/* Our Values Section */}
            <section className="values-section">
                <h2><Group /> Our Values</h2>
                <p>
                    At HustleHub, we are driven by core values that guide our approach to business and the freelancer-client experience:
                </p>
                <ul>
                    <li><CheckCircle /> <strong>Integrity:</strong> We believe in honesty and transparency at every step of the process.</li>
                    <li><CheckCircle /> <strong>Collaboration:</strong> We foster an environment where clients and freelancers work together toward common goals.</li>
                    <li><CheckCircle /> <strong>Innovation:</strong> We continually improve our platform to provide better tools and experiences for our users.</li>
                    <li><CheckCircle /> <strong>Respect:</strong> We value the contributions of both clients and freelancers, promoting a culture of mutual respect.</li>
                </ul>
            </section>

            {/* How It Works Section */}
            <section className="how-it-works-section">
                <h2><AccountCircle /> How It Works</h2>
                <p>
                    HustleHub is designed to make the entire project workflow smooth and efficient for both clients and freelancers:
                </p>
                <div className="steps">
                    <div className="step">
                        <h3>Step 1: Client Posts a Project</h3>
                        <p>Clients can easily post their project with details like required skills, budget, and timeline.</p>
                    </div>
                    <div className="step">
                        <h3>Step 2: Freelancer Browses and Bids</h3>
                        <p>Freelancers browse the project listings, review the requirements, and submit their bids with a proposal.</p>
                    </div>
                    <div className="step">
                        <h3>Step 3: Client Reviews Bids</h3>
                        <p>Clients review the submitted bids, evaluate the freelancers based on their expertise, and select the best match for the project.</p>
                    </div>
                    <div className="step">
                        <h3>Step 4: Contract Agreement</h3>
                        <p>Once a freelancer is selected, a contract is created to outline the terms and expectations for both parties.</p>
                    </div>
                    <div className="step">
                        <h3>Step 5: Payment and Review</h3>
                        <p>After the project is completed, payment is processed securely, and both the client and freelancer provide feedback on their experience.</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutUsPage;
