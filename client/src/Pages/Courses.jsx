import React, { useState } from 'react';

const courses = [
  { name: 'SSC', description: 'Staff Selection Commission exam preparation.' },
  { name: 'Bank', description: 'Bank PO, Clerk, and other banking exams.' },
  { name: 'Railway', description: 'Railway Recruitment Board exam preparation.' }
];

export default function Courses() {
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <h1>Select a Course</h1>
      <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', margin: '2rem 0' }}>
        {courses.map(course => (
          <div
            key={course.name}
            style={{
              border: '1px solid #2a5298',
              borderRadius: '12px',
              padding: '1.5rem',
              minWidth: '150px',
              background: selected === course.name ? '#2a5298' : '#fff',
              color: selected === course.name ? '#fff' : '#2a5298',
              cursor: 'pointer',
              boxShadow: selected === course.name ? '0 2px 12px rgba(30,60,114,0.12)' : '0 1px 4px rgba(30,60,114,0.08)',
              transition: 'all 0.2s'
            }}
            onClick={() => setSelected(course.name)}
          >
            <h2 style={{ margin: '0 0 0.5rem 0' }}>{course.name}</h2>
            <p style={{ margin: 0 }}>{course.description}</p>
          </div>
        ))}
      </div>
      {selected && (
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <h2>You selected: {selected}</h2>
          <p>More details and resources for <b>{selected}</b> will be available soon.</p>
        </div>
      )}
    </div>
  );
}
