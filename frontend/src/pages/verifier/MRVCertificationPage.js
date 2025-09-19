import React from 'react';

const MRVCertificationPage = () => {
  const certificates = [
    {
      id: 'MRV-001',
      projectName: 'Sundarbans Phase II',
      certificateDate: '2024-09-15',
      creditsVerified: 1200,
      status: 'Issued'
    },
    {
      id: 'MRV-002',
      projectName: 'Kerala Backwaters',
      certificateDate: '2024-09-12',
      creditsVerified: 890,
      status: 'Issued'
    }
  ];

  return (
    <div>
      <div className="page-header">
        <h1>MRV Certification</h1>
        <p>Issue and manage MRV certificates</p>
      </div>

      <div className="card">
        <h2>Issued Certificates</h2>
        <div className="certificate-list">
          {certificates.map(cert => (
            <div key={cert.id} className="certificate-card">
              <h3>{cert.projectName}</h3>
              <p>Certificate ID: {cert.id}</p>
              <p>Credits Verified: {cert.creditsVerified.toLocaleString()} tCO₂</p>
              <p>Issue Date: {cert.certificateDate}</p>
              <span className="status-badge status-issued">
                {cert.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MRVCertificationPage;
