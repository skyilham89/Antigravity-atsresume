import React, { useState, useRef } from 'react';
import ResumeForm from './components/ResumeForm';
import LivePreview from './components/LivePreview';
import ExportActions from './components/ExportActions';
import './index.css';
import { FileText, Eye, X } from 'lucide-react';

function App() {
  const [resumeData, setResumeData] = useState({
    personal: { name: '', email: '', countryCode: '+60', phone: '', country: '', state: '', website: '' },
    summary: '',
    experience: [ { id: 1, company: '', role: '', startDate: '', endDate: '', description: '' } ],
    education: [ { id: 1, school: '', degree: '', year: '' } ],
    skills: ''
  });

  const [showMobilePreview, setShowMobilePreview] = useState(false);
  const resumeRef = useRef(null);

  return (
    <div className="app-container">
      <header className="app-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ 
            background: 'linear-gradient(135deg, var(--accent) 0%, #8b5cf6 100%)',
            padding: '0.5rem',
            borderRadius: '0.5rem',
            display: 'flex'
          }}>
            <FileText size={24} color="white" />
          </div>
          <h1 style={{ fontSize: '1.25rem', fontWeight: '700', margin: 0 }}>ResumeBuilder <span style={{ color: 'var(--accent)' }}>Pro</span></h1>
        </div>
        
        <ExportActions resumeRef={resumeRef} data={resumeData} />
      </header>

      <main className="app-content">
        <ResumeForm data={resumeData} updateData={setResumeData} />

        <div className={`preview-wrapper ${showMobilePreview ? 'mobile-open' : ''}`}>
          <button className="mobile-close-btn" onClick={() => setShowMobilePreview(false)}>
            <X size={24} color="white" />
          </button>
          <LivePreview data={resumeData} ref={resumeRef} />
        </div>
      </main>

      <button className="mobile-preview-fab" onClick={() => setShowMobilePreview(true)}>
        <Eye size={20} />
        <span>Preview</span>
      </button>
    </div>
  );
}

export default App;
