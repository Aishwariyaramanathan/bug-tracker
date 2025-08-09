import React from "react";
import styled from "styled-components";
import Sidebar from "./Sidebar";

const LayoutWrapper = styled.div`
  display: flex;
  min-height: 100vh;
  width: 100%;
  padding-top: 60px; /* Match navbar height */
  overflow: hidden; /* Prevents unwanted scrolling */
`;

const MainContent = styled.main`
  flex: 1;
  padding: 2rem;
  background-color: #f2f2f2;
  margin-left: 240px; /* Match sidebar width */
  min-height: 100vh;
  
  @media (max-width: 768px) {
    margin-left: 0;
    padding: 1rem;
  }
`;

const Layout = ({ children }) => {
  return (
    <LayoutWrapper>
      <Sidebar />
      <MainContent>{children}</MainContent>
    </LayoutWrapper>
  );
};

export default Layout;