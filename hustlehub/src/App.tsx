import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PostProjectForm from './components/PostProjectForm';
import { Container } from '@mui/material';

function App() {
  return (
    <Router>
      <Navbar />
      <Container maxWidth="lg" sx={{ minHeight: '80vh', marginTop: 2 }}>
        <Routes>
          <Route path="/post-project" element={<PostProjectForm />} />
        </Routes>
      </Container>
      <Footer />
    </Router>
  );
}

export default App;
