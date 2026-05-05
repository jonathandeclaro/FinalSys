import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Eye, EyeOff } from 'lucide-react';
import './login.css';

export function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    middleName: '',
    lastName: '',
    suffix: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    address: '',
    barangay: '',
    householdMembers: '',
    residenceType: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1: // Personal Information
        return !!(formData.firstName && formData.lastName);
      case 2: // Contact Information
        return true; // Phone is optional
      case 3: // Household Information
        return true; // All fields optional
      case 4: // Account Information
        return !!(formData.email && formData.password && formData.confirmPassword && formData.password === formData.confirmPassword);
      default:
        return false;
    }
  };

  const nextStep = () => {
    if (validateStep(currentStep) && currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
      setError('');
    } else if (!validateStep(currentStep)) {
      setError('Please fill in all required fields for this section.');
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      setError('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(currentStep)) {
      setError('Please fill in all required fields for this section.');
      return;
    }
    setError('');
    // For demo purposes, just navigate back to login
    // In real app, would call signup API
    navigate('/');
  };



  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.25rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.25rem' }}>
                First Name *
              </label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Juan"
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.25rem' }}>
                Middle Name
              </label>
              <input
                type="text"
                name="middleName"
                value={formData.middleName}
                onChange={handleChange}
                placeholder="Dela"
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.25rem' }}>
                Last Name *
              </label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Cruz"
                required
              />
            </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.25rem' }}>
                  Suffix (optional)
                </label>
              <input
                type="text"
                name="suffix"
                value={formData.suffix}
                onChange={handleChange}
                placeholder="Jr., Sr., III"
              />
            </div>
          </div>
        );
      case 2:
        return (
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.25rem' }}>
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+63 912 345 6789"
            />
          </div>
        );
      case 3:
        return (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.25rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.25rem' }}>
                House No/street
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="123 Main Street"
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.25rem' }}>
                Barangay
              </label>
              <select
                name="barangay"
                value={formData.barangay}
                onChange={handleChange}
              >
                <option value="">Select Barangay</option>
                <option value="Bacong">Bacong</option>
                <option value="Barangay I">Barangay I</option>
                <option value="Barangay II">Barangay II</option>
                <option value="Barangay III">Barangay III</option>
                <option value="Barangay IV">Barangay IV</option>
                <option value="Dibalo">Dibalo</option>
                <option value="Dibayabay">Dibayabay</option>
                <option value="Dibut">Dibut</option>
                <option value="Dikapinisan">Dikapinisan</option>
                <option value="Dimanayat">Dimanayat</option>
                <option value="Diteki">Diteki</option>
                <option value="Ditumabo">Ditumabo</option>
                <option value="L. Pimentel">L. Pimentel</option>
                <option value="Nonong Senior">Nonong Senior</option>
                <option value="Real">Real</option>
                <option value="San Isidro">San Isidro</option>
                <option value="San Jose">San Jose</option>
                <option value="Zarah">Zarah</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.25rem' }}>
                Number of Household Members
              </label>
              <input
                type="number"
                name="householdMembers"
                value={formData.householdMembers}
                onChange={handleChange}
                min="1"
                placeholder="4"
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.25rem' }}>
                Type of Residence
              </label>
              <select
                name="residenceType"
                value={formData.residenceType}
                onChange={handleChange}
              >
                <option value="">Select type</option>
                <option value="house">House</option>
                <option value="apartment">Apartment</option>
                <option value="condo">Condominium</option>
                <option value="townhouse">Townhouse</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
        );
      case 4:
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.25rem' }}>
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="juan@example.com"
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.25rem' }}>
                  Password *
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required
                    style={{ width: '100%', padding: '8px 40px 8px 16px', border: '1px solid black', backgroundColor: '#f0f0f0', borderRadius: '30px', fontSize: '0.8rem' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', cursor: 'pointer', background: 'none', border: 'none'
                    }}
                  >
                    {showPassword ? <EyeOff style={{ width: '1.25rem', height: '1.25rem' }} /> : <Eye style={{ width: '1.25rem', height: '1.25rem' }} />}
                  </button>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.25rem' }}>
                  Confirm Password *
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required
                    style={{ width: '100%', padding: '8px 40px 8px 16px', border: '1px solid black', backgroundColor: '#f0f0f0', borderRadius: '30px', fontSize: '0.8rem' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    style={{
                      position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', cursor: 'pointer', background: 'none', border: 'none'
                    }}
                  >
                    {showConfirmPassword ? <EyeOff style={{ width: '1.25rem', height: '1.25rem' }} /> : <Eye style={{ width: '1.25rem', height: '1.25rem' }} />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.25rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.25rem' }}>
                First Name *
              </label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Juan"
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.25rem' }}>
                Middle Name
              </label>
              <input
                type="text"
                name="middleName"
                value={formData.middleName}
                onChange={handleChange}
                placeholder="Dela"
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.25rem' }}>
                Last Name *
              </label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Cruz"
                required
              />
            </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.25rem' }}>
                  Suffix (optional)
                </label>
              <input
                type="text"
                name="suffix"
                value={formData.suffix}
                onChange={handleChange}
                placeholder="Jr., Sr., III"
              />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundImage: 'url(/MainBackground.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '1rem' }}>
      <div className="signup-container">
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
          <p className="subtitle" style={{ color: 'var(--primary-green)', fontWeight: 'bold' }}>Create your account to get started</p>

          {error && (
            <div style={{ marginBottom: '1.5rem', padding: '0.75rem', backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#dc2626', fontSize: '0.875rem' }}>
              <ShieldAlert style={{ width: '1rem', height: '1rem' }} />
              {error}
            </div>
          )}

          {/* Progress Bar */}
          <div style={{ marginBottom: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
              <span style={{ fontSize: '0.875rem', fontWeight: '500', color: '#374151' }}>Step {currentStep} of {totalSteps}</span>
              <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>{Math.round((currentStep / totalSteps) * 100)}% Complete</span>
            </div>
            <div style={{ width: '100%', backgroundColor: '#e5e7eb', borderRadius: '9999px', height: '0.5rem' }}>
              <div style={{ backgroundColor: '#065f46', height: '0.5rem', borderRadius: '9999px', transition: 'width 0.3s ease-in-out', width: `${(currentStep / totalSteps) * 100}%` }}></div>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Current Step Content */}
            <div style={{ marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#111827', marginBottom: '0.5rem', display: 'flex', alignItems: 'center' }}>
                <div style={{
                  width: '2rem', height: '2rem', borderRadius: '9999px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: '0.75rem',
                  backgroundColor: '#065f46'
                }}>
                  <span style={{ color: 'white', fontSize: '0.875rem', fontWeight: 'bold' }}>{currentStep}</span>
                </div>
                {currentStep === 1 && 'Personal Information'}
                {currentStep === 2 && 'Contact Information'}
                {currentStep === 3 && 'Household Information'}
                {currentStep === 4 && 'Account Information'}
              </h3>
              {renderCurrentStep()}
            </div>

            {/* Navigation Buttons */}
            <div style={{ paddingTop: '0.5rem', borderTop: '1px solid #d1d5db', display: 'flex', justifyContent: 'space-between' }}>
              <button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 1}
                style={{
                  padding: '0.5rem 1.5rem', fontSize: '0.875rem', fontWeight: '500', borderRadius: '0.5rem', transition: 'all 0.2s',
                  backgroundColor: currentStep === 1 ? '#e5e7eb' : '#e5e7eb', color: currentStep === 1 ? '#9ca3af' : '#374151',
                  cursor: currentStep === 1 ? 'not-allowed' : 'pointer',
                  border: 'none'
                }}
              >
                Previous
              </button>

              {currentStep < totalSteps ? (
                <button
                  type="button"
                  onClick={nextStep}
                  style={{
                    padding: '0.5rem 1.5rem', backgroundColor: '#065f46', color: 'white', fontSize: '0.875rem', fontWeight: '500',
                    borderRadius: '0.5rem', border: 'none', cursor: 'pointer', transition: 'background-color 0.2s'
                  }}
                >
                  Next
                </button>
              ) : (
                <button
                  type="submit"
                  style={{
                    padding: '0.5rem 1.5rem', backgroundColor: '#065f46', color: 'white', fontSize: '0.875rem', fontWeight: '500',
                    borderRadius: '0.5rem', border: 'none', cursor: 'pointer', transition: 'background-color 0.2s'
                  }}
                >
                  Create Account
                </button>
              )}
            </div>
          </form>

          <p className="signup-text" style={{ marginTop: '0.5rem', textAlign: 'center' }}>
            Already have an account? <a href="#" onClick={() => navigate('/')}>sign in</a>
          </p>
        </div>
      </div>
    </div>
  );
}