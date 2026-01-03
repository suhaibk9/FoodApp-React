import React, { Component } from 'react';
import UserContext from '../utils/UserContext';

class AboutUs extends Component {
  constructor(props) {
    super(props);
    this.state = {
      userData: null,
      loading: true,
      error: null,
    };
  }

  componentDidMount() {
    fetch('https://api.github.com/users/suhaibk9')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        this.setState({ userData: data, loading: false });
      })
      .catch((error) => {
        this.setState({ error, loading: false });
      });
  }

  render() {
    const { userData, loading, error } = this.state;

    if (loading) {
      return (
        <div className="about-container flex items-center justify-center">
          <div className="text-lg sm:text-xl animate-pulse">Loading...</div>
        </div>
      );
    }

    if (error) {
      return (
        <div className="about-container flex items-center justify-center">
          <div className="text-red-500 text-base sm:text-lg">
            Error: {error.message}
          </div>
        </div>
      );
    }

    return (
      <div className="about-container">
        <h1 className="about-header">About Us</h1>
        <p className="about-description">
          Thank you for checking out this project! If you like what you see,
          please connect on LinkedIn:
          <a
            href="https://www.linkedin.com/in/suhaibk9/"
            target="_blank"
            rel="noopener noreferrer"
            className="about-link"
          >
            Suhaib Khan
          </a>
        </p>
        {userData && (
          <div className="about-profile">
            <img
              src={userData.avatar_url}
              alt="Profile"
              className="about-avatar"
            />
            <div className="about-profile-details">
              <h2 className="about-name">{userData.name}</h2>
              <p className="about-bio">{userData.bio}</p>
              <p className="about-info">
                <strong>Location:</strong> {userData.location}
              </p>
              <p className="about-info">
                <strong>Company:</strong> {userData.company}
              </p>
              <p className="about-info">
                <strong>Public Repositories:</strong> {userData.public_repos}
              </p>
              <p className="mt-4">
                <a
                  href={userData.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-link text-base sm:text-lg"
                >
                  GitHub Profile
                </a>
              </p>
            </div>
          </div>
        )}
      </div>
    );
  }
}

export default AboutUs;
