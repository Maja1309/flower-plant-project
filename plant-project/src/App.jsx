import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import DefaultPage from './views/DefaultPage'
import MyPlants from './views/MyPlants'
import About from './views/About'
import './App.css'

export default function App() {
  return (
    <div class="min-h-screen flex flex-col bg-gray-50 font-sans">
      <Header />
      
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<DefaultPage />} />
          <Route path="/my-plants" element={<MyPlants />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}