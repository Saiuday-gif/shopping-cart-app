import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ItemList from './components/ItemList';
import Login from './components/Login';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Routes>
        <Route path="/" element={<ItemList />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  );
}

export default App;