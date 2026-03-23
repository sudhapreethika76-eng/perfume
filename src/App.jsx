import React from 'react';
import './App.css';
import Home from './components/Home';
import Products from './components/Products';
import About from './components/About';
import Contact from './components/Contact';
import Login from './components/Login';
import Sign from './components/Sign';
import DarkVeil from './components/DarkVeil';



import { HashRouter,Routes,Route } from 'react-router-dom';

function App() {


  return (
    <>
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }}>
        <DarkVeil hueShift={0} noiseIntensity={0} scanlineIntensity={0} warpAmount={0} speed={0.5} />
      </div>
       <HashRouter> <Routes>
        <Route path="/" element={<Home/>}/>
         <Route path="/Products" element={<Products/>}/>
         <Route path="/About" element={<About/>}/>
         <Route path="/Contact" element={<Contact/>}/>
        <Route path="/Login" element={<Login/>}/>
        <Route path="/Sign" element={<Sign/>}/>
        
        </Routes></HashRouter>
    </>
  );
}

export default App;
