import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import { Link } from 'react-router-dom';


const Wrapper = styled.div`
  padding: 30px;
`;

const Heading = styled.h2`
  color: #ff9800;
  margin-bottom: 20px;
`;

const FilterBar = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 20px;

  input, select {
    padding: 10px;
    border-radius: 8px;
    border: 1px solid #ccc;
  }
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  background: white;
  box-shadow: 0 0 8px rgba(0,0,0,0.05);
  border-radius: 10px;
  overflow: hidden;
`;

const Thead = styled.thead`
  background-color: #f5f5f5;
  text-align: left;
`;

const Th = styled.th`
  padding: 12px 16px;
  color: #333;
`;

const Td = styled.td`
  padding: 12px 16px;
  border-bottom: 1px solid #eee;
`;

const BugList = () => {
  const [bugs, setBugs] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchBugs = async () => {
      try {
        const res = await axios.get('http://localhost:8080/api/bugs/by-user', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setBugs(res.data);
        setFiltered(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchBugs();
  }, [token]);

  useEffect(() => {
    let result = bugs;

    if (search) {
      result = result.filter(b =>
        b.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (statusFilter) {
      result = result.filter(b => b.status === statusFilter);
    }

    setFiltered(result);
  }, [search, statusFilter, bugs]);

  return (
    <Wrapper>
      <Heading>Your Bugs</Heading>
      <FilterBar>
        <input
          type="text"
          placeholder="Search by title"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All Status</option>
          <option value="OPEN">Open</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="FIXED">Fixed</option>
          <option value="CLOSED">Closed</option>
        </select>
      </FilterBar>

      <Table>
        <Thead>
          <tr>
            <Th>Title</Th>
            <Th>Status</Th>
            <Th>Created By</Th>
            <Th>Assigned To</Th>
            <Th>Created At</Th>
          </tr>
        </Thead>
        <tbody>
          {filtered.map((bug) => (
            <tr key={bug.id}>
              <Td>
  <Link to={`/bugs/${bug.id}`}>{bug.title}</Link>
</Td>
              <Td>{bug.status}</Td>
              <Td>{bug.createdBy}</Td>
              <Td>{bug.assignedTo || 'Unassigned'}</Td>
              <Td>{new Date(bug.createdAt).toLocaleString()}</Td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Wrapper>
  );
};

export default BugList;
