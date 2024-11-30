import './LandingPage.css'; // Add your styles here
import shriyaPhoto from '../images/Shriya.jpg';

export default function HomePage() {
    return (
        <div className="landing-page">
            {/* Hero Section */}
            <header className="hero">
                <div className="hero-content">
                    <h1>Welcome to HustleHub</h1>
                    <p>Where clients and freelancers collaborate seamlessly.</p>
                </div>
            </header>

            {/* Features Section */}
            <section className="features">
                <h2>Why Choose HustleHub?</h2>
                <div className="features-list">
                    <div className="feature">
                        <h3>Post Projects Easily</h3>
                        <p>Clients can list their projects with required skills, timelines, and budgets in minutes.</p>
                    </div>
                    <div className="feature">
                        <h3>Find Qualified Freelancers</h3>
                        <p>Freelancers can showcase their expertise and connect with the right projects.</p>
                    </div>
                    <div className="feature">
                        <h3>Secure Payments</h3>
                        <p>Manage contracts and payments efficiently through our secure platform.</p>
                    </div>
                    <div className="feature">
                        <h3>Reviews and Feedback</h3>
                        <p>Clients can provide feedback to help freelancers grow and ensure project satisfaction.</p>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="testimonials">
                <h2>What Our Users Say</h2>
                <div className="testimonial">
                    <p>
                        "HustleHub helped me find the perfect freelancer for my project. The process was seamless, and the results were exceptional!"
                    </p>
                    <p className="author">- John Doe, Client</p>
                </div>
                <div className="testimonial">
                    <p>
                        "I’ve worked on multiple projects through HustleHub. The platform makes collaboration easy and stress-free."
                    </p>
                    <p className="author">- Jane Smith, Freelancer</p>
                </div>
            </section>

            <section className="testimonials-authors">
                <h2>Meet the Authors</h2>
                <div className="authors-list">
                    <div className="author-card">
                        <img
                            src="https://via.placeholder.com/150"
                            alt="Divya Prakash"
                            className="author-photo"
                        />
                        <p className="author-name">Divya Prakash</p>
                        <p className="author-specialization">Specializing in React-Redux</p>
                    </div>
                    <div className="author-card">
                        <img
                            src="https://via.placeholder.com/150"
                            alt="Priyanka Basavaraj Bhadrappanavar"
                            className="author-photo"
                        />
                        <p className="author-name">Priyanka Basavaraj Bhadrappanavar</p>
                        <p className="author-specialization">Specializing in React-Redux</p>
                    </div>
                    <div className="author-card">
                        <img
                            src="https://via.placeholder.com/150"
                            alt="Shivani Sugurushetty"
                            className="author-photo"
                        />
                        <p className="author-name">Shivani Sugurushetty</p>
                        <p className="author-specialization">Specializing in React-Redux</p>
                    </div>
                    <div className="author-card">
                        <img
                            src={shriyaPhoto}
                            alt="Shriya Pratapwar"
                            className="author-photo"
                        />
                        <p className="author-name">Shriya Pratapwar</p>
                        <p className="author-specialization">Specializing in React-Redux</p>
                    </div>
                </div>
            </section>


        </div>
    );
}