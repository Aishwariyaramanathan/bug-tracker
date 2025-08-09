import React from 'react';
import styled from 'styled-components';
import logo from '../assets/bugsnap-logo.png';
import { useNavigate } from 'react-router-dom';

const Nav = styled.nav`
  background-color: #000;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1.5rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: fixed;
  top: 0;
  left: 2;
  right: 0;
  z-index: 1000;
  height: 60px;
  width: 1280px;
`;

const Logo = styled.img`
  height: 32px;
  cursor: pointer;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.05);
  }
`;

const LogoutButton = styled.button`
  background-color: #ff9800;
  border: none;
  padding: 0.5rem 1rem;
  color: white;
  font-weight: 600;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;

  &:hover {
    background-color: #fb8c00;
    transform: translateY(-1px);
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
  }

  &:active {
    transform: translateY(0);
  }
`;

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/', { replace: true });
  };


  return (
    <Nav>
      <Logo 
        src={logo} 
        alt="BugSnap" 
      />
      <LogoutButton onClick={handleLogout}>Logout</LogoutButton>
    </Nav>
  );
};

export default Navbar;