import React from 'react';
import './PublicRegistryPage.css'
const PublicRegistryPage = () => {
  return (
    <div className="public-registry-container" style={{ maxWidth: 1000, margin: 'auto', padding: '2rem' }}>
      <h1 style={{ textAlign: 'center', color: '#2563eb', marginBottom: '2rem' }}>About Us</h1>
      
      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ color: '#2563eb', fontWeight: 'bold', marginBottom: '0.8rem' }}>Who We Are</h2>
        <p>We are team CarbonX, devoted to protecting our planet’s coastal ecosystems—like mangrove forests, salt marshes, and seagrasses—which capture and store carbon dioxide, helping fight climate change. Our mission is to support, record, and verify efforts that keep these life-giving places healthy for future generations.</p>
      </section>
      
      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ color: '#2563eb', fontWeight: 'bold', marginBottom: '0.8rem' }}>What Is Blue Carbon?</h2>
        <p>Blue carbon refers to carbon stored by marine and coastal ecosystems. These underwater forests pull carbon dioxide from the air and lock it safely in roots and soil, helping slow global warming. Keeping blue carbon habitats strong also protects wildlife, cleans our water, and shields our coasts from storms and erosion.</p>
      </section>
      
      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ color: '#2563eb', fontWeight: 'bold', marginBottom: '0.8rem' }}>Why Our Platform Matters</h2>
        <p>Our project uses cutting-edge blockchain technology to build a secure, transparent registry of blue carbon efforts. It tracks how much carbon is stored, who is working where, and makes records verifiable for everyone. This means data is trustworthy and easy for governments, communities, and organizations to use.</p>
      </section>
      
      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ color: '#2563eb', fontWeight: 'bold', marginBottom: '0.8rem' }}>What Is MRV?</h2>
        <p>MRV stands for "Monitoring, Reporting, and Verification." This is a system that collects data from coastal sites (including satellite images, sensors, and field surveys), checks its accuracy, and confirms how much positive impact blue carbon projects deliver. MRV helps ensure promises match reality and that real improvements are happening for nature and communities.</p>
      </section>
      
      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ color: '#2563eb', fontWeight: 'bold', marginBottom: '0.8rem' }}>Our Vision</h2>
        <p>We believe everyone can join in caring for the environment. By making data transparent and accessible, we offer support for local communities, scientists, investors, and anyone interested in healthy oceans and climate solutions. Our dream is a world where blue carbon ecosystems thrive and people everywhere benefit from clean air, safe coastlines, and vibrant nature.</p>
      </section>
      
      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ color: '#2563eb', fontWeight: 'bold', marginBottom: '0.8rem' }}>How To Get Involved</h2>
        <p>Whether you are learning about blue carbon for the first time or wanting to support or launch a project, the dashboard opens a door to discover, track, and celebrate climate action. Together, we can build a better future—one healthy coastline at a time.</p>
      </section>
    </div>
  );
};

export default PublicRegistryPage;
