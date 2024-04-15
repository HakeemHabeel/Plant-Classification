import { useEffect, useState } from 'react';
import './MetricsPage.css';

export default function MetricsPage() {
  const [metrics, setMetrics] = useState(null);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/metrics')
      .then((res) => res.json())
      .then(setMetrics)
      .catch(() => alert('Failed to load metrics'));
  }, []);

  if (!metrics) return <p>Loading metrics...</p>;

  const overall = metrics.overall;
  const perClass = metrics.per_class || [];

  return (
    <div className="metrics-page">
      <h1>📊 Model Evaluation Metrics</h1>

      <section className="overall">
        <h2>Overall Performance</h2>
        <div className="card">
          <p><b>Accuracy:</b> {(overall.accuracy * 100).toFixed(2)}%</p>
          <p><b>Macro Avg F1:</b> {(overall.macro_avg.f1 * 100).toFixed(2)}%</p>
          <p><b>Weighted Avg F1:</b> {(overall.weighted_avg.f1 * 100).toFixed(2)}%</p>
          <p><b>Samples:</b> {overall.samples}</p>
        </div>
      </section>

      <section className="per-class">
        <h2>Per-Class Metrics</h2>
        <table>
          <thead>
            <tr>
              <th>Class</th>
              <th>Precision</th>
              <th>Recall</th>
              <th>F1</th>
              <th>Support</th>
            </tr>
          </thead>
          <tbody>
            {perClass.map((c) => (
              <tr key={c.class}>
                <td>{c.class}</td>
                <td>{(c.precision * 100).toFixed(2)}%</td>
                <td>{(c.recall * 100).toFixed(2)}%</td>
                <td>{(c.f1 * 100).toFixed(2)}%</td>
                <td>{c.support}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
