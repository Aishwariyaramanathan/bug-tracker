import React, { useEffect, useState } from 'react';
import axios from 'axios';
import styled from 'styled-components';

const TableContainer = styled.div`
  margin-top: 30px;
  background: white;
  padding: 20px;
  border-radius: 16px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
`;

const Title = styled.h3`
  color: #ff9800;
  margin-bottom: 15px;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const Th = styled.th`
  text-align: left;
  padding: 12px;
  background: #f4f4f4;
  color: #333;
`;

const Td = styled.td`
  padding: 12px;
  border-top: 1px solid #eee;
`;

const StatusBadge = styled.span`
  padding: 4px 10px;
  border-radius: 12px;
  background-color: ${({ status }) => {
    if (status === 'OPEN') return '#ffeb3b';
    if (status === 'IN_PROGRESS') return '#03a9f4';
    if (status === 'RESOLVED') return '#4caf50';
    return '#ddd';
  }};
  color: #000;
  font-size: 12px;
  font-weight: 500;
`;



const RecentBugsTable = () => {
  const [recentBugs, setRecentBugs] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchRecentBugs = async () => {
      try {
        const res = await axios.get('http://localhost:8080/api/bugs/recent', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRecentBugs(res.data);
      } catch (err) {
        console.error('Failed to fetch recent bugs', err);
      }
    };
    fetchRecentBugs();
  }, [token]);

  return (
    <TableContainer>
      <Title>Recent Bugs</Title>
      <Table>
        <thead>
          <tr>
            <Th>Title</Th>
            <Th>Status</Th>
            <Th>Created By</Th>
            <Th>Assigned To</Th>
            <Th>Created At</Th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(recentBugs) && recentBugs.length > 0 ? (
  recentBugs.map((bug) => (
    <tr key={bug.id}>
      <Td>{bug.title}</Td>
      <Td><StatusBadge>{bug.status}</StatusBadge></Td>
      <Td>{bug.createdBy}</Td>
      <Td>{bug.assignedTo ? bug.assignedTo.username : 'Unassigned'}</Td>
      <Td>{new Date(bug.createdAt).toLocaleString()}</Td>
    </tr>
  ))
) : (
  <tr>
    <td colSpan="4">No recent bugs found</td>
  </tr>
)}

              
        </tbody>
      </Table>
    </TableContainer>
  );
};

export default RecentBugsTable;
