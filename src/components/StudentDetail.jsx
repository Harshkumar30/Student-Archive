import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, GraduationCap, Trophy, Mail } from 'lucide-react';
import './StudentDetail.css';

const StudentDetail = ({ students }) => {
  const { id } = useParams();
  const student = students.find((s) => s.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!student) {
    return <div className="detail-section">Student not found.</div>;
  }

  return (
    <div className="detail-section">
      <div className="detail-container">
        <Link to="/" className="back-link">
          <ChevronLeft size={16} /> Back to Archive
        </Link>
        
        <div className="detail-content">
          <div className="profile-section">
            <div className="profile-frame-large">
              {student.profileUrl ? (
                <img 
                  src={student.profileUrl} 
                  alt={student.name} 
                  className="profile-image-large"
                />
              ) : (
                <div className="profile-placeholder-large">
                  <GraduationCap size={120} />
                </div>
              )}
            </div>
          </div>
          
          <div className="student-content">
            <div className="student-header">
              <h1 className="student-name">{student.name}</h1>
              <p className="student-bio">
                {student.bio}
              </p>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
              <div style={{ backgroundColor: '#f5f5f5', borderRadius: '1.5rem', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', border: '1px solid #e5c279' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ backgroundColor: '#e5c279', padding: '0.75rem', borderRadius: '0.75rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}><GraduationCap size={20} color="#001629" /></div>
                  <div>
                    <span style={{ fontSize: '0.875rem', fontWeight: 'bold', color: '#666', marginBottom: '0.25rem', display: 'block' }}>Academic Rank</span>
                    <span style={{ fontSize: '0.875rem', fontWeight: 'bold', color: '#001629' }}>{student.year} Undergraduate</span>
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ backgroundColor: '#e5c279', padding: '0.75rem', borderRadius: '0.75rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}><Mail size={20} color="#001629" /></div>
                  <div>
                    <span style={{ fontSize: '0.875rem', fontWeight: 'bold', color: '#666', marginBottom: '0.25rem', display: 'block' }}>Archive ID</span>
                    <span style={{ fontSize: '0.875rem', fontWeight: 'bold', color: '#001629' }}>ID-00{student.id}-2026</span>
                  </div>
                </div>
              </div>
              
              <div style={{ backgroundColor: 'white', borderRadius: '1.5rem', border: '2px solid #e5c279', padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center', gap: '1.5rem' }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#001629' }}>Verified GPA</span>
                <span style={{ fontSize: '2rem', fontWeight: 'bold', color: '#e5c279', lineHeight: 1 }}>{student.gpa}</span>
                <div style={{ width: '4rem', height: '0.25rem', backgroundColor: '#e5c279', margin: '0 auto', borderRadius: '9999px' }}></div>
              </div>
            </div>
            
            <div className="achievements-section">
               <h3 style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: '600' }}>
                 <Trophy size={20} style={{ color: '#e5c279' }} /> Curated Achievements
               </h3>
               <ul className="achievements-list">
                 {student.achievements.map((item, idx) => (
                   <li key={idx} className="achievement-item">
                     <span style={{ fontSize: '0.875rem', fontWeight: 'bold' }}>0{idx + 1}</span>
                     <span className="achievement-text">{item}</span>
                   </li>
                 ))}
               </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetail;
