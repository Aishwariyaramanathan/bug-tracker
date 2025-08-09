import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { getUserRole } from '../context/AuthContext';
import { Bug, PlusCircle, Home, SearchIcon } from 'lucide-react';

const SidebarContainer = styled.div`
  width: 240px;
  min-width: 240px; /* Prevents shrinking */
  height: 100vh;
  background: #1e1e1e;
  color: #fff;
  display: flex;
  padding: 2rem 1rem;
  flex-direction: column;
  position: fixed; /* Changed from default to fixed */
  left: 0;
  top: 0;
  z-index: 10; /* Ensures proper stacking */
  overflow-y: auto; /* Allows scrolling if content exceeds height */
`;

const Logo = styled.h2`
  padding: 1rem;
  color: #ffa500;
  background-color: #2c2c2c;
  text-align: center;
  font-size: 1.5rem;
  margin-bottom: 2rem;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const NavLink = styled(Link)`
  display: flex;
  align-items: center;
  padding: 0.9rem 1rem;
  margin: 0.2rem 0;
  border-radius: 4px;
  text-decoration: none;
  color: ${({ active }) => (active ? '#ffa500' : '#ccc')};
  background: ${({ active }) => (active ? '#333' : 'transparent')};
  transition: all 0.2s ease;

  &:hover {
    background: #2e2e2e;
    color: #ffa500;
  }

  svg {
    margin-right: 10px;
    flex-shrink: 0;
  }
`;

const Spacer = styled.div`
  flex-grow: 1;
`;

const Footer = styled.div`
  padding: 0.8rem;
  font-size: 0.8rem;
  text-align: center;
  color: #888;
  background: #2c2c2c;
  margin-top: auto; /* Pushes footer to bottom */
`;


const role = getUserRole();

const Sidebar = () => {
  const { pathname } = useLocation();

  return (
    <SidebarContainer>
      <Logo>🐞 BugSnap</Logo>
      <NavLink to="/dashboard" active={pathname === '/dashboard' ? 1 : 0}>
        <Home size={18} /> Dashboard
      </NavLink>
      <NavLink to="/bugs" active={pathname.includes('/bugs') ? 1 : 0}>
        <Bug size={18} /> Bug List
      </NavLink>
      {role!=='ROLE_DEVELOPER' &&
        <NavLink to="/create-bug" active={pathname === '/create-bug' ? 1 : 0}>
        <PlusCircle size={18} /> Create Bug
      </NavLink>}
      <NavLink to="/search" active={pathname === '/search' ? 1 : 0}>
        <SearchIcon size={18} /> Search Bugs
      </NavLink>
      <Spacer />
      <Footer>© {new Date().getFullYear()} BugSnap</Footer>
    </SidebarContainer>
  );
};

export default Sidebar;