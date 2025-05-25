// imports
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import { useAuth } from '@/hooks/useAuth';
import { login as apiLogin } from '@/api/apiClient';
import Logo from '@/components/Logo/Logo'
import styles from './AuthPages.module.scss';
import clsx from 'clsx';

// login form
export default function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const { setAccessToken, setUser } = useAuth();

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
      const decodedUser = jwtDecode(accessToken);
      setUser(decodedUser);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className={styles.container}>
        <div className={styles.panel}>
          <Logo className={styles.logo}/>
          <div className={styles.col}>
            <h1 className="title">Login</h1>
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.input}>
                <label htmlFor="username">Username</label>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  placeholder="Username"
                />
              </div>

              <div className={styles.input}>
              <label htmlFor="password">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Password"
                />
                <Link className={styles.link}>Forgotten password?</Link>
              </div>
              <button
                  className={styles.button}
                  type="submit"
                  disabled={loading}>{loading ? 'Logging in' : 'Log in'}
                </button>
              <span className={styles.info}>Don't have an account? <Link to="/signup" className={styles.link}>Sign up</Link></span>
              <span className={styles.info}>Forgot password? <Link to="/forgot-password" className={styles.link}>Forgot password</Link></span>
              {error && <div>{error}</div>}
            </form>
          </div>
        </div>
        {/* Image taken from Pixabay: https://pixabay.com/illustrations/ai-generated-cat-eye-feline-vision-8700383/ */}
        <img className={clsx(styles.panel, styles.img)} src="/pixabay-popmelon-8700383_1280.jpg" alt="A close-up view of a cat's eye, showing a vertically slit pupil surrounded by a textured iris of turquoise and amber, with fine bluish-gray fur framing the lens." />
      </div>
    </>
  );
}