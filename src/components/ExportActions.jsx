import React, { useState } from 'react';
import html2pdf from 'html2pdf.js';
import html2canvas from 'html2canvas';
import { Download, FileText, Image as ImageIcon, File } from 'lucide-react';

export default function ExportActions({ resumeRef, data }) {
  const [isExporting, setIsExporting] = useState(false);

  const getFilename = (ext) => {
    const name = data.personal.name ? data.personal.name.replace(/\s+/g, '_') : 'resume';
    return `${name}_resume.${ext}`;
  };

  const handleExportPDF = async () => {
    if (!resumeRef.current) return;
    setIsExporting(true);
    
    const element = resumeRef.current;
    const opt = {
      margin:       0,
      filename:     getFilename('pdf'),
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true },
      jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    
    await html2pdf().set(opt).from(element).save();
    setIsExporting(false);
  };

  const handleExportImage = async (format) => {
    if (!resumeRef.current) return;
    setIsExporting(true);
    
    const element = resumeRef.current;
    const canvas = await html2canvas(element, { scale: 2, useCORS: true });
    
    const imageType = format === 'jpeg' ? 'image/jpeg' : 'image/png';
    const imageData = canvas.toDataURL(imageType, 1.0);
    
    const link = document.createElement('a');
    link.href = imageData;
    link.download = getFilename(format);
    link.click();
    
    setIsExporting(false);
  };

  const handleExportTXT = () => {
    let content = '';
    
    // Personal Info
    content += `${data.personal.name || 'Your Name'}\n`;
    if (data.personal.email) content += `Email: ${data.personal.email}\n`;
    if (data.personal.phone) content += `Phone: ${data.personal.countryCode || ''} ${data.personal.phone}\n`;
    if (data.personal.state || data.personal.country) {
      const loc = [data.personal.state, data.personal.country].filter(Boolean).join(', ');
      content += `Location: ${loc}\n`;
    }
    if (data.personal.website) content += `Website/LinkedIn: ${data.personal.website}\n`;
    content += '\n';

    // Summary
    if (data.summary) {
      content += `PROFESSIONAL SUMMARY\n`;
      content += `${data.summary}\n\n`;
    }

    // Experience
    if (data.experience.some(e => e.company || e.role)) {
      content += `EXPERIENCE\n`;
      data.experience.forEach(exp => {
        if (exp.role || exp.company) {
          content += `${exp.role || 'Job Title'} at ${exp.company || 'Company'}\n`;
          content += `${exp.startDate || 'Start Date'} - ${exp.endDate || 'End Date'}\n`;
          if (exp.description) {
            content += `${exp.description}\n`;
          }
          content += '\n';
        }
      });
    }

    // Education
    if (data.education.some(e => e.school || e.degree)) {
      content += `EDUCATION\n`;
      data.education.forEach(edu => {
        if (edu.school || edu.degree) {
          content += `${edu.degree || 'Degree'} | ${edu.school || 'School'} | ${edu.year || 'Year'}\n`;
        }
      });
      content += '\n';
    }

    // Skills
    if (data.skills) {
      content += `SKILLS\n`;
      content += `${data.skills}\n`;
    }

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = getFilename('txt');
    link.click();
  };

  return (
    <div className="export-actions" style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '1rem' }}>
      <span style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-secondary)' }}>Download format :</span>
      <button className="btn btn-primary" onClick={handleExportPDF} disabled={isExporting}>
        <FileText size={18} /> {isExporting ? 'Exporting...' : 'PDF'}
      </button>
      <button className="btn btn-secondary" onClick={() => handleExportImage('png')} disabled={isExporting}>
        <ImageIcon size={18} /> PNG
      </button>
      <button className="btn btn-secondary" onClick={() => handleExportImage('jpeg')} disabled={isExporting}>
        <ImageIcon size={18} /> JPEG
      </button>
      <button className="btn btn-secondary" onClick={handleExportTXT} disabled={isExporting}>
        <File size={18} /> TXT (ATS Friendly)
      </button>
    </div>
  );
}
