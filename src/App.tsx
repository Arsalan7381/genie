import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navigation from './components/Layout/Navigation';
import Dashboard from './pages/Dashboard';
import Upload from './pages/Upload';
import Study from './pages/Study';
import Flashcards from './pages/Flashcards';
import Quiz from './pages/Quiz';
import Tutor from './pages/Tutor';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 lg:flex">
        <Navigation />
        <div className="flex-1 lg:pl-64">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/upload" element={<Upload />} />
            <Route path="/study" element={<Study />} />
            <Route path="/flashcards" element={<Flashcards />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/tutor" element={<Tutor />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;