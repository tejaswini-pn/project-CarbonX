import React, { useState } from 'react';
import { useSelector } from 'react-redux';

const CreateProjectPage = () => {
  const { user } = useSelector((state) => state.auth);
  const [projectData, setProjectData] = useState({
    name: '',
    location: '',
    area: '',
    species: [],
    expectedDuration: '',
    communityMembers: '',
    coordinates: { lat: '', lng: '' }
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Submit project for NCCR approval
    console.log('Project submitted for approval:', projectData);
  };

  return (
    <div>
      <div className="page-header">
        <h1>Create New Blue Carbon Project</h1>
        <p>Submit your mangrove restoration project for NCCR approval</p>
      </div>

      <div className="card">
        <h2>Project Information</h2>
        <form onSubmit={handleSubmit} className="project-form">
          <div className="grid grid--2">
            <div className="form-group">
              <label>Project Name</label>
              <input
                type="text"
                value={projectData.name}
                onChange={(e) => setProjectData({...projectData, name: e.target.value})}
                placeholder="e.g., Sundarbans Mangrove Restoration Phase II"
                required
              />
            </div>
            
            <div className="form-group">
              <label>Location</label>
              <input
                type="text"
                value={projectData.location}
                onChange={(e) => setProjectData({...projectData, location: e.target.value})}
                placeholder="e.g., West Bengal, India"
                required
              />
            </div>
          </div>

          <div className="grid grid--2">
            <div className="form-group">
              <label>Project Area (hectares)</label>
              <input
                type="number"
                value={projectData.area}
                onChange={(e) => setProjectData({...projectData, area: e.target.value})}
                placeholder="e.g., 150"
                required
              />
            </div>
            
            <div className="form-group">
              <label>Community Members Involved</label>
              <input
                type="number"
                value={projectData.communityMembers}
                onChange={(e) => setProjectData({...projectData, communityMembers: e.target.value})}
                placeholder="e.g., 250"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Target Species</label>
            <div className="species-selection">
              {['Rhizophora', 'Avicennia', 'Bruguiera', 'Ceriops'].map(species => (
                <label key={species} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={projectData.species.includes(species)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setProjectData({...projectData, species: [...projectData.species, species]});
                      } else {
                        setProjectData({...projectData, species: projectData.species.filter(s => s !== species)});
                      }
                    }}
                  />
                  {species}
                </label>
              ))}
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn--primary btn--lg">
              Submit for NCCR Approval
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateProjectPage;
