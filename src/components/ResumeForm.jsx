import { User, Briefcase, GraduationCap, Code, Trash2, Plus } from 'lucide-react';
import { countryCodes } from '../utils/countryCodes';

export default function ResumeForm({ data, updateData }) {
  const handlePersonalChange = (e) => {
    updateData({ ...data, personal: { ...data.personal, [e.target.name]: e.target.value } });
  };

  const handleArrayChange = (field, id, e) => {
    const updatedArray = data[field].map(item => 
      item.id === id ? { ...item, [e.target.name]: e.target.value } : item
    );
    updateData({ ...data, [field]: updatedArray });
  };

  const addArrayItem = (field, newItem) => {
    updateData({ ...data, [field]: [...data[field], { id: Date.now(), ...newItem }] });
  };

  const removeArrayItem = (field, id) => {
    updateData({ ...data, [field]: data[field].filter(item => item.id !== id) });
  };

  return (
    <div className="form-pane">
      <div className="form-section glass-panel" style={{ padding: '2rem' }}>
        <h2 className="form-section-title"><User size={20} /> Personal Details</h2>
        <div className="form-grid">
          <div>
            <label>Full Name</label>
            <input type="text" name="name" value={data.personal.name} onChange={handlePersonalChange} placeholder="John Doe" />
          </div>
          <div>
            <label>Email</label>
            <input type="email" name="email" value={data.personal.email} onChange={handlePersonalChange} placeholder="john@example.com" />
          </div>
          <div>
            <label>Phone</label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <select name="countryCode" value={data.personal.countryCode} onChange={handlePersonalChange} style={{ width: '130px' }}>
                {countryCodes.map((country, index) => (
                  <option key={index} value={country.code}>
                    {country.code} ({country.name})
                  </option>
                ))}
              </select>
              <input type="tel" name="phone" value={data.personal.phone} onChange={handlePersonalChange} placeholder="234 567 890" style={{ flex: 1 }} />
            </div>
          </div>
          <div>
            <label>Country</label>
            <input type="text" name="country" value={data.personal.country} onChange={handlePersonalChange} placeholder="Malaysia" />
          </div>
          <div>
            <label>State / Province</label>
            <input type="text" name="state" value={data.personal.state} onChange={handlePersonalChange} placeholder="Kuala Lumpur" />
          </div>
          <div>
            <label>Website / LinkedIn</label>
            <input type="text" name="website" value={data.personal.website} onChange={handlePersonalChange} placeholder="linkedin.com/in/johndoe" />
          </div>
        </div>
      </div>

      <div className="form-section glass-panel" style={{ padding: '2rem' }}>
        <h2 className="form-section-title"><User size={20} /> Professional Summary</h2>
        <div>
          <label>Summary</label>
          <textarea 
            rows="4" 
            value={data.summary} 
            onChange={(e) => updateData({ ...data, summary: e.target.value })} 
            placeholder="Brief overview of your professional background and goals..." 
          />
        </div>
      </div>

      <div className="form-section glass-panel" style={{ padding: '2rem' }}>
        <h2 className="form-section-title"><Briefcase size={20} /> Work Experience</h2>
        {data.experience.map((exp, index) => (
          <div key={exp.id} className="list-item-card">
            <div className="remove-btn-container">
              <button className="btn-icon" onClick={() => removeArrayItem('experience', exp.id)} title="Remove">
                <Trash2 size={18} />
              </button>
            </div>
            <div className="form-grid" style={{ marginBottom: '1rem', marginTop: '0.5rem' }}>
              <div>
                <label>Company / Organization</label>
                <input type="text" name="company" value={exp.company} onChange={(e) => handleArrayChange('experience', exp.id, e)} placeholder="Tech Corp Inc." />
              </div>
              <div>
                <label>Job Title</label>
                <input type="text" name="role" value={exp.role} onChange={(e) => handleArrayChange('experience', exp.id, e)} placeholder="Software Engineer" />
              </div>
              <div>
                <label>Start Date</label>
                <input type="text" name="startDate" value={exp.startDate} onChange={(e) => handleArrayChange('experience', exp.id, e)} placeholder="Jan 2020" />
              </div>
              <div>
                <label>End Date</label>
                <input type="text" name="endDate" value={exp.endDate} onChange={(e) => handleArrayChange('experience', exp.id, e)} placeholder="Present" />
              </div>
            </div>
            <div>
              <label>Description / Achievements (Bullet points recommended)</label>
              <textarea 
                rows="4" 
                name="description" 
                value={exp.description} 
                onChange={(e) => handleArrayChange('experience', exp.id, e)} 
                placeholder="- Developed an awesome feature...&#10;- Improved performance by X%..." 
              />
            </div>
          </div>
        ))}
        <button 
          className="btn btn-secondary" 
          onClick={() => addArrayItem('experience', { company: '', role: '', startDate: '', endDate: '', description: '' })}
          style={{ alignSelf: 'flex-start' }}
        >
          <Plus size={18} /> Add Experience
        </button>
      </div>

      <div className="form-section glass-panel" style={{ padding: '2rem' }}>
        <h2 className="form-section-title"><GraduationCap size={20} /> Education</h2>
        {data.education.map((edu, index) => (
          <div key={edu.id} className="list-item-card">
            <div className="remove-btn-container">
              <button className="btn-icon" onClick={() => removeArrayItem('education', edu.id)} title="Remove">
                <Trash2 size={18} />
              </button>
            </div>
            <div className="form-grid" style={{ marginTop: '0.5rem' }}>
              <div>
                <label>Institution</label>
                <input type="text" name="school" value={edu.school} onChange={(e) => handleArrayChange('education', edu.id, e)} placeholder="University of Tech" />
              </div>
              <div>
                <label>Degree / Major</label>
                <input type="text" name="degree" value={edu.degree} onChange={(e) => handleArrayChange('education', edu.id, e)} placeholder="B.S. Computer Science" />
              </div>
              <div>
                <label>Graduation Year</label>
                <input type="text" name="year" value={edu.year} onChange={(e) => handleArrayChange('education', edu.id, e)} placeholder="2022" />
              </div>
            </div>
          </div>
        ))}
        <button 
          className="btn btn-secondary" 
          onClick={() => addArrayItem('education', { school: '', degree: '', year: '' })}
          style={{ alignSelf: 'flex-start' }}
        >
          <Plus size={18} /> Add Education
        </button>
      </div>

      <div className="form-section glass-panel" style={{ padding: '2rem' }}>
        <h2 className="form-section-title"><Code size={20} /> Skills</h2>
        <div>
          <label>List your skills (comma separated)</label>
          <textarea 
            rows="3" 
            value={data.skills} 
            onChange={(e) => updateData({ ...data, skills: e.target.value })} 
            placeholder="JavaScript, React, Node.js, Project Management, Agile..." 
          />
        </div>
      </div>
    </div>
  );
}
