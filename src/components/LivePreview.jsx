import React, { forwardRef } from 'react';

const LivePreview = forwardRef(({ data }, ref) => {
  const { personal, summary, experience, education, skills } = data;

  return (
    <div className="preview-pane">
      <div className="resume-paper" ref={ref}>
        {/* Header section */}
        <div style={{ textAlign: 'center', marginBottom: '20px', borderBottom: '2px solid #333', paddingBottom: '10px' }}>
          <h1 style={{ fontSize: '28px', margin: '0 0 5px 0', color: '#111' }}>
            {personal.name || 'Your Name'}
          </h1>
          <div style={{ fontSize: '14px', color: '#444' }}>
            {personal.email && <span>{personal.email}</span>}
            {personal.phone && <span> | {personal.countryCode} {personal.phone}</span>}
            {(personal.state || personal.country) && (
              <span> | {[personal.state, personal.country].filter(Boolean).join(', ')}</span>
            )}
            {personal.website && <span> | {personal.website}</span>}
          </div>
        </div>

        {/* Summary section */}
        {summary && (
          <div style={{ marginBottom: '20px' }}>
            <h2 style={{ fontSize: '18px', margin: '0 0 8px 0', color: '#111', textTransform: 'uppercase', borderBottom: '1px solid #ccc' }}>
              Professional Summary
            </h2>
            <p style={{ margin: 0, fontSize: '14px', color: '#333' }}>{summary}</p>
          </div>
        )}

        {/* Experience section */}
        {experience.some(exp => exp.company || exp.role) && (
          <div style={{ marginBottom: '20px' }}>
            <h2 style={{ fontSize: '18px', margin: '0 0 8px 0', color: '#111', textTransform: 'uppercase', borderBottom: '1px solid #ccc' }}>
              Experience
            </h2>
            {experience.map((exp, idx) => (
              <div key={exp.id || idx} style={{ marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '15px' }}>
                  <span>{exp.role || 'Job Title'}</span>
                  <span>
                    {exp.startDate || 'Start Date'} - {exp.endDate || 'End Date'}
                  </span>
                </div>
                <div style={{ fontStyle: 'italic', fontSize: '14px', marginBottom: '4px', color: '#444' }}>
                  {exp.company || 'Company Name'}
                </div>
                {exp.description && (
                  <div style={{ fontSize: '14px', color: '#333', whiteSpace: 'pre-wrap', paddingLeft: '15px' }}>
                    {exp.description.split('\n').map((line, i) => (
                      line.trim() ? <div key={i}>{line}</div> : null
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Education section */}
        {education.some(edu => edu.school || edu.degree) && (
          <div style={{ marginBottom: '20px' }}>
            <h2 style={{ fontSize: '18px', margin: '0 0 8px 0', color: '#111', textTransform: 'uppercase', borderBottom: '1px solid #ccc' }}>
              Education
            </h2>
            {education.map((edu, idx) => (
              <div key={edu.id || idx} style={{ marginBottom: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '15px' }}>
                  <span>{edu.school || 'University Name'}</span>
                  <span>{edu.year || 'Graduation Year'}</span>
                </div>
                <div style={{ fontSize: '14px', color: '#444' }}>
                  {edu.degree || 'Degree / Major'}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Skills section */}
        {skills && (
          <div style={{ marginBottom: '20px' }}>
            <h2 style={{ fontSize: '18px', margin: '0 0 8px 0', color: '#111', textTransform: 'uppercase', borderBottom: '1px solid #ccc' }}>
              Skills
            </h2>
            <div style={{ fontSize: '14px', color: '#333' }}>
              {skills.split(',').map((skill, i) => (
                <span key={i} style={{ display: 'inline-block', marginRight: '10px' }}>
                  • {skill.trim()}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
});

export default LivePreview;
