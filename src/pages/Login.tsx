import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Eye, EyeOff } from 'lucide-react';
import './login.css';
import { useAuth, Role } from '../contexts/AuthContext';
export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@trashtalk.ph');
  const [password, setPassword] = useState('password123');
  const [role, setRole] = useState<Role>('Personnel');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const handleRoleChange = (newRole: Role) => {
    setRole(newRole);
    if (newRole === 'Super Admin') setEmail('superadmin@trashtalk.ph');
    if (newRole === 'Admin') setEmail('admin@trashtalk.ph');
    if (newRole === 'Personnel') setEmail('personnel@trashtalk.ph');
    if (newRole === 'Resident') setEmail('juan@trashtalk.ph');
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    setError('');
    login(email, role);
    navigate('/');
  };
  return (
    <div className="min-h-screen" style={{ backgroundImage: 'url(/MainBackground.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '1rem' }}>
      <div className="login-container">
        {/* Welcome Side (Left) */}
        <div className="welcome-side">
          <div className="brand">
            <div className="logo-icon">♻️</div>
            <h2>TrashTalk</h2>
          </div>
        </div>
        {/* Form Side (Right) */}
        <div className="form-side">
          <h1 style={{ fontWeight: 'bold' }}>welcome</h1>
          <p className="subtitle" style={{ color: 'var(--primary-green)', fontWeight: 'bold' }}>Login in to your account to continue</p>
          <form onSubmit={handleSubmit}>
            {error && (
              <div style={{ marginBottom: '1.5rem', padding: '0.75rem', backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#dc2626', fontSize: '0.875rem' }}>
                <ShieldAlert style={{ width: '1rem', height: '1rem' }} />
                {error}
              </div>
            )}
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Select Role</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem' }}>
                {(['Super Admin', 'Admin', 'Personnel', 'Resident'] as Role[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => handleRoleChange(r)}
                    style={{
                      padding: '0.5rem',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      borderRadius: '0.375rem',
                      border: role === r ? '2px solid #065f46' : '1px solid #d1d5db',
                      backgroundColor: role === r ? '#f0fdf4' : '#ffffff',
                      color: role === r ? '#065f46' : '#374151',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Password</label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', cursor: 'pointer'
                }}
              >
                {showPassword ? <EyeOff style={{ width: '1.25rem', height: '1.25rem' }} /> : <Eye style={{ width: '1.25rem', height: '1.25rem' }} />}
              </button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  style={{ height: '1rem', width: '1rem', color: 'var(--primary-green)', border: '1px solid #d1d5db', borderRadius: '0.25rem', backgroundColor: 'white' }}
                />
                <label htmlFor="remember-me" style={{ marginLeft: '0.5rem', fontSize: '0.875rem', color: '#374151' }}>
                  Remember me
                </label>
              </div>
            </div>
            <button type="submit" className="login-btn">LOG IN</button>
          </form>
          <p className="signup-text">
            Don't have an account? <a href="#" onClick={() => navigate('/signup')}>sign up</a>
          </p>
        </div>
      </div>
    </div>
  );

}