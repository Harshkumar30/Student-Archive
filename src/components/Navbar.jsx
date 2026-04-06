import React, { useState } from 'react';
import { BookOpen, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { initialStudents } from '../data/students.js';
import './Navbar.css';

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <nav className="glass-nav">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <BookOpen size={24} style={{ color: '#e5c279' }} />
          <span style={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.875rem' }}>Student Archive</span>
        </Link>
        <div className="nav-dropdown-container" onMouseEnter={() => setIsDropdownOpen(true)} onMouseLeave={() => setIsDropdownOpen(false)}>
          <button className="nav-archive-btn" onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
            <span>Archive</span>
            <ChevronDown size={16} style={{ transition: 'transform 0.3s ease', transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
          </button>
          {isDropdownOpen && (
            <div className="nav-dropdown" onMouseEnter={() => setIsDropdownOpen(true)}>
              {initialStudents.map((student) => (
                <Link 
                  key={student.id}
                  to={`/student/${student.id}`}
                  className="nav-dropdown-item"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  <div className="dropdown-item-profile">
                    {student.profileUrl && (
                      <img src={student.profileUrl} alt={student.name} />
                    )}
                  </div>
                  <div className="dropdown-item-info">
                    <div className="dropdown-item-name">{student.name}</div>
                    <div className="dropdown-item-dept">{student.department}</div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
