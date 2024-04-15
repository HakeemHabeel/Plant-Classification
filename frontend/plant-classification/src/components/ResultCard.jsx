export default function ResultCard({ result }) {
    const { class: label, confidence, top_k } = result;
  
    const container = {
      maxWidth: '600px',
      margin: '2rem auto',
      padding: '1.5rem 2rem',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      background: 'linear-gradient(180deg, #ffffff, #f8f9fa)',
      fontFamily: 'system-ui, sans-serif',
      color: '#222',
      textAlign: 'center',
    };
  
    const table = {
      width: '100%',
      borderCollapse: 'collapse',
      marginTop: '1.5rem',
    };
  
    const th = {
      borderBottom: '2px solid #ddd',
      padding: '0.6rem',
      textAlign: 'left',
      background: '#f5f5f5',
    };
  
    const td = {
      padding: '0.6rem',
      borderBottom: '1px solid #eee',
    };
  
    const barContainer = {
      background: '#eee',
      borderRadius: '6px',
      height: '10px',
      width: '100%',
      overflow: 'hidden',
    };
  
    const bar = (w) => ({
      width: `${w}%`,
      height: '100%',
      background: 'linear-gradient(90deg, #00c853, #b2ff59)',
    });
  
    return (
      <div style={container}>
        <h2 style={{ marginBottom: '1rem' }}>🌿 Prediction Result</h2>
        <p style={{ fontSize: '1.1rem' }}>
          <b>Predicted Class:</b> <span style={{ color: '#1565c0' }}>{label}</span>
        </p>
        <p style={{ fontSize: '1.1rem' }}>
          <b>Confidence:</b> {(confidence * 100).toFixed(2)}%
        </p>
  
        <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Top-3 Probabilities</h3>
        <table style={table}>
          <thead>
            <tr>
              <th style={th}>Class</th>
              <th style={th}>Probability</th>
            </tr>
          </thead>
          <tbody>
            {top_k.map((item) => {
              const probPct = (item.prob * 100).toFixed(2);
              return (
                <tr key={item.class}>
                  <td style={td}>{item.class}</td>
                  <td style={td}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{ flexGrow: 1 }}>
                        <div style={barContainer}>
                          <div style={bar(probPct)} />
                        </div>
                      </div>
                      <span style={{ minWidth: '3rem', textAlign: 'right' }}>{probPct}%</span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  }
  