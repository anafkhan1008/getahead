import { useState } from 'react';
import Navbar from './Components/Navbar.jsx';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import Courses from './Pages/Courses.jsx';
import About from './Pages/About.jsx';
import Blog from './Pages/Blog.jsx';
import Contact from './Pages/Contact.jsx';
import Login from './Pages/Login.jsx';
import Signup from './Pages/Signup.jsx';

function App() {
  return (
    <>
      <Navbar />
      <div className="app-content">
        <Routes>
          <Route path="/" element={<h1>Hello, Home!</h1>} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
