import { Navigate, Route, Routes } from 'react-router-dom';
import NavBar from './components/NavBar';
import RequireAuth from './components/RequireAuth';
import { useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Profile from './pages/Profile';
import Drives from './pages/Drives';
import './App.css';

function Home() {
  const { user } = useAuth();
  return <Navigate to={user ? '/drives' : '/login'} replace />;
}

export default function App() {
  return (
    <>
      <NavBar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/drives"
            element={
              <RequireAuth roles={['STUDENT', 'TPO']}>
                <Drives />
              </RequireAuth>
            }
          />
          <Route
            path="/profile"
            element={
              <RequireAuth roles={['STUDENT']}>
                <Profile />
              </RequireAuth>
            }
          />
        </Routes>
      </main>
    </>
  );
}
