import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import axios from 'axios';
import { getUserFromToken } from '../utils/auth';

const Container = styled.div`
  padding: 30px;
  max-width: 800px;
  margin: auto;
`;

const Heading = styled.h2`
  color: #ff9800;
  margin-bottom: 15px;
`;

const Info = styled.div`
  margin-bottom: 20px;
  p span {
    font-weight: bold;
  }
`;

const Select = styled.select`
  padding: 10px;
  border-radius: 6px;
  margin-top: 10px;
`;

const Button = styled.button`
  margin-top: 10px;
  background-color: #ff9800;
  color: white;
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
`;

const CommentBox = styled.textarea`
  width: 100%;
  padding: 12px;
  margin-top: 20px;
  border-radius: 8px;
  border: 1px solid #ccc;
`;

const CommentList = styled.ul`
  margin-top: 20px;
  list-style: none;
  padding: 0;
`;

const CommentItem = styled.li`
  background: #f1f1f1;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 10px;
  span {
    font-weight: bold;
  }
`;

const BugDetail = () => {
  const { id } = useParams();
  const [bug, setBug] = useState(null);
  const [comments, setComments] = useState([]);
  const [newStatus, setNewStatus] = useState('');
  const [newComment, setNewComment] = useState('');

  const token = localStorage.getItem('token');
  const currentUser = getUserFromToken();
  const userRole = currentUser?.role;

  useEffect(() => {
    const fetchBugDetails = async () => {
      try {
        const res = await axios.get(`http://localhost:8080/api/bugs/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setBug(res.data);
      } catch (err) {
        console.error("Error fetching bug details:", err);
      }
    };

    const fetchComments = async () => {
      try {
        const res = await axios.get(`http://localhost:8080/api/bugs/${id}/comments`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setComments(res.data || []);
      } catch (err) {
        console.error("Error fetching comments:", err);
      }
    };

    fetchBugDetails();
    fetchComments();
  }, [id, token]);

  const handleStatusUpdate = async () => {
    if (!newStatus) return;
    try {
      await axios.put(
        `http://localhost:8080/api/bugs/${id}`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setBug({ ...bug, status: newStatus });
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  const handleAddComment = async () => {
    if (!newComment.trim()) return;

    try {
      await axios.post(
        `http://localhost:8080/api/bugs/${id}/comments`,
        newComment,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "text/plain",
          },
        }
      );

      const res = await axios.get(`http://localhost:8080/api/bugs/${id}/comments`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setComments(res.data || []);
      setNewComment("");
    } catch (err) {
      console.error("Error adding comment:", err);
    }
  };

  if (!bug) return <Container>Loading bug details...</Container>;

  // Role-based UI
  const canUpdateStatus = userRole === "ROLE_DEVELOPER" || userRole === "ROLE_ADMIN" || userRole === "ROLE_PROJECT_MANAGER";

  return (
    <Container>
      <Heading>Bug Details</Heading>
      <Info>
        <p><span>Title:</span> {bug.title}</p>
        <p><span>Description:</span> {bug.description}</p>
        <p><span>Status:</span> {bug.status}</p>
        <p><span>Priority:</span> {bug.priority}</p>
        <p><span>Assigned To:</span> {bug.assignedTo?.username || 'Not assigned'}</p>
      </Info>

      {canUpdateStatus && (
        <>
          <Select value={newStatus} onChange={(e) => setNewStatus(e.target.value)}>
            <option value="">--Update Status--</option>
            <option value="OPEN">Open</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="RESOLVED">Resolved</option>
            <option value="CLOSED">Closed</option>
          </Select>
          <Button onClick={handleStatusUpdate}>Update Status</Button>
        </>
      )}

      
          <CommentBox
            rows={4}
            placeholder="Write your comment here..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
          />
          <Button onClick={handleAddComment}>Add Comment</Button>
        

      <Heading>Comments</Heading>
      <CommentList>
        {comments.length > 0 ? (
          comments.map((cmt) => (
            <CommentItem key={cmt.id}>
              <p><span>{cmt.author}:</span> {cmt.content}</p>
              <small>{new Date(cmt.createdAt).toLocaleString()}</small>
            </CommentItem>
          ))
        ) : (
          <p>No comments yet. Be the first to comment!</p>
        )}
      </CommentList>
    </Container>
  );
};

export default BugDetail;
