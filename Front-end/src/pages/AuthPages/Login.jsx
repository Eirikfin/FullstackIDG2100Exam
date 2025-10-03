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

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const { setAccessToken, setUser } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Both fields are required');
      return;
    }
    setLoading(true);
    try {
      const { accessToken } = await apiLogin({ email, password });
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
                <label htmlFor="email">Email</label>
                <input 
                  id="email"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Email"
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
                {/* Are we gonna get roasted by Carlos because there are 3 redirecting buttons very close to each other? Easy misclick for users? */}
                <span className={styles.info}><Link to="/forgot-password" className={styles.link}>Forgotten password?</Link></span>
              </div>
              <button
                  className={styles.button}
                  type="submit"
                  disabled={loading}>{loading ? 'Logging in' : 'Log in'}
                </button>
              <span className={styles.info}>Don't have an account? <Link to="/signup" className={styles.link}>Sign up</Link></span>
              {error && <div className={styles.error}>{error}</div>}
            </form>
          </div>
        </div>
        {/* Image taken from Pixabay: https://pixabay.com/illustrations/ai-generated-cat-eye-feline-vision-8700383/ */}
        <img className={clsx(styles.panel, styles.img)} src="/pixabay-popmelon-8700383_1280.jpg" alt="A close-up view of a cat's eye, showing a vertically slit pupil surrounded by a textured iris of turquoise and amber, with fine bluish-gray fur framing the lens." />
      </div>
    </>
  );
}