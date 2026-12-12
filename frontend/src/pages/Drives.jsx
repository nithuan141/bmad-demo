import { useEffect, useState } from 'react';
import { api } from '../api/client';

export default function Drives() {
  const [drives, setDrives] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .getDrives()
      .then((d) => {
        setDrives(d);
        setStatus('ready');
      })
      .catch((err) => {
        setError(err.message);
        setStatus('error');
      });
  }, []);

  if (status === 'loading') return <p>Loading...</p>;
  if (status === 'error') return <p className="error">{error}</p>;

  return (
    <div className="card">
      <h1>Drives</h1>
      <p className="hint">Sorted by deadline, soonest first. (Company filter is added live in the demo.)</p>
      <table>
        <thead>
          <tr>
            <th>Company</th>
            <th>Role</th>
            <th>CTC (LPA)</th>
            <th>Min CGPA</th>
            <th>Deadline</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {drives.map((d) => (
            <tr key={d.id}>
              <td>{d.company}</td>
              <td>{d.jobRole}</td>
              <td>{d.ctcLpa}</td>
              <td>{d.minCgpa}</td>
              <td>{new Date(d.deadline).toLocaleDateString()}</td>
              <td>{d.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
