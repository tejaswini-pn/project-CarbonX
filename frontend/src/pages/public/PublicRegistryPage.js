import React from 'react';
import { useSelector } from 'react-redux';

const PublicRegistryPage = () => {
  const { projects } = useSelector((state) => state.projects);

  const totalAreaRestored = projects.reduce((sum, p) => sum + (p.area || 0), 0);
  const totalCreditsIssued = projects.reduce((sum, p) => sum + (p.creditsIssued || 0), 0);

  return (
    <div 
      className="public-registry-container" 
      style={{ 
        maxWidth: 1000, 
        margin: 'auto', 
        padding: '2rem', 
        color: '#14532d',  // Dark green text color
        backgroundColor: '#dcfce7',  // Very light green background
        borderRadius: '12px',
        fontFamily: "'Inter', sans-serif"
      }}
    >
      <h1 style={{ textAlign: 'center', color: '#15803d', marginBottom: '2rem' }}>Public Project Registry</h1>
      <p style={{textAlign:'center', marginBottom:'3rem', color: '#166534'}}>
       Transparent view of all blue carbon restoration projects
      </p>

      <div className="stats-grid" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3rem' }}>
        {[
          { label: 'Active Projects', value: projects.length, subtitle: 'Currently registered' },
          { label: 'Total Area Restored', value: totalAreaRestored, subtitle: 'Hectares' },
          { label: 'CO₂ Sequestered', value: totalCreditsIssued, subtitle: 'tonnes CO₂' },
          { label: 'Communities Engaged', value: 23, subtitle: 'Local communities' }
        ].map(({ label, value, subtitle }) => (
          <div 
            key={label}
            style={{
              flex: '1', 
              margin: '0 10px', 
              padding: '1.5rem', 
              background: '#bbf7d0',  // Soft green card
              borderRadius: '12px', 
              boxShadow: '0 12px 20px rgb(16 185 129 / 0.3)',
              color: '#065f46',  // Darker green text
              textAlign: 'center',
              fontWeight: '600'
            }}
          >
            <h3 style={{ marginBottom: '0.5rem' }}>{label}</h3>
            <span style={{ fontSize: '2rem', fontWeight: '700' }}>{value}</span>
            <p style={{ marginTop: '0.3rem', fontWeight: '500', fontSize: '0.9rem' }}>{subtitle}</p>
          </div>
        ))}
      </div>

      <div className="project-list" style={{ marginBottom: '4rem' }}>
        {projects.map((project) => (
          <div 
            key={project.id} 
            style={{ 
              background: '#22c55e', 
              color: 'white', 
              borderRadius: '10px', 
              padding: '1.5rem', 
              marginBottom: '1.25rem',
              boxShadow: '0 4px 12px rgb(21 128 61 / 0.5)'
            }}
          >
            <h3>{project.name}</h3>
            <p>{project.location}</p>
            <p>Status: {project.status} | Progress: {project.progress}%</p>
            <p>Area: {project.area} hectares | Credits: {project.creditsIssued}</p>
          </div>
        ))}
      </div>

      <section style={{ color: '#14532d' }}>
        <h2 style={{color:'#047857', fontWeight:'bold', marginBottom:'1rem'}}>Who We Are</h2>
        <p>We are team CarbonX, devoted to protecting our planet’s coastal ecosystems—like mangrove forests, salt marshes, and seagrasses—which capture and store carbon dioxide, helping fight climate change. Our mission is to support, record, and verify efforts that keep these life-giving places healthy for future generations.</p>

        <h2 style={{color:'#047857', fontWeight:'bold', marginBottom:'1rem'}}>What Is Blue Carbon?</h2>
        <p>Blue carbon refers to carbon stored by marine and coastal ecosystems. These underwater forests pull carbon dioxide from the air and lock it safely in roots and soil, helping slow global warming. Keeping blue carbon habitats strong also protects wildlife, cleans our water, and shields our coasts from storms and erosion.</p>

        <h2 style={{color:'#047857', fontWeight:'bold', marginBottom:'1rem'}}>Why Our Platform Matters</h2>
        <p>Our project uses cutting-edge blockchain technology to build a secure, transparent registry of blue carbon efforts. It tracks how much carbon is stored, who is working where, and makes records verifiable for everyone. This means data is trustworthy and easy for governments, communities, and organizations to use.</p>

        <h2 style={{color:'#047857', fontWeight:'bold', marginBottom:'1rem'}}>What Is MRV?</h2>
        <p>MRV stands for "Monitoring, Reporting, and Verification." This is a system that collects data from coastal sites (including satellite images, sensors, and field surveys), checks its accuracy, and confirms how much positive impact blue carbon projects deliver. MRV helps ensure promises match reality and that real improvements are happening for nature and communities.</p>

        <h2 style={{color:'#047857', fontWeight:'bold', marginBottom:'1rem'}}>Our Vision</h2>
        <p>We believe everyone can join in caring for the environment. Our dream is a world where blue carbon ecosystems thrive and people everywhere benefit from clean air, safe coastlines, and vibrant nature.</p>

        <h2 style={{color:'#047857', fontWeight:'bold', marginBottom:'1rem'}}>How To Get Involved</h2>
        <p>Whether you are new or an expert, you can explore, support, and launch projects. Together, we build a better future—one healthy coastline at a time.</p>
      </section>
    </div>
  );
};

export default PublicRegistryPage;
