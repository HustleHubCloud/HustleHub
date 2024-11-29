import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PostProjectForm from './components/PostProjectForm';
import PostReviewForm from './components/PostReviewForm';
import PostBid from './pages/postBid';
import ListAllBids from './pages/listAllBids';
import { Container } from '@mui/material';
import SignUp from './pages/SignUpForm';
import Login from './pages/LoginForm';
import HomePage from './pages/HomePage';
import HomeAdmin from './pages/HomeAdminPage';
import HomeClient from './pages/HomeClientPage';
import HomeFreelancer from './pages/HomeFreelancerPage';
import AuthenticatedRoute from './components/AuthenticatedRoute';
import CreateFreelancerProfile from './pages/CreateFreelancerProfileForm';
import ContactForm from './pages/ContactUsForm';
import store from './store';
import { Provider } from 'react-redux';

function App() {
  const categories = ['Web Development', 'Design', 'AI/ML', 'Content Writing', 'Other'];
  const roles = ['client', 'freelancer', 'admin'];
  const initialData = {
    title: 'Build a Personal Portfolio Website',
    description: 'Looking for a freelance developer to build a personal portfolio.',
    budget: '500',
    daysToComplete: '30',
    deadline: '2024-12-15',
    tags: ['React', 'Portfolio', 'Developer'],
    category: 'Web Development',
  };

  const initialProfileData = {
    description: 'Looking for a freelance developer to build a personal portfolio.',
    skills: ['HTML', 'CSS', 'JavaScript'],
    category: 'Web Development',
    pricing: '50',
    noOfDaysToComplete: '30',
    previousCompanies: ['TechCorp', 'WebDev Studios'],
    portfolio: 'https://www.freelancerportfolio.com/johndoe',
  };

  const initialRegisterData = {
    fullName: 'John Doe',
    email: 'john@gmail.com',
    password: '12341234',
    role: 'admin',
  };

  const initialLoginData = {
    email: 'john@gmail.com',
    password: '12341234',
  };

  return (
    <Provider store={store}>
      <Router>
        <Navbar />
        <Container maxWidth="lg" sx={{ minHeight: '80vh', marginTop: 2 }}>
          <Routes>
            <Route
              path="/post-project"
              element={
                <PostProjectForm
                  initialData={initialData}
                  categories={categories}
                />
              }
            />
            <Route path="/post-review" element={<PostReviewForm />} />
            <Route
              path="/register"
              element={<SignUp initialData={initialRegisterData} roles={roles} />}
            />
            <Route
              path="/post-profile/:userId"
              element={
                <CreateFreelancerProfile
                  initialData={initialProfileData}
                  categories={categories}
                />
              }
            />
            <Route
              path="/login"
              element={<Login initialData={initialLoginData} />}
            />
            <Route
              path="/HomeAdmin"
              element={
                <AuthenticatedRoute requiredRole="admin">
                  <HomeAdmin />
                </AuthenticatedRoute>
              }
            />
            <Route
              path="/HomeClient"
              element={
                <AuthenticatedRoute requiredRole="client">
                  <HomeClient />
                </AuthenticatedRoute>
              }
            />
            <Route
              path="/HomeFreelancer"
              element={
                <AuthenticatedRoute requiredRole="freelancer">
                  <HomeFreelancer />
                </AuthenticatedRoute>
              }
            />
            <Route path="/" element={<HomePage />} />
            <Route path="/ContactUs" element={<ContactForm />} />
            <Route path="/postbid" element={<PostBid />} />
            <Route path="/bids/projects/:projectId" element={<ListAllBids />} />
            </Routes>
        </Container>
        <Footer />
      </Router>
    </Provider>
  );
}

export default App;
