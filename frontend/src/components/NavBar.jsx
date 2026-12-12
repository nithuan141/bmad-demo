import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function NavBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate('/login');
  }

  return (
    <nav className="navbar">
      <Link to="/" className="brand">PlaceTrack</Link>
      {user && (
        <div className="nav-links">
          <Link to="/drives">Drives</Link>
          {user.role === 'STUDENT' && <Link to="/profile">Profile</Link>}
          <span className="nav-user">{user.email} ({user.role})</span>
          <button onClick={handleLogout}>Log out</button>
        </div>
      )}
    </nav>
  );
}
