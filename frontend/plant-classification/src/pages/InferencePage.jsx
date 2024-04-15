import ImageUploader from '../components/ImageUploader';
import ResultCard from '../components/ResultCard';
import { useState } from 'react';

export default function InferencePage() {
  const [result, setResult] = useState(null);

  const container = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    minHeight: '100vh',
    background: 'linear-gradient(180deg, #f7fdf9, #e8f5e9)',
    fontFamily: 'system-ui, sans-serif',
    padding: '3rem 1rem',
    color: '#222',
  };

  const heading = {
    fontSize: '2rem',
    marginBottom: '2rem',
    color: '#1b5e20',
    textAlign: 'center',
  };

  const uploaderBox = {
    border: '2px dashed #81c784',
    borderRadius: '12px',
    padding: '2rem',
    width: '90%',
    maxWidth: '500px',
    background: '#ffffffcc',
    boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
    textAlign: 'center',
    transition: 'all 0.3s ease',
  };

  const button = {
    marginTop: '1rem',
    background: '#43a047',
    color: 'white',
    border: 'none',
    padding: '0.7rem 1.5rem',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '1rem',
    transition: 'background 0.3s ease',
  };

  return (
    <div style={container}>
      <h1 style={heading}>🌿 Plant Disease Classifier</h1>

      <div style={uploaderBox}>
        <p style={{ fontSize: '1rem', marginBottom: '1rem', color: '#2e7d32' }}>
          Upload a clear leaf image to predict its disease
        </p>
        <ImageUploader onResult={setResult} />
      </div>

      {result && <ResultCard result={result} />}
    </div>
  );
}
