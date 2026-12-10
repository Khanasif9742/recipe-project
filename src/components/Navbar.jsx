import React from 'react';
import './Styles/Navbar.css';

const Navbar = ({ toggleDarkMode, darkMode, onHomeClick }) => {
  return (
    <div className="navbar">
      <h1 className='logo' onClick={onHomeClick}>Recipe finder
        create by  K Asif
      </h1>
      <button onClick={toggleDarkMode} className='dark-btn'>
        {darkMode ? 'Light Mode' : 'Dark Mode'}
      </button>
    </div>
  );
};
export default Navbar;
