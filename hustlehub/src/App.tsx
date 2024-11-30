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
import ContactForm from './pages/ContactUsForm';
import store from './store';
import { Provider } from 'react-redux';
import ProjectListing from './components/ProjectListing';
import EditProjectForm from './components/EditProject';
import ProjectDetail from './components/ProjectDetail';
import PostFreelancerProfileForm from './components/PostFreelancerProfileForm'; 
import ProfileList from './components/FreelancerProfileListing';
import EditFreelancerProfile from "./components/EditFreelancerProfile";
import FreelancerDetail from './components/FreelancerDetail';
import ProjectDetailFreelancer from './components/ProjectDetailFreelancer';
import AboutUsPage from './pages/AboutUsPage';
import PrivatePolicyPage from './pages/PrivatePolicyPage';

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

  // const updateData = {
  //   _id: '12345',
  //   title: 'Build a Personal Portfolio Website',
  //   description: 'Looking for a freelance developer to build a personal portfolio.',
  //   budget: 500,
  //   daysToComplete: 30,
  //   deadline: '2024-12-15',
  //   tags: ['React', 'Portfolio', 'Developer'],
  //   category: 'Web Development',
  //   clientId: '54321',
  //   postedAt: '2024-11-01',
  //   status: 'Open',
  //   currentBidCount: 3,
  //   minimumBid: 50,
  //   averageBid: 100,
  // };

  const initialProfieData = {
    description: 'Experienced web developer specializing in full-stack development.',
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
          <Route path="/project-list"
            element={
              <Provider store={store}>
                <ProjectListing
                />
              </Provider>
            }
          />
          <Route
            path="/edit-project/:projectId"
            element={
              <Provider store={store}>
                <EditProjectForm
                  categories={categories} // Provide categories to the edit form
                />
              </Provider>
            }
          />
          <Route
            path="/view-project/:projectId"
            element={
              <Provider store={store}>
                <ProjectDetail
                />
              </Provider>
            }
          />
          <Route
            path="/view-project-freelancer/:projectId"
            element={
              <Provider store={store}>
                <ProjectDetailFreelancer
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
          <Route path="/post-profile/:userId"
            element={
              <Provider store={store}>
                <PostFreelancerProfileForm
                  initialData={initialProfieData} // Pre-fill the form with sample data
                  categories={categories} // Provide custom categories
                />
              </Provider>
            }
          />
          <Route path="/profile-list"
            element={
              <Provider store={store}>
                <ProfileList
                />
              </Provider>
            }
          />
          <Route
            path="/view-profile/:profileId"
            element={
              <Provider store={store}>
                <FreelancerDetail
                />
              </Provider>
            }
          />
          <Route
            path="/edit-profile/:profileId"
            element={
              <Provider store={store}>
                <EditFreelancerProfile
                  categories={categories} // Provide categories to the edit form
                />
              </Provider>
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
              <Provider store={store}>
                <AuthenticatedRoute requiredRole="freelancer">

                  <HomeFreelancer
                  />
                </AuthenticatedRoute>
              </Provider>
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
          <Route
            path="/about"
            element={
              <AboutUsPage

              />
            }
          />
          <Route
            path="/privacy"
            element={
              <PrivatePolicyPage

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
