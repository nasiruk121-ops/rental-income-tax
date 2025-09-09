import React, { useRef, useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Camera, Upload, Mail, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import Tesseract from 'tesseract.js';

type UserRole = 'property_owner' | 'tenant' | 'community_manager';
type AuthMode =
  | 'role-select'
  | 'signup'
  | 'login'
  | 'document-upload'
  | 'info-form'
  | 'otp-verification'
  | 'email-otp'
  | 'password-setup'
  | 'forgot-password'
  | 'reset-password';

const SignupLogin: React.FC = () => {
  const [mode, setMode] = useState<AuthMode>('role-select');
  const [selectedRole, setSelectedRole] = useState<UserRole>('property_owner');
  const [currentStep, setCurrentStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);

  const [docType, setDocType] = useState<'local_id' | 'passport' | null>(null);
  const [docFile, setDocFile] = useState<File | null>(null);
  const [showUploadOptions, setShowUploadOptions] = useState(false);
  const [ocrLoading, setOcrLoading] = useState(false);

  const [showHelp, setShowHelp] = useState(false);

  // Forgot-password → "Check your mail box" countdown
  const [resetTimer, setResetTimer] = useState(60);

  const [pwdErr, setPwdErr] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    // login
    email: '',
    password: '',
    // FIRST SCREEN (OCR fills these)
    firstName: '',
    middleName: '',
    lastName: '',
    dob: '',
    cityOfBirth: '',
    sex: '' as '' | 'M' | 'F',
    // SECOND SCREEN (user enters these)
    profession: '',
    maritalStatus: '',
    address: '',
    phoneCountry: '+86',
    phone: '',
    otp: '',
    // email OTP
    emailOtp: '',
    // final step
    username: '',
    newPassword: '',
    confirmPassword: '',
  });

  // -------- Effects --------

  // Pre-fill saved email (if you want that behavior)
  useEffect(() => {
    const saved = localStorage.getItem('savedEmail');
    if (saved) {
      setFormData((p) => ({ ...p, email: saved }));
    }
  }, []);

  // Countdown only on reset-password screen
  useEffect(() => {
    if (mode !== 'reset-password') return;
    if (resetTimer === 0) return;

    const id = setInterval(() => {
      setResetTimer((t) => (t > 0 ? t - 1 : 0));
    }, 1000);

    return () => clearInterval(id);
  }, [mode, resetTimer]);

  // -------- Helpers --------

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const success = await login(formData.email, formData.password);
      if (success) {
        // Persist “saved” state since checkbox is always on
        localStorage.setItem('savedLogin', '1');
        localStorage.setItem('savedEmail', formData.email);
        navigate('/dashboard');
      } else {
        setError('Wrong password');
      }
    } catch {
      setError('Wrong password');
    } finally {
      setLoading(false);
    }
  };

  const handleSignupStep = (nextStep: AuthMode) => {
    if (nextStep === 'document-upload') setCurrentStep(2);
    else if (nextStep === 'info-form') setCurrentStep(4);
    else if (nextStep === 'otp-verification') setCurrentStep(4);
    else if (nextStep === 'email-otp') setCurrentStep(5);
    else if (nextStep === 'password-setup') setCurrentStep(6);
    setMode(nextStep);
  };

  const renderProgressSteps = () => (
    <div className="flex justify-center mb-6">
      {[1, 2, 3, 4, 5].map((step) => (
        <div key={step} className="flex items-center">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              step <= currentStep ? 'bg-blue-500 text-white' : 'bg-gray-300 text-gray-600'
            }`}
          >
            {step}
          </div>
          {step < 5 && (
            <div className={`w-8 h-1 ${step < currentStep ? 'bg-blue-500' : 'bg-gray-300'}`} />
          )}
        </div>
      ))}
    </div>
  );

  // Password strength helper
  const evaluatePassword = (s: string) => {
    let score = 0;
    if (s.length >= 8) score++; // length
    if (/[a-z]/.test(s)) score++; // lower
    if (/[A-Z]/.test(s)) score++; // upper
    if (/\d/.test(s)) score++; // digit
    if (/[^A-Za-z0-9]/.test(s)) score++; // symbol
    let label = 'Very Weak';
    if (score >= 4) label = 'Strong';
    else if (score === 3) label = 'Medium';
    else if (score === 2) label = 'Weak';
    return { score, label }; // max score = 5
  };

  const HelpModal: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
    if (!open) return null;
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        <div className="bg-white w-[90%] max-w-md rounded-xl p-6 shadow-xl">
          <h3 className="text-lg font-semibold text-blue-600 mb-3">Need help?</h3>
          <ul className="text-sm text-gray-700 space-y-2 mb-4 list-disc pl-5">
            <li>Use demo emails: owner@demo.com, tenant@demo.com, manager@demo.com</li>
            <li>
              Password for demo users: <span className="font-mono">password123</span>
            </li>
            <li>For signup, follow steps: Upload ID → Info → Phone OTP → Email OTP → Password.</li>
          </ul>
          <button onClick={onClose} className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600">
            Close
          </button>
        </div>
      </div>
    );
  };

  // -------- Screens --------

  if (mode === 'role-select') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-blue-600 mb-2">RIT</h1>
            <div className="text-center mb-6" />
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
              <button onClick={() => setMode('signup')} className="text-blue-500 font-medium">
                SIGNUP
              </button>
            </p>
            <button onClick={() => setShowHelp(true)} className="text-blue-500 text-sm mt-2">
              Help
            </button>
          </div>

          <HelpModal open={showHelp} onClose={() => setShowHelp(false)} />
        </div>
      </div>
    );
  }

  if (mode === 'login') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
          <button onClick={() => setMode('role-select')} className="mb-4 p-2 text-gray-600 hover:text-gray-800">
            <ArrowLeft size={24} />
          </button>

          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-blue-600 leading-none">RIT</h1>
            <div className="mt-2 h-1 w-24 bg-blue-600 mx-auto rounded-full" />
          </div>

          {/* Inputs */}
          <form onSubmit={handleLogin} className="space-y-5">
            <input
              type="text"
              placeholder="Email or username or Phone number"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full border-b border-gray-400 focus:outline-none focus:border-blue-500 p-2"
              required
            />

            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full border-b border-gray-400 focus:outline-none focus:border-blue-500 p-2 pr-10"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500"
                aria-label="toggle password"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {/* Always-checked "save my login credentials" */}
            <label className="flex items-center gap-2 text-gray-600 text-sm select-none">
              <input type="checkbox" checked readOnly className="w-5 h-5 accent-blue-500" />
              save my login credentials
            </label>

            {/* Forgot password link */}
            <div className="text-center">
              <button
                type="button"
                onClick={() => setMode('forgot-password')}
                className="text-blue-600 font-semibold border border-dotted border-gray-400 px-3 py-2 rounded"
              >
                I forgot my password
              </button>
            </div>

            {/* Login button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loading ? 'Logging in…' : 'LOGIN'}
            </button>

            {/* Centered red error when password is wrong */}
            {error && <div className="text-center text-red-600 font-medium mt-2">{error}</div>}
          </form>

          {/* Footer */}
          <div className="text-center mt-6">
            <p className="text-sm text-gray-600">
              Don't have an account ?{' '}
              <button onClick={() => setMode('signup')} className="text-blue-600 font-semibold">
                Signup
              </button>
            </p>
            <button onClick={() => setShowHelp(true)} className="text-blue-500 text-sm mt-2">
              Help
            </button>
          </div>

          <HelpModal open={showHelp} onClose={() => setShowHelp(false)} />
        </div>
      </div>
    );
  }

  if (mode === 'signup') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
          <button onClick={() => setMode('login')} className="mb-4 p-2 text-gray-600 hover:text-gray-800">
            <ArrowLeft size={24} />
          </button>

          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-blue-600 mb-4">RIT</h1>
            <h2 className="text-xl font-bold text-blue-500 mb-4">SIGNUP</h2>
          </div>

          <div className="space-y-4 mb-6">
            <button
              onClick={() => setSelectedRole('property_owner')}
              className={`w-full py-3 rounded-lg font-medium transition-colors ${
                selectedRole === 'property_owner' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Property owner
            </button>
            <button
              onClick={() => setSelectedRole('tenant')}
              className={`w-full py-3 rounded-lg font-medium transition-colors ${
                selectedRole === 'tenant' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Tenant
            </button>
            <button
              onClick={() => setSelectedRole('community_manager')}
              className={`w-full py-3 rounded-lg font-medium transition-colors ${
                selectedRole === 'community_manager' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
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
              <button onClick={() => setMode('login')} className="text-blue-500 font-medium">
                LOGIN
              </button>
            </p>
            <button onClick={() => setShowHelp(true)} className="text-blue-500 text-sm mt-2">
              Help
            </button>
          </div>

          <HelpModal open={showHelp} onClose={() => setShowHelp(false)} />
        </div>
      </div>
    );
  }

  if (mode === 'document-upload') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md relative">
          <button onClick={() => setMode('signup')} className="mb-4 p-2 text-gray-600 hover:text-gray-800">
            <ArrowLeft size={24} />
          </button>

          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-blue-600 mb-4">RIT</h1>
          </div>

          {renderProgressSteps()}

          <div className="text-center mb-8">
            <h2 className="text-lg font-medium text-blue-500 mb-4">Upload your ID document</h2>
            <p className="text-sm text-gray-600">
              Supported format
              <br />
              *.jpg, *.jpeg, *.png, *.pdf
            </p>
          </div>

          {/* If file is uploaded, show preview + actions */}
          {docFile ? (
            <div className="mb-6">
              <div className="w-full border rounded-lg p-3 flex flex-col items-center">
                {docFile.type.startsWith('image/') ? (
                  <img src={URL.createObjectURL(docFile)} alt="preview" className="w-48 h-48 object-cover rounded-lg mb-4" />
                ) : (
                  <p className="text-sm text-gray-700 mb-4">{docFile.name}</p>
                )}

                <div className="flex gap-4">
                  {/* OCR + Next */}
                  <button
                    onClick={async () => {
                      if (!docFile) return;
                      setOcrLoading(true);
                      try {
                        const {
                          data: { text },
                        } = await Tesseract.recognize(docFile, 'eng');

                        const upper = text.toUpperCase();
                        const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

                        // sex
                        let sex: '' | 'M' | 'F' = '';
                        if (/\bMALE\b/.test(upper) || /\bSEX[:\s]*M\b/.test(upper)) sex = 'M';
                        if (/\bFEMALE\b/.test(upper) || /\bSEX[:\s]*F\b/.test(upper)) sex = 'F';

                        // naive extraction (customize to your IDs)
                        const firstName = lines[0] ?? '';
                        const lastName = lines[1] ?? '';
                        const dobMatch =
                          upper.match(/DATE\s*OF\s*BIRTH[:\s]*([0-3]?\d[\/\.\-\s][01]?\d[\/\.\-\s](?:19|20)\d{2})/) ||
                          upper.match(/\b([0-3]?\d[\/\.\-\s][01]?\d[\/\.\-\s](?:19|20)\d{2})\b/);
                        const dob = dobMatch ? dobMatch[1].replace(/\s+/g, '-') : '';

                        const cityMatch = text.match(/(?:City|Place)\s*of\s*birth[:\s]*([A-Za-z \-']{2,})/i);
                        const cityOfBirth = cityMatch ? cityMatch[1].trim() : '';

                        setFormData((prev) => ({
                          ...prev,
                          firstName: firstName || prev.firstName,
                          lastName: lastName || prev.lastName,
                          dob: dob || prev.dob,
                          cityOfBirth: cityOfBirth || prev.cityOfBirth,
                          sex,
                        }));

                        handleSignupStep('info-form');
                      } catch (e) {
                        console.error(e);
                        alert('Could not extract info, please fill manually.');
                        handleSignupStep('info-form');
                      } finally {
                        setOcrLoading(false);
                      }
                    }}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 disabled:opacity-50"
                    disabled={ocrLoading}
                  >
                    {ocrLoading ? 'Extracting...' : 'Looks good → NEXT'}
                  </button>

                  {/* Retake / Reupload */}
                  <button onClick={() => setDocFile(null)} className="bg-gray-300 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-400">
                    Retake / Reupload
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Document type selection */}
              <div className="flex justify-center gap-4 mb-4">
                <button
                  onClick={() => setDocType('local_id')}
                  className={`px-4 py-2 rounded-lg border ${docType === 'local_id' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'}`}
                >
                  Local ID
                </button>
                <button
                  onClick={() => setDocType('passport')}
                  className={`px-4 py-2 rounded-lg border ${docType === 'passport' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'}`}
                >
                  Passport
                </button>
              </div>

              {/* Upload document button */}
              <button
                type="button"
                disabled={!docType}
                onClick={() => setShowUploadOptions(true)}
                className={`w-full py-3 rounded-lg font-semibold mb-3
                ${docType ? 'bg-gray-200 text-gray-900 hover:bg-gray-300' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
              >
                Upload document
              </button>
            </>
          )}

          {/* Modal popup: camera vs phone */}
          {showUploadOptions && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg shadow-lg p-6 w-80">
                <h3 className="text-lg font-semibold mb-4 text-center">Choose option</h3>
                <div className="space-y-4">
                  <button
                    className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600"
                    onClick={() => {
                      setShowUploadOptions(false);
                      document.getElementById('doc-upload-camera')?.click();
                    }}
                  >
                    Take a picture
                  </button>
                  <button
                    className="w-full bg-pink-200 text-blue-700 py-3 rounded-lg font-medium hover:bg-pink-300"
                    onClick={() => {
                      setShowUploadOptions(false);
                      document.getElementById('doc-upload-file')?.click();
                    }}
                  >
                    Upload from phone
                  </button>
                </div>
                <button className="w-full mt-4 text-gray-600 text-sm" onClick={() => setShowUploadOptions(false)}>
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Hidden inputs */}
          <input
            type="file"
            accept="image/*"
            capture="environment"
            id="doc-upload-camera"
            className="hidden"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                setDocFile(e.target.files[0]);
              }
            }}
          />
          <input
            type="file"
            accept=".jpg,.jpeg,.png,.pdf,image/*"
            id="doc-upload-file"
            className="hidden"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                setDocFile(e.target.files[0]);
              }
            }}
          />

          <div className="text-center mt-4">
            <button onClick={() => setShowHelp(true)} className="text-blue-500 text-sm">
              Help
            </button>
          </div>
          <HelpModal open={showHelp} onClose={() => setShowHelp(false)} />
        </div>
      </div>
    );
  }

  if (mode === 'info-form') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
          <button onClick={() => setMode('document-upload')} className="mb-4 p-2 text-gray-600 hover:text-gray-800">
            <ArrowLeft size={24} />
          </button>

          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-blue-600">RIT</h1>
          </div>

          {renderProgressSteps()}

          <h2 className="text-lg font-semibold text-blue-500 text-center mb-4">Check your information</h2>

          <form className="space-y-4 mb-6">
            <input
              type="text"
              placeholder="First name"
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="Last name"
              value={formData.lastName}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="date"
              placeholder="Date of birth"
              value={formData.dob}
              onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="City of birth"
              value={formData.cityOfBirth}
              onChange={(e) => setFormData({ ...formData, cityOfBirth: e.target.value })}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />

            {/* Sex (M/F) */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">Sex</span>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="sex"
                  checked={formData.sex === 'M'}
                  onChange={() => setFormData({ ...formData, sex: 'M' })}
                />
                M
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="sex"
                  checked={formData.sex === 'F'}
                  onChange={() => setFormData({ ...formData, sex: 'F' })}
                />
                F
              </label>
            </div>
          </form>

          <button
            onClick={() => handleSignupStep('otp-verification')}
            className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600"
          >
            NEXT
          </button>

          <div className="text-center mt-4">
            <p className="text-sm text-gray-600">
              Have an account?{' '}
              <button onClick={() => setMode('login')} className="text-blue-500 font-medium">
                LOGIN
              </button>
            </p>
            <button onClick={() => setShowHelp(true)} className="text-blue-500 text-sm mt-2">
              Help
            </button>
          </div>
          <HelpModal open={showHelp} onClose={() => setShowHelp(false)} />
        </div>
      </div>
    );
  }

  if (mode === 'otp-verification') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
          <button onClick={() => setMode('info-form')} className="mb-4 p-2 text-gray-600 hover:text-gray-800">
            <ArrowLeft size={24} />
          </button>

          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-blue-600">RIT</h1>
          </div>

          {renderProgressSteps()}

          <h2 className="text-lg font-semibold text-blue-500 text-center mb-4">Contact & Verification</h2>

          <div className="space-y-4 mb-6">
            <input
              type="text"
              placeholder="Profession"
              value={formData.profession}
              onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />

            <select
              value={formData.maritalStatus}
              onChange={(e) => setFormData({ ...formData, maritalStatus: e.target.value })}
              className="w-full p-3 border rounded-lg text-gray-700 focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Marital status</option>
              <option value="single">Single</option>
              <option value="married">Married</option>
              <option value="divorced">Divorced</option>
              <option value="widowed">Widowed</option>
            </select>

            <input
              type="text"
              placeholder="Put your address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />

            {/* Phone with country code */}
            <div className="flex gap-2">
              <select
                value={formData.phoneCountry}
                onChange={(e) => setFormData({ ...formData, phoneCountry: e.target.value })}
                className="w-28 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="+229">+229</option>
                <option value="+225">+225</option>
                <option value="+234">+234</option>
                <option value="+233">+233</option>
                <option value="+1">+1</option>
                <option value="+44">+44</option>
              </select>
              <input
                type="tel"
                placeholder="Phone number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="flex-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* OTP row */}
            <div className="flex gap-2 items-center">
              <input
                type="text"
                placeholder="Put the OTP here"
                value={formData.otp}
                onChange={(e) => setFormData({ ...formData, otp: e.target.value })}
                className="flex-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <button type="button" className="bg-blue-500 text-white px-4 py-3 rounded-lg font-semibold hover:bg-blue-600">
                OTP
              </button>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">I have not received the OTP</span>
              <button className="text-blue-600 font-semibold">Resend</button>
            </div>

            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" className="accent-blue-600" />
              I agree with the using <button className="text-blue-600 font-semibold">policies</button>
            </label>
          </div>

          <button
            onClick={() => handleSignupStep('email-otp')}
            className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600"
          >
            NEXT
          </button>

          <div className="text-center mt-4">
            <p className="text-sm text-gray-600">
              Have an account ?{' '}
              <button onClick={() => setMode('login')} className="text-blue-500 font-medium">
                LOGIN
              </button>
            </p>
            <button onClick={() => setShowHelp(true)} className="text-blue-500 text-sm mt-2">
              Help
            </button>
          </div>

          <HelpModal open={showHelp} onClose={() => setShowHelp(false)} />
        </div>
      </div>
    );
  }

  if (mode === 'email-otp') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
          <button onClick={() => setMode('otp-verification')} className="mb-4 p-2 text-gray-600 hover:text-gray-800">
            <ArrowLeft size={24} />
          </button>

          {/* Header */}
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-blue-600">RIT</h1>
          </div>

          {renderProgressSteps()}

          {/* Title & helper text */}
          <div className="mt-2 mb-4">
            <h2 className="text-center text-blue-600 font-semibold text-lg">PUT A RETRIEVAL EMAIL</h2>
            <p className="mt-3 text-gray-600 text-sm leading-6">
              Make sure that you have access to this mail box. This mail will be used to retrieve your account in case
              you forgot your password.
            </p>
          </div>

          {/* Email + OTP */}
          <div className="space-y-4 mb-6">
            <input
              type="email"
              placeholder="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />

            <p className="text-gray-600 text-sm">We sent an OTP on your email.</p>

            <div className="flex gap-2 items-center">
              <input
                type="text"
                placeholder="Put the OTP here"
                value={formData.emailOtp}
                onChange={(e) => setFormData({ ...formData, emailOtp: e.target.value })}
                className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <button type="button" className="bg-blue-500 text-white px-4 py-3 rounded-lg font-bold hover:bg-blue-600">
                OTP
              </button>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">I have not received the OTP</span>
              <button type="button" className="text-blue-600 font-semibold">
                Resend
              </button>
            </div>
          </div>

          <button
            onClick={() => handleSignupStep('password-setup')}
            className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600"
          >
            NEXT
          </button>

          <div className="text-center mt-4">
            <p className="text-sm text-gray-600">
              Have an account?{' '}
              <button onClick={() => setMode('login')} className="text-blue-500 font-medium">
                LOGIN
              </button>
            </p>
            <button onClick={() => setShowHelp(true)} className="text-blue-500 text-sm mt-2">
              Help
            </button>
          </div>

          <HelpModal open={showHelp} onClose={() => setShowHelp(false)} />
        </div>
      </div>
    );
  }

  if (mode === 'password-setup') {
    const username = formData.username ?? '';
    const pwd = formData.newPassword ?? '';
    const pwd2 = formData.confirmPassword ?? '';

    const { score, label } = evaluatePassword(pwd);
    const isStrong = pwd.length >= 8 && score >= 4; // must be 8+ and strong

    const submitPassword = () => {
      setPwdErr('');
      const u = formData.username.trim();
      if (!u) return setPwdErr('Please enter a username.');
      const p1 = formData.newPassword;
      const p2 = formData.confirmPassword;
      if (p1.length < 8) return setPwdErr('Password must be at least 8 characters.');
      if (p1 !== p2) return setPwdErr("Passwords don't match.");
      const { score } = evaluatePassword(p1);
      if (score < 4) return setPwdErr('Please enter a strong password.');

      setFormData((prev) => ({ ...prev, username: u, newPassword: p1, confirmPassword: p2 }));
      navigate('/dashboard', { state: { role: selectedRole } });
      localStorage.setItem('role', selectedRole);
    };

    const meterColor = score >= 4 ? 'bg-green-500' : score === 3 ? 'bg-yellow-500' : 'bg-red-500';

    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
          <button onClick={() => setMode('email-otp')} className="mb-4 p-2 text-gray-600 hover:text-gray-800">
            <ArrowLeft size={24} />
          </button>

          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-blue-600">RIT</h1>
          </div>

          {renderProgressSteps()}

          <h2 className="text-center text-blue-600 font-semibold text-lg mt-4">USERNAME AND PASSWORD</h2>

          <p className="mt-4 text-gray-600 text-sm leading-6 text-center">
            A strong password is a mix of uppercase letters, lowercase letters, numbers, and special characters.
          </p>

          <div className="mt-6 space-y-4">
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setFormData((prev) => ({ ...prev, username: e.target.value }))}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />

            <div>
              <input
                type="password"
                placeholder="Type your password here"
                value={pwd}
                onChange={(e) => setFormData((prev) => ({ ...prev, newPassword: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <div className="mt-2">
                <div className="h-2 w-full bg-gray-200 rounded">
                  <div className={`h-2 rounded ${meterColor}`} style={{ width: `${(score / 5) * 100}%` }} />
                </div>
                <div className="mt-1 text-xs">
                  Strength: <span className={isStrong ? 'text-green-600' : 'text-red-600'}>{label}</span>
                  {!isStrong && ' — enter a strong password'}
                </div>
              </div>
            </div>

            <input
              type="password"
              placeholder="Retype the password"
              value={pwd2}
              onChange={(e) => setFormData((prev) => ({ ...prev, confirmPassword: e.target.value }))}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />

            {pwdErr && <p className="text-red-600 text-sm">{pwdErr}</p>}
          </div>

          <button
            onClick={submitPassword}
            disabled={!isStrong}
            className={`mt-6 w-full py-3 rounded-lg font-medium transition ${
              isStrong ? 'bg-blue-500 hover:bg-blue-600 text-white' : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            NEXT
          </button>
        </div>
      </div>
    );
  }

  if (mode === 'forgot-password') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
          <button onClick={() => setMode('login')} className="mb-4 p-2 text-gray-600 hover:text-gray-800">
            <ArrowLeft size={24} />
          </button>

          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-blue-600 mb-4">RIT</h1>
            <div className="mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Mail className="text-blue-500" size={24} />
              </div>
              <p className="text-sm text-gray-600">
                Insert your retrieval
                <br />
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
            onClick={() => {
              setResetTimer(60);
              setMode('reset-password');
            }}
            className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
          >
            NEXT
          </button>

          <div className="text-center mt-6">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <button onClick={() => setMode('signup')} className="text-blue-500 font-medium">
                Signup
              </button>
            </p>
            <button onClick={() => setShowHelp(true)} className="text-blue-500 text-sm mt-2">
              Help
            </button>
          </div>
          <HelpModal open={showHelp} onClose={() => setShowHelp(false)} />
        </div>
      </div>
    );
  }

  if (mode === 'reset-password') {
    const canResend = resetTimer === 0;

    const handleResend = () => {
      if (!canResend) return;
      // TODO: call your API to resend the email here
      setResetTimer(60); // restart countdown
    };

    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
          <button onClick={() => setMode('forgot-password')} className="mb-4 p-2 text-gray-600 hover:text-gray-800">
            <ArrowLeft size={24} />
          </button>

          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-blue-600 leading-none">RIT</h1>
            <div className="mt-2 h-1 w-24 bg-blue-600 mx-auto rounded-full" />
          </div>

          {/* 3 dots */}
          <div className="flex justify-center items-center gap-4 mb-6">
            <div className="w-8 h-8 rounded-full bg-blue-400" />
            <div className="w-8 h-8 rounded-full bg-blue-600" />
            <div className="w-8 h-8 rounded-full bg-blue-300" />
          </div>

          {/* Title */}
          <h2 className="text-center text-blue-600 text-2xl font-semibold mb-4">Check your mail box</h2>

          {/* Message */}
          <div className="text-center text-gray-700 space-y-1 mb-6">
            <p>We sent a password retrieval email to</p>
            <p className="font-bold text-blue-700 break-all">{formData.email || 'youraddress@email.com'}</p>
            <p>this email is valid for 24hours.</p>
          </div>

          {/* Timer + Resend row */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-blue-600">{resetTimer}</span>
              <span className="text-blue-600">second</span>
            </div>

            <button
              onClick={handleResend}
              disabled={!canResend}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                canResend ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-blue-300 text-white cursor-not-allowed'
              }`}
            >
              Resend
            </button>
          </div>

          {/* Footer */}
          <div className="text-center text-sm text-gray-600 space-y-4">
            <p>I have not received the email</p>
            <p>
              Don&apos;t have an account ?{' '}
              <button onClick={() => setMode('signup')} className="text-blue-600 font-semibold">
                Signup
              </button>
            </p>
            <button onClick={() => setShowHelp(true)} className="text-blue-500 text-sm mt-2">
              Help
            </button>
          </div>

          <HelpModal open={showHelp} onClose={() => setShowHelp(false)} />
        </div>
      </div>
    );
  }

  return null;
};

export default SignupLogin;
