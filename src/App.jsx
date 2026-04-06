import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import HeroSection from './components/HeroSection.jsx';
import StudentGrid from './components/StudentGrid.jsx';
import StudentDetail from './components/StudentDetail.jsx';
import { initialStudents } from './data/students.js';

function App() {
  const students = initialStudents;

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route 
              path="/" 
              element={
                <>
                  <HeroSection />
                  <StudentGrid 
                    students={students} 
                  />
                </>
              } 
            />
            <Route 
              path="/student/:id" 
              element={<StudentDetail students={students} />} 
            />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;
