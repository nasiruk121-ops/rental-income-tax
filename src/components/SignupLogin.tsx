import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Camera, Upload, Mail, Lock, User, Phone, MapPin, Eye, EyeOff, ArrowLeft } from 'lucide-react';

type UserRole = 'property_owner' | 'tenant' | 'community_manager';
type AuthMode = 'role-select' | 'signup' | 'login' | 'document-upload' | 'photo-capture' | 'info-form' | 'otp-verification' | 'password-setup' | 'forgot-password' | 'reset-password';

const SignupLogin: React.FC = () => {
  const [mode, setMode] = useState<AuthMode>('role-select');
  const [selectedRole, setSelectedRole] = useState<UserRole>('property_owner');
  const [currentStep, setCurrentStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    phone: '',
    address: '',
    otp: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const success = await login(formData.email, formData.password);
      if (success) {
        navigate('/dashboard');
      } else {
        setError('Invalid email or password');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignupStep = (nextStep: AuthMode) => {
    if (nextStep === 'document-upload') {
      setCurrentStep(2);
    } else if (nextStep === 'photo-capture') {
      setCurrentStep(3);
    } else if (nextStep === 'info-form') {
      setCurrentStep(4);
    } else if (nextStep === 'otp-verification') {
      setCurrentStep(5);
    } else if (nextStep === 'password-setup') {
      setCurrentStep(6);
    }
    setMode(nextStep);
  };

  const renderProgressSteps = () => (
    <div className="flex justify-center mb-6">
      {[1, 2, 3, 4, 5].map((step) => (
        <div key={step} className="flex items-center">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              step <= currentStep
                ? 'bg-blue-500 text-white'
                : 'bg-gray-300 text-gray-600'
            }`}
          >
            {step}
          </div>
          {step < 5 && (
            <div
              className={`w-8 h-1 ${
                step < currentStep ? 'bg-blue-500' : 'bg-gray-300'
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );

  if (mode === 'role-select') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-blue-600 mb-2">RIT</h1>
            <div className="text-center mb-6">
              <span className="text-lg text-orange-400 bg-orange-100 px-4 py-1 rounded-full">
                SIGNUP-LOGIN PAGE FOR ALL
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <button
              onClick={() => {
                setSelectedRole('property_owner');
                setMode('login');
              }}
              className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
            >
              Property owner
            </button>
            <button
              onClick={() => {
                setSelectedRole('tenant');
                setMode('login');
              }}
              className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
            >
              Tenant
            </button>
            <button
              onClick={() => {
                setSelectedRole('community_manager');
                setMode('login');
              }}
              className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
            >
              Community manager
            </button>
          </div>

          <div className="text-center mt-6">
            <p className="text-sm text-gray-600">
              Have an account?{' '}
              <button className="text-blue-500 font-medium">LOGIN</button>
            </p>
            <button className="text-blue-500 text-sm mt-2">Help</button>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'login') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
          <button
            onClick={() => setMode('role-select')}
            className="mb-4 p-2 text-gray-600 hover:text-gray-800"
          >
            <ArrowLeft size={24} />
          </button>

          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-blue-600 mb-4">RIT</h1>
            <h2 className="text-xl font-bold text-blue-500 mb-4">LOGIN</h2>
          </div>

          <div className="space-y-4 mb-6">
            <button
              onClick={() => {
                setSelectedRole('property_owner');
                setFormData({ ...formData, email: 'owner@demo.com' });
              }}
              className={`w-full py-3 rounded-lg font-medium transition-colors ${
                selectedRole === 'property_owner'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Property owner
            </button>
            <button
              onClick={() => {
                setSelectedRole('tenant');
                setFormData({ ...formData, email: 'tenant@demo.com' });
              }}
              className={`w-full py-3 rounded-lg font-medium transition-colors ${
                selectedRole === 'tenant'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Tenant
            </button>
            <button
              onClick={() => {
                setSelectedRole('community_manager');
                setFormData({ ...formData, email: 'manager@demo.com' });
              }}
              className={`w-full py-3 rounded-lg font-medium transition-colors ${
                selectedRole === 'community_manager'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Community manager
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="email"
                placeholder="Email or username or Phone number"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pr-12"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <div className="flex items-center">
              <input type="checkbox" className="mr-2" />
              <span className="text-sm text-gray-600">Save my login credentials</span>
            </div>

            <button
              onClick={() => setMode('forgot-password')}
              className="text-blue-500 text-sm"
            >
              I forgot my password
            </button>

            {error && (
              <div className="text-red-500 text-sm text-center">{error}</div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors disabled:opacity-50"
            >
              {loading ? 'Logging in...' : 'LOGIN'}
            </button>
          </form>

          <div className="text-center mt-6">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <button
                onClick={() => setMode('signup')}
                className="text-blue-500 font-medium"
              >
                Signup
              </button>
            </p>
            <button className="text-blue-500 text-sm mt-2">Help</button>
          </div>

          <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
            <p className="text-xs text-yellow-700 font-medium">Demo Credentials:</p>
            <p className="text-xs text-yellow-600">Password: password123</p>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'signup') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
          <button
            onClick={() => setMode('login')}
            className="mb-4 p-2 text-gray-600 hover:text-gray-800"
          >
            <ArrowLeft size={24} />
          </button>

          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-blue-600 mb-4">RIT</h1>
            <h2 className="text-xl font-bold text-blue-500 mb-4">SIGNUP</h2>
          </div>

          {renderProgressSteps()}

          <div className="space-y-4 mb-6">
            <button
              onClick={() => setSelectedRole('property_owner')}
              className={`w-full py-3 rounded-lg font-medium transition-colors ${
                selectedRole === 'property_owner'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Property owner
            </button>
            <button
              onClick={() => setSelectedRole('tenant')}
              className={`w-full py-3 rounded-lg font-medium transition-colors ${
                selectedRole === 'tenant'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Tenant
            </button>
            <button
              onClick={() => setSelectedRole('community_manager')}
              className={`w-full py-3 rounded-lg font-medium transition-colors ${
                selectedRole === 'community_manager'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Community manager
            </button>
          </div>

          <button
            onClick={() => handleSignupStep('document-upload')}
            className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
          >
            NEXT
          </button>

          <div className="text-center mt-6">
            <p className="text-sm text-gray-600">
              Have an account?{' '}
              <button
                onClick={() => setMode('login')}
                className="text-blue-500 font-medium"
              >
                LOGIN
              </button>
            </p>
            <button className="text-blue-500 text-sm mt-2">Help</button>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'document-upload') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
          <button
            onClick={() => setMode('signup')}
            className="mb-4 p-2 text-gray-600 hover:text-gray-800"
          >
            <ArrowLeft size={24} />
          </button>

          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-blue-600 mb-4">RIT</h1>
          </div>

          {renderProgressSteps()}

          <div className="text-center mb-8">
            <h2 className="text-lg font-medium text-blue-500 mb-4">Upload your ID document</h2>
            <p className="text-sm text-gray-600">
              Supported format<br />
              *.jpg, *.pdf, *.jpeg
            </p>
          </div>

          <div className="space-y-4 mb-8">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <Upload className="mx-auto mb-2 text-gray-400" size={48} />
              <p className="text-sm text-gray-600 mb-2">Local ID</p>
              <p className="text-sm text-gray-600 mb-2">Passport</p>
              <button className="text-blue-500 text-sm">Upload document</button>
            </div>
          </div>

          <button
            onClick={() => handleSignupStep('photo-capture')}
            className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
          >
            NEXT
          </button>

          <div className="text-center mt-6">
            <p className="text-sm text-gray-600">
              Have an account?{' '}
              <button
                onClick={() => setMode('login')}
                className="text-blue-500 font-medium"
              >
                LOGIN
              </button>
            </p>
            <button className="text-blue-500 text-sm mt-2">Help</button>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'photo-capture') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
          <button
            onClick={() => setMode('document-upload')}
            className="mb-4 p-2 text-gray-600 hover:text-gray-800"
          >
            <ArrowLeft size={24} />
          </button>

          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-blue-600 mb-4">RIT</h1>
          </div>

          {renderProgressSteps()}

          <div className="text-center mb-8">
            <div className="w-32 h-32 bg-blue-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
              <Camera className="text-blue-500" size={48} />
            </div>
            <button className="bg-blue-500 text-white px-6 py-2 rounded-lg mb-4">
              Take a picture
            </button>
            <p className="text-sm text-gray-600">Upload from phone</p>
          </div>

          <button
            onClick={() => handleSignupStep('info-form')}
            className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
          >
            NEXT
          </button>

          <div className="text-center mt-6">
            <p className="text-sm text-gray-600">
              Have an account?{' '}
              <button
                onClick={() => setMode('login')}
                className="text-blue-500 font-medium"
              >
                LOGIN
              </button>
            </p>
            <button className="text-blue-500 text-sm mt-2">Help</button>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'info-form') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
          <button
            onClick={() => setMode('photo-capture')}
            className="mb-4 p-2 text-gray-600 hover:text-gray-800"
          >
            <ArrowLeft size={24} />
          </button>

          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-blue-600 mb-4">RIT</h1>
          </div>

          {renderProgressSteps()}

          <div className="text-center mb-8">
            <h2 className="text-lg font-medium text-blue-500 mb-4">Check your information</h2>
          </div>

          <form className="space-y-4 mb-8">
            <input
              type="text"
              placeholder="First name"
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="text"
              placeholder="Middle name(s)"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="text"
              placeholder="Given Name"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="Date of birth"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="text"
              placeholder="City of birth"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </form>

          <button
            onClick={() => handleSignupStep('otp-verification')}
            className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
          >
            NEXT
          </button>

          <div className="text-center mt-6">
            <p className="text-sm text-gray-600">
              Have an account?{' '}
              <button
                onClick={() => setMode('login')}
                className="text-blue-500 font-medium"
              >
                LOGIN
              </button>
            </p>
            <button className="text-blue-500 text-sm mt-2">Help</button>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'otp-verification') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
          <button
            onClick={() => setMode('info-form')}
            className="mb-4 p-2 text-gray-600 hover:text-gray-800"
          >
            <ArrowLeft size={24} />
          </button>

          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-blue-600 mb-4">RIT</h1>
          </div>

          {renderProgressSteps()}

          <div className="text-center mb-8">
            <h2 className="text-lg font-medium text-blue-500 mb-4">PUT A RETRIEVAL EMAIL</h2>
            <p className="text-sm text-gray-600 mb-4">
              Make sure that you have access to this mail box. This mail will be used to retrieve your account in case you forget your password.
            </p>
          </div>

          <form className="space-y-4 mb-8">
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <p className="text-sm text-gray-600">We sent an OTP on your email.</p>
            <div className="flex space-x-2">
              <input
                type="text"
                placeholder="Enter OTP here"
                value={formData.otp}
                onChange={(e) => setFormData({ ...formData, otp: e.target.value })}
                className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <button
                type="button"
                className="bg-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
              >
                OTP
              </button>
            </div>
            <p className="text-sm text-gray-600">
              I have not received the OTP{' '}
              <button className="text-blue-500">Resend</button>
            </p>
          </form>

          <button
            onClick={() => handleSignupStep('password-setup')}
            className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
          >
            NEXT
          </button>
        </div>
      </div>
    );
  }

  if (mode === 'password-setup') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
          <button
            onClick={() => setMode('otp-verification')}
            className="mb-4 p-2 text-gray-600 hover:text-gray-800"
          >
            <ArrowLeft size={24} />
          </button>

          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-blue-600 mb-4">RIT</h1>
          </div>

          {renderProgressSteps()}

          <div className="text-center mb-8">
            <h2 className="text-lg font-medium text-blue-500 mb-4">USERNAME AND PASSWORD</h2>
            <p className="text-sm text-gray-600 mb-4">
              A strong password is a mix of uppercase letters, lowercase letters, numbers, and special characters.
            </p>
          </div>

          <form className="space-y-4 mb-8">
            <input
              type="text"
              placeholder="Username"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Type your password here"
                value={formData.newPassword}
                onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            <button className="text-blue-500 text-sm">Retrieve the password</button>
          </form>

          <button
            onClick={() => {
              // Simulate successful signup
              navigate('/dashboard');
            }}
            className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
          >
            NEXT
          </button>

          <div className="text-center mt-6">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <button
                onClick={() => setMode('signup')}
                className="text-blue-500 font-medium"
              >
                Signup
              </button>
            </p>
            <button className="text-blue-500 text-sm mt-2">Help</button>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'forgot-password') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
          <button
            onClick={() => setMode('login')}
            className="mb-4 p-2 text-gray-600 hover:text-gray-800"
          >
            <ArrowLeft size={24} />
          </button>

          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-blue-600 mb-4">RIT</h1>
            <div className="mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Mail className="text-blue-500" size={24} />
              </div>
              <p className="text-sm text-gray-600">
                Insert your retrieval<br />
                email address.
              </p>
            </div>
          </div>

          <form className="space-y-4 mb-8">
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </form>

          <button
            onClick={() => setMode('reset-password')}
            className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
          >
            NEXT
          </button>

          <div className="text-center mt-6">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <button
                onClick={() => setMode('signup')}
                className="text-blue-500 font-medium"
              >
                Signup
              </button>
            </p>
            <button className="text-blue-500 text-sm mt-2">Help</button>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'reset-password') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
          <button
            onClick={() => setMode('forgot-password')}
            className="mb-4 p-2 text-gray-600 hover:text-gray-800"
          >
            <ArrowLeft size={24} />
          </button>

          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-blue-600 mb-4">RIT</h1>
            <div className="mb-4">
              <div className="flex justify-center items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-blue-500 rounded-full"></div>
                <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
              </div>
              <h2 className="text-lg font-medium text-blue-500 mb-2">Check your mail box</h2>
              <p className="text-sm text-gray-600">
                We sent a password retrieval email to<br />
                <span className="text-blue-500">youraddress@email.com</span><br />
                This email is valid for 24hours
              </p>
              <div className="bg-blue-500 text-white px-4 py-2 rounded-lg inline-block mt-4">
                <span className="text-2xl font-bold">60</span>
                <span className="text-sm">Seconds</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setMode('login')}
            className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
          >
            DONE
          </button>

          <div className="text-center mt-6">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <button
                onClick={() => setMode('signup')}
                className="text-blue-500 font-medium"
              >
                Signup
              </button>
            </p>
            <button className="text-blue-500 text-sm mt-2">Help</button>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default SignupLogin;