import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import Home from './components/Home';
import Login from './components/Login';
import Register from './components/Register';
import Players from './components/Players';
import Rules from './components/Rules';
import Donate from './components/Donate';
import Bans from './components/Bans';
import Map from './components/Map';
import Team from './components/Team';
import Blog from './components/Blog';
import Leaderboard from './components/Leaderboard';
import Contact from './components/Contact';
import AdminPanel from './components/Admin';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/players" element={<Players />} />
            <Route path="/rules" element={<Rules />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/bans" element={<Bans />} />
            <Route path="/map" element={<Map />} />
            <Route path="/team" element={<Team />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<AdminPanel />} />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
}

export default App;
