import React, { useState, useMemo } from 'react';
import './App.css';

const App = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const students = [
    { id: 1, name: 'Alice Johnson', rollNumber: 'CS001', course: 'Computer Science', year: '3rd Year' },
    { id: 2, name: 'Bob Smith', rollNumber: 'EE002', course: 'Electrical Engineering', year: '2nd Year' },
    { id: 3, name: 'Charlie Brown', rollNumber: 'ME003', course: 'Mechanical Engineering', year: '4th Year' },
    { id: 4, name: 'Diana Prince', rollNumber: 'CS004', course: 'Computer Science', year: '1st Year' },
    { id: 5, name: 'Edward Wilson', rollNumber: 'CE005', course: 'Civil Engineering', year: '3rd Year' },
    { id: 6, name: 'Fiona Davis', rollNumber: 'BT006', course: 'Biotechnology', year: '2nd Year' },
    { id: 7, name: 'George Miller', rollNumber: 'CS007', course: 'Computer Science', year: '4th Year' },
    { id: 8, name: 'Hannah Lee', rollNumber: 'EE008', course: 'Electrical Engineering', year: '1st Year' },
    { id: 9, name: 'Ian Thompson', rollNumber: 'ME009', course: 'Mechanical Engineering', year: '3rd Year' },
    { id: 10, name: 'Julia Roberts', rollNumber: 'CS010', course: 'Computer Science', year: '2nd Year' }
  ];

  const filteredStudents = useMemo(() => {
    if (!searchTerm) return students;
    
    return students.filter(student =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>Student Portal</h1>
          <p>Manage and search student records</p>
        </header>

        <div className="search-section">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search by name or roll number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <div className="search-icon">🔍</div>
          </div>
          <div className="results-count">
            {filteredStudents.length} student{filteredStudents.length !== 1 ? 's' : ''} found
          </div>
        </div>

        <div className="students-grid">
          {filteredStudents.length > 0 ? (
            filteredStudents.map(student => (
              <div key={student.id} className="student-card">
                <div className="student-header">
                  <h3 className="student-name">{student.name}</h3>
                  <span className="roll-number">{student.rollNumber}</span>
                </div>
                <div className="student-details">
                  <p className="course">{student.course}</p>
                  <p className="year">{student.year}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="no-results">
              <div className="no-results-icon">📚</div>
              <h3>No students found</h3>
              <p>Try adjusting your search terms</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;