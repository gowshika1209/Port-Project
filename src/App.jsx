import React, { useState } from 'react';
import './App.css';

// Mock Data for Job Listings
const INITIAL_JOBS = [
  { id: 1, title: 'Frontend Developer', company: 'TechCorp', role: 'Frontend', location: 'Remote', salary: '$80,000', description: 'We are looking for a React developer with 2+ years of experience. Strong HTML/CSS and JavaScript skills are required.' },
  { id: 2, title: 'Backend Engineer', company: 'DevSolutions', role: 'Backend', location: 'New York', salary: '$95,000', description: 'Node.js and Express specialist needed to scale microservices and manage PostgreSQL databases.' },
  { id: 3, title: 'Full Stack Developer', company: 'WebCrafters', role: 'Full Stack', location: 'San Francisco', salary: '$110,000', description: 'Join us to build cutting edge solutions using MERN stack. Experience with cloud platforms is a plus.' },
  { id: 4, title: 'React Native Developer', company: 'Appify', role: 'Frontend', location: 'Remote', salary: '$85,000', description: 'Build cross-platform mobile apps using React Native, TypeScript, and Redux Toolkit.' },
  { id: 5, title: 'Data Engineer', company: 'DataMetrics', role: 'Data Science', location: 'Chicago', salary: '$105,000', description: 'Python, SQL, and AWS experience required for scaling our core big data architecture and pipelines.' }
];

function App() {
  const [jobs] = useState(INITIAL_JOBS);
  const [searchRole, setSearchRole] = useState('');
  const [searchLocation, setSearchLocation] = useState('');
  const [bookmarkedJobs, setBookmarkedJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);

  // Toggle saving/bookmarking a job
  const toggleBookmark = (jobId) => {
    if (bookmarkedJobs.includes(jobId)) {
      setBookmarkedJobs(bookmarkedJobs.filter(id => id !== jobId));
    } else {
      setBookmarkedJobs([...bookmarkedJobs, jobId]);
    }
  };

  // Filter logic based on user input
  const filteredJobs = jobs.filter(job => {
    const matchesRole = job.role.toLowerCase().includes(searchRole.toLowerCase()) || 
                        job.title.toLowerCase().includes(searchRole.toLowerCase());
    const matchesLocation = job.location.toLowerCase().includes(searchLocation.toLowerCase());
    return matchesRole && matchesLocation;
  });

  return (
    <div className="container">
      <header className="header">
        <h1>Placement Cell Job Portal</h1>
        <p>Explore openings and fast-track your career</p>
      </header>

      {/* Search and Filters Section */}
      <div className="filter-section">
        <input 
          type="text" 
          placeholder="Search by role or title (e.g., Frontend)..." 
          value={searchRole}
          onChange={(e) => setSearchRole(e.target.value)}
          className="filter-input"
        />
        <input 
          type="text" 
          placeholder="Filter by location (e.g., Remote)..." 
          value={searchLocation}
          onChange={(e) => setSearchLocation(e.target.value)}
          className="filter-input"
        />
      </div>

      <div className="main-layout">
        {/* Job Listings Column */}
        <div className="listings-column">
          <h2>Available Jobs ({filteredJobs.length})</h2>
          {filteredJobs.length === 0 ? (
            <p className="no-results">No jobs found matching your criteria.</p>
          ) : (
            filteredJobs.map(job => (
              <div key={job.id} className="job-card">
                <div className="card-header">
                  <h3>{job.title}</h3>
                  <button 
                    onClick={() => toggleBookmark(job.id)} 
                    className={`bookmark-btn ${bookmarkedJobs.includes(job.id) ? 'bookmarked' : ''}`}
                  >
                    {bookmarkedJobs.includes(job.id) ? '★ Bookmarked' : '☆ Bookmark'}
                  </button>
                </div>
                <p><strong>Company:</strong> {job.company}</p>
                <p><strong>Location:</strong> {job.location} | <strong>Salary:</strong> {job.salary}</p>
                <button 
                  onClick={() => setSelectedJob(job)} 
                  className="view-btn"
                >
                  View Details
                </button>
              </div>
            ))
          )}
        </div>

        {/* Sidebar for Job Details & Bookmarks */}
        <div className="sidebar-column">
          {/* Job Details Section */}
          <div className="detail-box">
            <h2>Job Details</h2>
            {selectedJob ? (
              <div>
                <h3>{selectedJob.title}</h3>
                <p><strong>Company:</strong> {selectedJob.company}</p>
                <p><strong>Location:</strong> {selectedJob.location}</p>
                <p><strong>Salary:</strong> {selectedJob.salary}</p>
                <p><strong>Category:</strong> {selectedJob.role}</p>
                <hr className="divider" />
                <p className="description">{selectedJob.description}</p>
                <button 
                  onClick={() => alert(`Application submitted successfully for ${selectedJob.title}!`)} 
                  className="apply-btn"
                >
                  Apply Now
                </button>
              </div>
            ) : (
              <p className="placeholder-text">Select a job from the list to view its description.</p>
            )}
          </div>

          {/* Bookmarked Jobs Tracker */}
          <div className="bookmark-box">
            <h2>Saved Jobs ({bookmarkedJobs.length})</h2>
            {bookmarkedJobs.length === 0 ? (
              <p className="placeholder-text">No bookmarked jobs yet.</p>
            ) : (
              <ul className="bookmark-list">
                {jobs.filter(job => bookmarkedJobs.includes(job.id)).map(job => (
                  <li key={job.id} className="bookmark-item">
                    <span><strong>{job.title}</strong> - {job.company}</span>
                    <button 
                      onClick={() => setSelectedJob(job)} 
                      className="small-view-btn"
                    >
                      View
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;