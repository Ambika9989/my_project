import { Trash2 } from 'lucide-react';

export default function ResumeTable({ resumes, onDelete }) {
  return (
    <div className="card">
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ textAlign: 'left' }}>
            <th>Candidate</th>
            <th>AI Score</th>
            <th>Feedback</th>
            <th style={{ width: '50px' }}></th>
          </tr>
        </thead>
        <tbody>
          {resumes.map((r) => {
            // Calculate dynamic color based on the score
            const barColor = r.score >= 80 ? "#27ae60" : r.score >= 50 ? "#f39c12" : "#e74c3c";

            return (
              <tr key={r.id} style={{ borderTop: '1px solid #ddd' }}>
                <td style={{ padding: '12px 0' }}>
                  <strong>{r.name}</strong>
                </td>
                <td style={{ width: '140px', padding: '12px 0' }}>
                  <div className="progress-bg">
                    <div 
                      className="progress-bar" 
                      style={{ 
                        width: `${r.score}%`, 
                        backgroundColor: barColor 
                      }}
                    ></div>
                  </div>
                  <small style={{ color: barColor, fontWeight: 'bold' }}>
                    {r.score}% Match
                  </small>
                </td>
                <td style={{ padding: '12px 0' }}>
                  <small style={{ color: '#555' }}>{r.feedback}</small>
                </td>
                <td style={{ textAlign: 'right', padding: '12px 0' }}>
                  <Trash2 
                    size={18} 
                    onClick={() => onDelete(r.id)} 
                    style={{ cursor: 'pointer', color: '#e74c3c' }}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      
      {resumes.length === 0 && (
        <p style={{ textAlign: 'center', color: '#888', marginTop: '20px' }}>
          No resumes analyzed yet. Upload one above!
        </p>
      )}
    </div>
  );
}