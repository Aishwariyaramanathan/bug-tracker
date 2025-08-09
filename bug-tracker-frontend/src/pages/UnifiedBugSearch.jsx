import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaBug, FaUser, FaCalendarAlt } from 'react-icons/fa';

const API_BASE = 'http://localhost:8080/api';

const statusColors = {
  Open: 'bg-yellow-100 text-yellow-800',
  Closed: 'bg-green-100 text-green-800',
  InProgress: 'bg-blue-100 text-blue-800',
  // Add more statuses as needed
};

const UnifiedBugSearch = () => {
  const [filterType, setFilterType] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [bugs, setBugs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleFilterChange = (e) => {
    setFilterType(e.target.value);
    setInputValue('');
    setError('');
    setBugs([]);
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleSearch = async () => {
    setLoading(true);
    setError('');
    setBugs([]);

    const token = localStorage.getItem('token');
    try {
      let url = '';
      let params = {};

      // Construct endpoint and params
      if (['title', 'status', 'assignedTo'].includes(filterType)) {
        url = `${API_BASE}/bugs/search`;
        params[filterType] = inputValue;
      } else if (filterType === 'exactDate') {
        url = `${API_BASE}/bugs/filter-by-date`;
        params.exactDate = inputValue;
      } else if (filterType === 'createdAfter') {
        url = `${API_BASE}/bugs/filter-by-date`;
        params.createdAfter = inputValue;
      } else if (filterType === 'createdBefore') {
        url = `${API_BASE}/bugs/filter-by-date`;
        params.createdBefore = inputValue;
      } else if (filterType === 'betweenDates') {
        const [start, end] = inputValue.split(',');
        url = `${API_BASE}/bugs/filter-by-date`;
        params.createdAfter = start?.trim();
        params.createdBefore = end?.trim();
      } else {
        setError('Please select a valid filter option');
        setLoading(false);
        return;
      }

      const response = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${token}`
        },
        params
      });

      setBugs(response.data);
    } catch (err) {
      console.error("Error fetching data", err);
      setError("Failed to fetch bugs. Please check input or try again.");
    } finally {
      setLoading(false);
    }
  };

  const renderInputField = () => {
    switch (filterType) {
      case 'exactDate':
        return (
          <input
            type="date"
            value={inputValue}
            onChange={handleInputChange}
            className="p-2 border rounded w-full"
          />
        );
      case 'createdAfter':
      case 'createdBefore':
        return (
          <input
            type="date"
            value={inputValue}
            onChange={handleInputChange}
            className="p-2 border rounded w-full"
          />
        );
      case 'betweenDates':
        return (
          <input
            type="text"
            placeholder="YYYY-MM-DD,YYYY-MM-DD"
            value={inputValue}
            onChange={handleInputChange}
            className="p-2 border rounded w-full"
          />
        );
      case 'title':
      case 'status':
      case 'assignedTo':
        return (
          <input
            type="text"
            placeholder={`Enter ${filterType}`}
            value={inputValue}
            onChange={handleInputChange}
            className="p-2 border rounded w-full"
          />
        );
      default:
        return null;
    }
  };

  const handleBugClick = (bugId) => {
    console.log("Fetching bug details for ID:", bugId);
    navigate(`/bugs/${bugId}`);
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-8 bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg">
      <h2 className="text-3xl font-extrabold mb-6 flex items-center gap-2 text-blue-800">
        <FaBug className="text-blue-500" /> Search / Filter Bugs
      </h2>

      <div className="bg-white rounded-xl shadow p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <select
            value={filterType}
            onChange={handleFilterChange}
            className="p-3 border rounded-lg w-full md:w-1/3 focus:ring-2 focus:ring-blue-300"
          >
            <option value="">Select Filter Type</option>
            <option value="title">Search by Title</option>
            <option value="status">Search by Status</option>
            <option value="assignedTo">Search by Assigned To</option>
            <option value="exactDate">Filter: Exact Date</option>
            <option value="createdAfter">Filter: Created After</option>
            <option value="createdBefore">Filter: Created Before</option>
            <option value="betweenDates">Filter: Between Two Dates</option>
          </select>

          <div className="w-full md:w-1/2">{renderInputField()}</div>

          <button
            onClick={handleSearch}
            className="flex items-center gap-2 px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            <FaSearch /> Search
          </button>
        </div>
        {loading && (
          <div className="flex items-center gap-2 mt-4 text-blue-600 animate-pulse">
            <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
            </svg>
            Loading...
          </div>
        )}
        {error && <p className="mt-4 text-red-500">{error}</p>}
      </div>

      <div className="mt-6">
        {bugs.length > 0 ? (
          <div className="grid gap-6">
            {bugs.map((bug) => (
              <div
                key={bug.id}
                className="bg-white rounded-xl shadow-md p-6 border hover:shadow-lg hover:scale-[1.01] transition cursor-pointer flex flex-col md:flex-row md:items-center gap-4"
                onClick={() => handleBugClick(bug.id)}
              >
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-blue-700 flex items-center gap-2">
                    <FaBug className="text-blue-400" /> {bug.title}
                  </h3>
                  <div className="flex flex-wrap gap-3 mt-2">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${statusColors[bug.status] || 'bg-gray-100 text-gray-700'}`}>
                      {bug.status}
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm text-gray-600">
                      <FaUser className="text-gray-400" /> {bug.assignedTo}
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm text-gray-600">
                      <FaCalendarAlt className="text-gray-400" /> {new Date(bug.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <button
                    className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition text-sm font-semibold"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleBugClick(bug.id);
                    }}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          !loading && <p className="text-gray-500 text-center">No bugs found.</p>
        )}
      </div>
    </div>
  );
};

export default UnifiedBugSearch;
