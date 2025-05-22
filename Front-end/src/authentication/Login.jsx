// imports
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { login as apiLogin } from '../api/apiClient';
import NavMenu from '../components/NavMenu/NavMenu';


// login form
export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setAccessToken } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!username || !password) {
      setError('Both fields are required');
      return;
    }
    setLoading(true);
    try {
      const { accessToken } = await apiLogin({ username, password });
      setAccessToken(accessToken);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };


  return (
    <>
      <NavMenu />
      <div className="login-container">
        <form className='login-form' onSubmit={handleSubmit}>
          <div>
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="Username"
            />
          </div>

          <div>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Password"
            />
          </div>

          <div>
            <button
              className='login-button'
              type="submit"
              disabled={loading}>{loading ? 'Logging in' : 'Log in'}
            </button>
          </div>
          {error && <div>{error}</div>}
        </form>

        {/* Image taken from Pixabay: https://pixabay.com/illustrations/ai-generated-cat-eye-feline-vision-8700383/ */}
        <img src="/pixabay-popmelon-8700383_1280.jpg" alt="A close-up view of a cat's eye, showing a vertically slit pupil surrounded by a textured iris of turquoise and amber, with fine bluish-gray fur framing the lens." />

      </div>
    </>
  );
}