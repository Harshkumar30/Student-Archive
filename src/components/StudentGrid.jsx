import React from 'react';
import StudentCard from './StudentCard.jsx';
import './StudentGrid.css';

const StudentGrid = ({ students }) => {
  return (
    <section className="grid-section">
      <div className="grid-container">
        <div className="grid-header">
          <div className="grid-title-section">
            <h2 className="grid-title">Student Archive Gallery</h2>
            <p className="grid-subtitle">
              Showcasing the high-performance students of the current academic year. Detailed academic records and personal achievements curated for excellence.
            </p>
          </div>
        </div>

        <div className="archive-grid">
          {students.map((student) => (
            <StudentCard 
              key={student.id} 
              student={student} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StudentGrid;
