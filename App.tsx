/**
 * App.tsx - Application Routing
 * 
 * This is the traffic controller of the application.
 * It decides which page component to show based on the URL in the browser bar.
 * 
 * Hierarchy:
 * LanguageProvider -> Router -> Layout -> Pages
 */

import React from 'react';
// HashRouter is used here for easier deployment (URLs look like /#/about)
// Routes and Route define the path mapping.
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import DestinationDetail from './pages/DestinationDetail';
import Gallery from './pages/Gallery';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import { LanguageProvider } from './contexts/LanguageContext';

function App() {
  return (
    // 1. LanguageProvider: Makes translation data available to ALL components inside.
    <LanguageProvider>
      {/* 2. Router: Enables navigation without page reloads (SPA behavior) */}
      <Router>
        {/* 3. Layout: Renders the Navbar and Footer */}
        <Layout>
          <Routes>
            {/* 4. Routes: Render specific components based on URL */}
            <Route path="/" element={<Home />} />
            <Route path="/destinations" element={<Destinations />} />
            
            {/* The ":id" is a variable. It matches /destinations/paris or /destinations/bali */}
            <Route path="/destinations/:id" element={<DestinationDetail />} />
            
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogDetail />} />
          </Routes>
        </Layout>
      </Router>
    </LanguageProvider>
  );
}

export default App;