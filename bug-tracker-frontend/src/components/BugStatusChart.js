import React, { useEffect, useState } from 'react';
import axios from 'axios';
import styled from 'styled-components';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';

const Container = styled.div`
  padding: 20px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  margin-top: 30px;
`;

const Title = styled.h3`
  color: #ff9800;
  margin-bottom: 15px;
`;

const StatsRow = styled.div`
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
`;

const StatCard = styled.div`
  flex: 1;
  padding: 16px;
  border-radius: 12px;
  background-color: #f9f9f9;
  box-shadow: inset 0 0 4px rgba(0, 0, 0, 0.05);
  text-align: center;
`;

const Label = styled.div`
  font-size: 14px;
  color: #666;
`;

const Value = styled.div`
  font-size: 24px;
  font-weight: bold;
  margin-top: 4px;
`;

const BugStatusChart = () => {
  const [statusData, setStatusData] = useState([]);
  const [totalBugs, setTotalBugs] = useState(0);
  const [todayCount, setTodayCount] = useState(0);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get('http://localhost:8080/api/bugs/stats', {
          headers: { Authorization: `Bearer ${token}` },
        });

        const statusConverted = Object.entries(res.data.statusCount || {}).map(([status, count]) => ({
          status,
          count,
        }));

        const todayTotal = Object.values(res.data.createdTodayCount || {}).reduce((a, b) => a + b, 0);

        setStatusData(statusConverted);
        setTotalBugs(res.data.totalBugs || 0);
        setTodayCount(todayTotal);
      } catch (error) {
        console.error('Error fetching bug stats:', error);
      }
    };

    fetchStats();
  }, [token]);

  return (
    <Container>
      <Title>Bug Overview</Title>
      <StatsRow>
        <StatCard>
          <Label>Total Bugs</Label>
          <Value>{totalBugs}</Value>
        </StatCard>
        <StatCard>
          <Label>Bugs Created Today</Label>
          <Value>{todayCount}</Value>
        </StatCard>
      </StatsRow>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={statusData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="status" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Bar dataKey="count" fill="#ff9800" />
        </BarChart>
      </ResponsiveContainer>
    </Container>
  );
};

export default BugStatusChart;
