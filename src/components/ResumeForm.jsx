import { Rocket, Upload } from 'lucide-react';

export default function ResumeForm({ formData, setFormData, onSave }) {
  const simulateUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      alert(`AI Engine Parsing: ${file.name}`);
      setFormData({ ...formData, skills: "Java, Spring Boot, MySQL" });
    }
  };

  return (
    <div className="card">
      <div className="form-grid">
        <input type="text" placeholder="Full Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
        <input type="text" placeholder="Skills (Comma separated)" value={formData.skills} onChange={e => setFormData({...formData, skills: e.target.value})} />
        <div style={{gridColumn: 'span 2'}}>
           <label style={{display:'block', textAlign:'center', cursor:'pointer', color:'var(--primary)'}}>
             <Upload size={20} /> <input type="file" hidden onChange={simulateUpload} /> Upload PDF Resume
           </label>
        </div>
      </div>
      <button className="btn-save" onClick={onSave} style={{marginTop:'15px', width:'100%'}}> <Rocket size={18}/> Analyze Resume</button>
    </div>
  );
}