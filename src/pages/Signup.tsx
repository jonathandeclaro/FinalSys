import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Eye, EyeOff } from 'lucide-react';
import './login.css';
import { userService } from '../services/UserService';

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
  const [passwordValidation, setPasswordValidation] = useState({
    minLength: false,
    uppercase: false,
    lowercase: false,
    number: false,
    specialChar: false
  });
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpError, setOtpError] = useState('');

  const validatePassword = (password: string) => {
    setPasswordValidation({
      minLength: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
      specialChar: /[!@#$%^&*()_+\-=[\]{};':"|,.<>?]/.test(password)
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Validate password in real-time
    if (name === 'password') {
      validatePassword(value);
    }
  };

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1: // Personal Information
        return !!(formData.firstName && formData.lastName);
      case 2: // Contact Information
        return true; // Phone is optional
      case 3: // Household Information
        return true; // All fields optional
      case 4: { // Account Information
        const isPasswordValid = passwordValidation.minLength && passwordValidation.uppercase &&
                               passwordValidation.lowercase && passwordValidation.number && passwordValidation.specialChar;
        return !!(formData.email && formData.password && formData.confirmPassword &&
                 formData.password === formData.confirmPassword && isPasswordValid);
      }
      default:
        return false;
    }
  };

  const getStrengthPercentage = () => {
    const validCount = Object.values(passwordValidation).filter(Boolean).length;
    return (validCount / 5) * 100;
  };

  const getStrengthLabel = () => {
    const percentage = getStrengthPercentage();
    if (percentage < 40) return 'Weak';
    if (percentage < 60) return 'Fair';
    if (percentage < 80) return 'Good';
    return 'Strong';
  };

  const getStrengthColor = () => {
    const percentage = getStrengthPercentage();
    if (percentage < 40) return '#ef4444'; // Red
    if (percentage < 60) return '#f59e0b'; // Yellow/Orange
    if (percentage < 80) return '#3b82f6'; // Blue
    return '#10b981'; // Green
  };

  const getUnmetRequirements = () => {
    const requirements = [
      { key: 'minLength', text: 'At least 8 characters' },
      { key: 'uppercase', text: 'One uppercase letter (A-Z)' },
      { key: 'lowercase', text: 'One lowercase letter (a-z)' },
      { key: 'number', text: 'One number (0-9)' },
      { key: 'specialChar', text: 'One special character (!@#$%^&*)' }
    ];

    return requirements.filter(req => !passwordValidation[req.key as keyof typeof passwordValidation]);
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
    setShowOtpModal(true);
  };

  const handleOtpSubmit = () => {
    // Validate OTP
    if (otpCode.length !== 6 || !/^\d+$/.test(otpCode)) {
      setOtpError('Please enter a valid 6-digit code.');
      return;
    }

    // Simulate OTP verification (in real app, this would verify with backend)
    console.log('OTP verified:', otpCode);

    // Create pending user after OTP verification
    try {
      const newUser = userService.addUser({
        firstName: formData.firstName,
        middleName: formData.middleName || undefined,
        lastName: formData.lastName,
        suffix: formData.suffix || undefined,
        email: formData.email,
        phone: formData.phone || undefined,
        address: formData.address || undefined,
        barangay: formData.barangay || undefined,
        householdMembers: formData.householdMembers ? parseInt(formData.householdMembers) : undefined,
        residenceType: formData.residenceType || undefined
      });

      console.log('User registration submitted:', newUser);
      setShowOtpModal(false);
      // In real app, show success message and redirect to login
      alert('Registration completed successfully! Your account will be reviewed by administrators.');
      navigate('/');
    } catch (error) {
      setOtpError('Registration failed. Please try again.');
      console.error('Signup error:', error);
    }
  };

  const handleOtpChange = (value: string) => {
    // Only allow numeric input
    const numericValue = value.replace(/\D/g, '');
    if (numericValue.length <= 6) {
      setOtpCode(numericValue);
      setOtpError('');
    }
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

                {/* Password Strength Indicator */}
                {formData.password && (
                  <div style={{ marginTop: '0.75rem' }}>
                    {/* Strength Bar */}
                    <div style={{ marginBottom: '0.5rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                        <span style={{ fontSize: '0.875rem', fontWeight: '600', color: '#374151' }}>
                          Password Strength
                        </span>
                        <span style={{
                          fontSize: '0.8125rem',
                          fontWeight: '600',
                          color: getStrengthColor()
                        }}>
                          {getStrengthLabel()}
                        </span>
                      </div>
                      <div style={{
                        width: '100%',
                        height: '0.5rem',
                        backgroundColor: '#e2e8f0',
                        borderRadius: '9999px',
                        overflow: 'hidden'
                      }}>
                        <div style={{
                          width: `${getStrengthPercentage()}%`,
                          height: '100%',
                          backgroundColor: getStrengthColor(),
                          borderRadius: '9999px',
                          transition: 'all 0.3s ease-in-out',
                          transformOrigin: 'left'
                        }} />
                      </div>
                    </div>

                    {/* Remaining Requirements */}
                    {getUnmetRequirements().length > 0 && (
                      <div style={{
                        padding: '0.75rem',
                        backgroundColor: '#fef2f2',
                        border: '1px solid #fecaca',
                        borderRadius: '0.5rem'
                      }}>
                        <div style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                          gap: '0.5rem'
                        }}>
                          {getUnmetRequirements().map((requirement, index) => (
                            <div
                              key={requirement.key}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                fontSize: '0.8125rem',
                                color: '#dc2626',
                                animation: `fadeIn 0.3s ease-out ${index * 0.1}s both`
                              }}
                            >
                              <div style={{
                                width: '0.75rem',
                                height: '0.75rem',
                                borderRadius: '50%',
                                backgroundColor: '#dc2626',
                                flexShrink: 0
                              }} />
                              <span>{requirement.text}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* CSS Animation */}
                <style jsx>{`
                  @keyframes fadeIn {
                    0% {
                      opacity: 0;
                      transform: translateY(5px);
                    }
                    100% {
                      opacity: 1;
                      transform: translateY(0);
                    }
                  }
                `}</style>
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
              <span style={{ fontSize: '0.875rem', color: '#6b7280', marginLeft: '1rem' }}>{Math.round((currentStep / totalSteps) * 100)}% Complete</span>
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
                  Verify Email
                </button>
              )}
            </div>
          </form>

          <p className="signup-text" style={{ marginTop: '0.5rem', textAlign: 'center' }}>
            Already have an account? <a href="#" onClick={() => navigate('/')}>sign in</a>
          </p>
        </div>
      </div>

      {/* OTP Verification Modal */}
      {showOtpModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full">
            <div className="p-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  Verify Your Email
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  We've sent a 6-digit verification code to <strong>{formData.email}</strong>
                </p>
              </div>

              {otpError && (
                <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md">
                  <p className="text-sm text-red-600 dark:text-red-400">{otpError}</p>
                </div>
              )}

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 text-center">
                  Enter Verification Code
                </label>
                <input
                  type="text"
                  value={otpCode}
                  onChange={(e) => handleOtpChange(e.target.value)}
                  placeholder="000000"
                  maxLength={6}
                  className="w-full text-center text-2xl font-mono tracking-widest border-2 border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                  autoFocus
                />
                <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-2">
                  Enter the 6-digit code sent to your email
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setShowOtpModal(false);
                    setOtpCode('');
                    setOtpError('');
                  }}
                  className="flex-1 px-4 py-2 text-gray-600 dark:text-gray-400 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleOtpSubmit}
                  disabled={otpCode.length !== 6}
                  className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-md transition-colors"
                >
                  Create Account
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}