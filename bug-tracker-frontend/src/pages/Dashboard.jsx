import React from 'react';
import styled from 'styled-components';
import BugStatusChart from '../components/BugStatusChart';
import RecentBugsTable from '../components/RecentBugsTable';

const DashboardWrapper = styled.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const Heading = styled.h1`
  color: #ff9800;
  margin-bottom: 1.5rem;
  font-size: 2rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  span {
    color: #555;
    font-size: 1rem;
    font-weight: normal;
  }
`;

const WelcomeCard = styled.div`
  padding: 1.5rem;
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  margin-bottom: 2rem;
  p {
    margin: 0;
    color: #555;
    line-height: 1.6;
  }
`;

const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;

  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const Dashboard = () => {
  const username = localStorage.getItem('username') || 'User';

  return (
    <DashboardWrapper>
      <Heading>
        BugSnap Dashboard
        {username && <span>Welcome back, {username}</span>}
      </Heading>

      <WelcomeCard>
        <p>This is your bug tracking dashboard. Monitor and manage all your reported issues in one place.</p>
      </WelcomeCard>

      <DashboardGrid>
        <BugStatusChart />
        <RecentBugsTable />
      </DashboardGrid>
    </DashboardWrapper>
  );
};

export default Dashboard;