import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard'
import LoginPage from './components/LoginPage'
import ProfileDetails from './components/ProfileDetails';

function App() {


  return (
   <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
       <Route path="/profile/:id" element={<ProfileDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
