import logo from './logo.svg';
import './App.css';
import Login from './components/login';
import { useState } from 'react';
import DashBoard from './components/dashBoard';
import HomePage from './components/home';
import AboutUs from './components/About_us';
import Image from './assets/images/sam.png'
import { Link, Routes, Route } from 'react-router-dom';
import Groom from './components/groom';
import Bride from './components/Bride';
import Gallery from './components/gallery';
import LeafletMap from './components/map';

// ❗ Renamed from "Route" → "AppRoutes"
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about_us" element={<AboutUs />} />
      <Route path="/groom" element={<Groom/>} />
      <Route path='/bride' element={<Bride/>}/>
      <Route path='/gallery' element={<Gallery/>}/>
      <Route path='/map' element={<LeafletMap/>}/>
    </Routes>
  );
}

function Nav({ toggle }) {
  const navlist = [
    { path: '/', label: 'Home' },
    { path: '/about_us', label: 'About us' },
    { path: '/groom', label: 'About the Groom'},
    {path:'/bride', label:'About the Bride'},
    {path:'/gallery', label:'Gallery'},
    {path:'/map', label:'Map'}
  ];

  return (
    <div
    className='nav-drawer'
      style={{height: '100vh', overflowY: 'auto' }}
      onClick={toggle}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          height: '250px',
          padding: 10,
        }}
      >
        <img
          style={{ width: '100%', height: '100%' }}
          src={Image}
          alt="imag"
        />
      </div>

      {navlist.map((navItem, index) => (
        <div
          key={index}
          style={{
            height: 40,
            width: '90%',
            backgroundColor: 'gray',
            display: 'flex',
            alignItems: 'center',
            paddingLeft: 10,
            marginBottom: 5,
            borderRadius: 4,
          }}
        >
          <Link
            style={{ color: 'white', textDecoration: 'none' }}
            to={navItem.path}
          >
            {navItem.label}
          </Link>
        </div>
      ))}

      <button
        style={{
          position: 'absolute',
          bottom: 10,
          left: 10,
          width: '90%',
        }}
      >
        About The App
      </button>
    </div>
  );
}

function App() {
  const [isOpen, setIsOpen] = useState(false);

  function toggle() {
    setIsOpen(!isOpen);
  }

  return (
    <div className="App">
      {isOpen && (
      <div
  style={{
    zIndex: 5000,
    position: 'fixed',
    top: 0,
    left: 0,
    height: '100vh',
    width: '90vw',
    backgroundColor: 'white',
  }}
>

          <Nav toggle={toggle} />
        </div>
      )}

      <div
        onClick={toggle}
        style={{
          zIndex:5000,
          padding: '10px',
          position: 'fixed',
          bottom: 10,
          right: 10,
          borderRadius: 50,
          width: 40,
          height: 40,
          display: 'flex',
          justifyContent: 'center',
          boxShadow: '2px 2px 2px grey',
          alignItems: 'center',
          backgroundColor: 'blue',
          color: 'white',
          fontSize: 12,
        }}
      >
        Menu
      </div>

      {/* Main page content */}
      <AppRoutes />
    </div>
  );
}

export default App;
