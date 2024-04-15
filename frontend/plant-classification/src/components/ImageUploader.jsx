import { useState } from 'react';

export default function ImageUploader({ onResult }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const f = e.target.files[0];
    setFile(f);
    setPreview(f ? URL.createObjectURL(f) : null);
  };

  const handleUpload = async () => {
    if (!file) return alert('Select a file first.');
    const formData = new FormData();
    formData.append('file', file);
    setLoading(true);

    try {
      const res = await fetch('http://127.0.0.1:8000/predict', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      onResult(data);
    } catch (err) {
      console.error(err);
      alert('Inference failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="uploader">
      <input type="file" accept="image/*" onChange={handleChange} />
      {preview && <img src={preview} alt="Preview" className="preview" />}
      <button onClick={handleUpload} disabled={loading}>
        {loading ? 'Inferring…' : 'Run Inference'}
      </button>
    </div>
  );
}
