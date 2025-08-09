import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import Navbar from './components/Navbar';
import GlobalStyle from './styles/GlobalStyles';
import BugList from './pages/BugList';
import UnifiedBugSearch from './pages/UnifiedBugSearch';
import CreateBug from './pages/CreateBug';
import BugDetail from './pages/BugDetail';
import Layout from './components/Layout';

function App() {
  const isAuthenticated = !!localStorage.getItem('token');

  return (
    <Router>
      <GlobalStyle />
      {isAuthenticated && <Navbar />}
      <Layout>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/search" element={<UnifiedBugSearch />} />
          <Route path="/bugs" element={isAuthenticated ? <BugList /> : <Navigate to="/" />} />
          <Route path="/create-bug" element={isAuthenticated ? <CreateBug /> : <Navigate to="/" />} />
          <Route path="/bugs/:id" element={<BugDetail />} />
          <Route path="*" element={<Navigate to={isAuthenticated ? "/dashboard" : "/"} />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;