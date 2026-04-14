
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router';
import Home from './components/Home';

import Details from './components/detail';
import Selected from './components/Selected';
import Profile from './components/profile';



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/details" element={<Details />} />
        <Route path="/Selected" element={<Selected />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
