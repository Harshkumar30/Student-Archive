import React from 'react';
import { User, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './StudentCard.css';

const StudentCard = ({ student }) => {
  return (
    <div className="card-container">
      <div className="profile-frame-container">
        <div className="profile-frame">
          {student.profileUrl ? (
            <img 
              src={student.profileUrl} 
              alt={student.name} 
              className="profile-image" 
            />
          ) : (
            <div className="profile-placeholder">
              <User size={48} />
            </div>
          )}
        </div>
      </div>

      <div className="card-info">
        <span className="card-department">
          {student.department}
        </span>
        <h3 className="card-name">{student.name}</h3>
        <p className="card-bio">
          "{student.bio}"
        </p>
      </div>

      <div className="card-metadata">
        <div className="metadata-item">
          <span className="metadata-label">Current Year</span>
          <span className="metadata-value">{student.year}</span>
        </div>
        <div className="metadata-divider"></div>
        <div className="metadata-item">
          <span className="metadata-label">Current Year</span>
          <span className="metadata-value">{student.year}</span>
        </div>
        <div className="metadata-divider"></div>
        <div className="metadata-item">
          <span className="metadata-label">Cumulative GPA</span>
          <span className="metadata-value">{student.gpa}</span>
        </div>
      </div>

      <Link 
        to={`/student/${student.id}`} 
        className="view-link"
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', width: '100%', padding: '0.75rem', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 'bold', letterSpacing: '0.1em', textDecoration: 'none', backgroundColor: '#e5c279', color: '#001629', borderRadius: '0.5rem', transition: 'all 0.3s ease' }}
      >
        View Full Archive <ArrowUpRight size={14} />
      </Link>
    </div>
  );
};

export default StudentCard;
