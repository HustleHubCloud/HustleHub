import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PostProjectForm from './components/PostProjectForm';
import PostReviewForm from './components/PostReviewForm';
import { Container } from '@mui/material';

function App() {
  // Example: categories and initial data for the form
  const categories = ['Web Development', 'Design', 'AI/ML', 'Content Writing', 'Other'];
  const initialData = {
    title: 'Build a Personal Portfolio Website',
    description: 'Looking for a freelance developer to build a personal portfolio.',
    budget: '500',
    daysToComplete: '30',
    deadline: '2024-12-15',
    tags: ['React', 'Portfolio', 'Developer'],
    category: 'Web Development',
  };

  return (
    <Router>
      <Navbar />
      <Container maxWidth="lg" sx={{ minHeight: '80vh', marginTop: 2 }}>
        <Routes>
          <Route
            path="/post-project"
            element={
              <PostProjectForm
                initialData={initialData} // Pre-fill the form with sample data
                categories={categories} // Provide custom categories
              />
            }
          />
          <Route
            path="/post-review"
            element={
              <PostReviewForm
             
              />
            }
          />
        </Routes>
      </Container>
      <Footer />
    </Router>
  );
}

export default App;
