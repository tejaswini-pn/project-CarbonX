import React, { useState } from 'react';
import { useSelector } from 'react-redux';

const FieldDataPage = () => {
  const { user } = useSelector((state) => state.auth);
  const [fieldData, setFieldData] = useState({
    projectId: '',
    date: new Date().toISOString().split('T')[0],
    activity: '',
    speciesPlanted: '',
    quantity: '',
    survivalRate: '',
    coordinates: { lat: '', lng: '' },
    photos: [],
    notes: ''
  });

  const activities = [
    'Seedling Planting',
    'Survival Monitoring', 
    'Growth Measurement',
    'Site Maintenance',
    'Community Training',
    'Environmental Monitoring'
  ];

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files);
    // In real implementation, handle file upload with geolocation
    setFieldData({...fieldData, photos: [...fieldData.photos, ...files]});
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setFieldData({
          ...fieldData,
          coordinates: {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          }
        });
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Submit field data for verification
    console.log('Field data submitted:', fieldData);
  };

  return (
    <div>
      <div className="page-header">
        <h1>Field Data Collection</h1>
        <p>Record restoration activities and progress data</p>
      </div>

      <div className="card">
        <h2>Daily Field Report</h2>
        <form onSubmit={handleSubmit} className="field-data-form">
          <div className="grid grid--2">
            <div className="form-group">
              <label>Project</label>
              <select 
                value={fieldData.projectId}
                onChange={(e) => setFieldData({...fieldData, projectId: e.target.value})}
                required
              >
                <option value="">Select Project</option>
                <option value="project1">Sundarbans Phase II</option>
                <option value="project2">Kerala Backwaters</option>
              </select>
            </div>

            <div className="form-group">
              <label>Date</label>
              <input
                type="date"
                value={fieldData.date}
                onChange={(e) => setFieldData({...fieldData, date: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Activity Type</label>
            <select 
              value={fieldData.activity}
              onChange={(e) => setFieldData({...fieldData, activity: e.target.value})}
              required
            >
              <option value="">Select Activity</option>
              {activities.map(activity => (
                <option key={activity} value={activity}>{activity}</option>
              ))}
            </select>
          </div>

          <div className="grid grid--2">
            <div className="form-group">
              <label>Species/Focus</label>
              <input
                type="text"
                value={fieldData.speciesPlanted}
                onChange={(e) => setFieldData({...fieldData, speciesPlanted: e.target.value})}
                placeholder="e.g., Rhizophora"
              />
            </div>

            <div className="form-group">
              <label>Quantity/Measurement</label>
              <input
                type="text"
                value={fieldData.quantity}
                onChange={(e) => setFieldData({...fieldData, quantity: e.target.value})}
                placeholder="e.g., 500 seedlings, 75% survival"
              />
            </div>
          </div>

          <div className="form-group">
            <label>GPS Coordinates</label>
            <div className="coordinate-input">
              <input
                type="text"
                placeholder="Latitude"
                value={fieldData.coordinates.lat}
                onChange={(e) => setFieldData({
                  ...fieldData, 
                  coordinates: {...fieldData.coordinates, lat: e.target.value}
                })}
              />
              <input
                type="text"
                placeholder="Longitude"
                value={fieldData.coordinates.lng}
                onChange={(e) => setFieldData({
                  ...fieldData,
                  coordinates: {...fieldData.coordinates, lng: e.target.value}
                })}
              />
              <button type="button" className="btn btn--outline" onClick={getCurrentLocation}>
                📍 Get Location
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>Geo-tagged Photos</label>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handlePhotoUpload}
            />
            <small>Upload photos with location data for verification</small>
          </div>

          <div className="form-group">
            <label>Field Notes</label>
            <textarea
              value={fieldData.notes}
              onChange={(e) => setFieldData({...fieldData, notes: e.target.value})}
              placeholder="Weather conditions, observations, challenges..."
              rows={4}
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn--primary btn--lg">
              Submit Field Data
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FieldDataPage;
