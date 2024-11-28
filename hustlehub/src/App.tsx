import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PostProjectForm from './components/PostProjectForm';
import PostReviewForm from './components/PostReviewForm';
import PostBid from './components/postBid';
import { Container } from '@mui/material';
import SignUp from './pages/SignUpForm';
import Login from './pages/LoginForm';
import HomePage from './pages/HomePage'
import HomeAdmin from './pages/HomeAdminPage';
import HomeClient from './pages/HomeClientPage';
import HomeFreelancer from './pages/HomeFreelancerPage';
import AuthenticatedRoute from './components/AuthenticatedRoute';
import CreateFreelancerProfile from './pages/CreateFreelancerProfileForm';
import ContactForm from './pages/ContactUsForm';
import store from './store';
import { Provider } from 'react-redux';

function App() {
  // Example: categories and initial data for the form
  const categories = ['Web Development', 'Design', 'AI/ML', 'Content Writing', 'Other'];
  const roles = ['client', 'freelancer', 'admin']
  const initialData = {
    title: 'Build a Personal Portfolio Website',
    description: 'Looking for a freelance developer to build a personal portfolio.',
    budget: '500',
    daysToComplete: '30',
    deadline: '2024-12-15',
    tags: ['React', 'Portfolio', 'Developer'],
    category: 'Web Development',
  };

  const initialProfieData = {
    description: 'Looking for a freelance developer to build a personal portfolio.',
    skills: ['HTML', 'CSS', 'JavaScript'],
    category: 'Web Development',
    pricing: '50',
    noOfDaysToComplete: '30',
    previousCompanies: [
      "TechCorp",
      "WebDev Studios"
    ],
    portfolio: "https://www.freelancerportfolio.com/johndoe",
  };

  const initialRegisterData = {
    fullName: 'JohnDoe',
    email: 'john@gmail.com',
    password: '12341234',
    role: 'admin',
  };

  const initialLoginData = {
    email: 'john@gmail.com',
    password: '12341234',
  };



  return (
    <Router>
      <Navbar />
      <Container maxWidth="lg" sx={{ minHeight: '80vh', marginTop: 2 }}>
        <Routes>
          <Route path="/post-project"
            element={
              <Provider store={store}>
                <PostProjectForm
                  initialData={initialData} // Pre-fill the form with sample data
                  categories={categories} // Provide custom categories
                />
              </Provider>
            }
          />

          <Route
            path="/post-review"
            element={
              <PostReviewForm

              />
            }
          />

          <Route
            path="/register"
            element={
              <SignUp
                initialData={initialRegisterData} // Pre-fill the form with sample data
                roles={roles} // Provide custom categories
              />
            }
          />
          <Route
            path="/post-profile/:userId"
            element={
              <CreateFreelancerProfile
                initialData={initialProfieData} // Pre-fill the form with sample data
                categories={categories} // Provide custom categories

              />
            }
          />
          <Route
            path="/login"
            element={
              <Login
                initialData={initialLoginData} // Pre-fill the form with sample data
              />
            }
          />
          <Route
            path="/HomeAdmin"
            element={
              <AuthenticatedRoute requiredRole="admin">
                <HomeAdmin
                />
              </AuthenticatedRoute>
            }

          />
          <Route
            path="/HomeClient"
            element={
              <AuthenticatedRoute requiredRole="client">

                <HomeClient
                />
              </AuthenticatedRoute>
            }

          />
          <Route
            path="/HomeFreelancer"
            element={
              <AuthenticatedRoute requiredRole="freelancer">

                <HomeFreelancer
                />
              </AuthenticatedRoute>
            }

          />
          <Route
            path="/"
            element={
              <HomePage
              />

            }
          />
          <Route
            path="/ContactUs"
            element={
              <ContactForm
              />

            }
          />
          <Route path='/postbid' element={
            <PostBid />
          }

          />

        </Routes>
      </Container>
      <Footer />
    </Router>
  );
}

export default App;
