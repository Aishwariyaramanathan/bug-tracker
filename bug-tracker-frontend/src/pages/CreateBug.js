import React, { useState } from 'react';
import styled from 'styled-components';
import axios from 'axios';

const Wrapper = styled.div`
  padding: 40px;
  max-width: 600px;
  margin: auto;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`;

const Title = styled.h2`
  color: #ff9800;
  margin-bottom: 20px;
  text-align: center;
`;

const Label = styled.label`
  display: block;
  margin: 10px 0 5px;
  font-weight: 500;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ccc;
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  height: 100px;
  border: 1px solid #ccc;
`;

const Select = styled.select`
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ccc;
`;

const Button = styled.button`
  background-color: #ff9800;
  color: white;
  padding: 12px 20px;
  border: none;
  margin-top: 20px;
  border-radius: 8px;
  width: 100%;
  font-weight: bold;
  cursor: pointer;

  &:hover {
    background-color: #fb8c00;
  }
`;

const Success = styled.p`
  color: green;
  text-align: center;
  font-weight: bold;
`;

const Error = styled.p`
  color: red;
  text-align: center;
  font-weight: bold;
`;

const CreateBug = () => {
  const [form, setForm] = useState({
    title: '',
    description: '',
    priority: 'LOW',
    assignedTo: '',
  });

  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');

    const token = localStorage.getItem('token');

    try {
      await axios.post('http://localhost:8080/api/bugs', form, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      setSuccess('Bug created successfully!');
      setForm({
        title: '',
        description: '',
        priority: 'LOW',
        assignedTo: '',
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Error creating bug.');
    }
  };

  return (
    <Wrapper>
      <Title>Create New Bug</Title>
      {success && <Success>{success}</Success>}
      {error && <Error>{error}</Error>}
      <form onSubmit={handleSubmit}>
        <Label>Title</Label>
        <Input name="title" value={form.title} onChange={handleChange} required />

        <Label>Description</Label>
        <TextArea name="description" value={form.description} onChange={handleChange} required />

        <Label>Priority</Label>
        <Select name="priority" value={form.priority} onChange={handleChange}>
          <option value="LOW">LOW</option>
          <option value="MEDIUM">MEDIUM</option>
          <option value="HIGH">HIGH</option>
          <option value="CRITICAL">CRITICAL</option>
        </Select>

        <Label>Assigned To</Label>
        <Input name="assignedTo" value={form.assignedTo} onChange={handleChange} required />

        <Button type="submit">Create Bug</Button>
      </form>
    </Wrapper>
  );
};

export default CreateBug;
