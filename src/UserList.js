import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './UserList.css';

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then((response) => {
        setListOfUser(response.data);
        setLoading(false);
      })
      .catch((err) => {
        setError('Failed to fetch users');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="loading">Loading users...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="user-list-container">
      <h1 className="title">User Directory</h1>
      <div className="user-grid">
        {listOfUser.map((user) => (
          <div key={user.id} className="user-card">
            <div className="user-avatar">
              {user.name.charAt(0)}
            </div>
            <div className="user-info">
              <h2 className="user-name">{user.name}</h2>
              <p className="user-username">@{user.username}</p>
              <p className="user-email">
                <span className="icon">📧</span> {user.email}
              </p>
              <p className="user-phone">
                <span className="icon">📱</span> {user.phone}
              </p>
              <p className="user-website">
                <span className="icon">🌐</span> {user.website}
              </p>
              <p className="user-company">
                <span className="icon">🏢</span> {user.company.name}
              </p>
              <p className="user-city">
                <span className="icon">📍</span> {user.address.city}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;
