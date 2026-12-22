
import { useState } from 'react';
import Register from './Register';
import Login from './Login';
import Dashboard from './Dashboard';
import './App.css';

function App() {
  const [page, setPage] = useState(
    localStorage.getItem('token') ? 'dashboard' : 'register'
  );

  const handleLogin = () => {
    setPage('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setPage('login');
  };

  return (
    <div className="container">

      {page === 'register' && (
        <>
          <Register onRegister={() => setPage('login')} />

          <p>
            Already have an account?
            <button onClick={() => setPage('login')}>
              Login
            </button>
          </p>
        </>
      )}

      {page === 'login' && (
        <>
          <Login onLogin={handleLogin} />

          <p>
            Don't have an account?
            <button onClick={() => setPage('register')}>
              Register
            </button>
          </p>
        </>
      )}

      {page === 'dashboard' && (
        <>
          <button onClick={handleLogout}>
            Logout
          </button>

          <Dashboard />
        </>
      )}

    </div>
  );
}

export default App;
