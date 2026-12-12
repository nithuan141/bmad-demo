import { useEffect, useState } from 'react';
import { api } from '../api/client';

const BRANCHES = ['CSE', 'ECE', 'MECH', 'CIVIL', 'EEE'];

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api
      .getProfile()
      .then((p) => {
        setProfile(p);
        setStatus('ready');
      })
      .catch(() => {
        setProfile({ branch: BRANCHES[0], cgpa: 7, activeBacklogs: 0, gradYear: 2026 });
        setStatus('ready');
      });
  }, []);

  function update(field, value) {
    setProfile((p) => ({ ...p, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      const saved = await api.updateProfile({
        branch: profile.branch,
        cgpa: Number(profile.cgpa),
        activeBacklogs: Number(profile.activeBacklogs),
        gradYear: Number(profile.gradYear),
      });
      setProfile(saved);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (status === 'loading') return <p>Loading...</p>;

  return (
    <div className="card">
      <h1>My profile</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Branch
          <select value={profile.branch} onChange={(e) => update('branch', e.target.value)}>
            {BRANCHES.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </label>
        <label>
          CGPA (0-10)
          <input
            type="number"
            min="0"
            max="10"
            step="0.01"
            value={profile.cgpa}
            onChange={(e) => update('cgpa', e.target.value)}
          />
        </label>
        <label>
          Active backlogs
          <input
            type="number"
            min="0"
            value={profile.activeBacklogs}
            onChange={(e) => update('activeBacklogs', e.target.value)}
          />
        </label>
        <label>
          Graduation year
          <input
            type="number"
            min="2000"
            max="2100"
            value={profile.gradYear}
            onChange={(e) => update('gradYear', e.target.value)}
          />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={saving}>
          {saving ? 'Saving...' : 'Save profile'}
        </button>
      </form>
    </div>
  );
}
