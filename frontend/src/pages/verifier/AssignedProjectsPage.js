import React from 'react';

const AssignedProjectsPage = () => {
  const assignedProjects = [
    {
      id: 'PRJ-001',
      name: 'Sundarbans Phase II',
      assignedDate: '2024-09-10',
      deadline: '2024-09-20',
      status: 'In Progress'
    },
    {
      id: 'PRJ-002',
      name: 'Gujarat Coastal Restoration',
      assignedDate: '2024-09-12',
      deadline: '2024-09-22',
      status: 'Pending'
    }
  ];

  return (
    <div>
      <div className="page-header">
        <h1>Assigned Projects</h1>
        <p>Projects assigned to you for verification</p>
      </div>

      <div className="card">
        <h2>Your Assigned Projects</h2>
        <div className="assigned-list">
          {assignedProjects.map(project => (
            <div key={project.id} className="assigned-card">
              <h3>{project.name}</h3>
              <p>Project ID: {project.id}</p>
              <p>Assigned: {project.assignedDate}</p>
              <p>Deadline: {project.deadline}</p>
              <span className={`status-badge status-${project.status.toLowerCase().replace(' ', '-')}`}>
                {project.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AssignedProjectsPage;
