import React, { useMemo, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const NewPasswordFromLink: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Optional: read token from the URL if you need to verify it with your backend
  const token = useMemo(() => new URLSearchParams(location.search).get('token') ?? '', [location.search]);

  const [pwd, setPwd] = useState('');
  const [pwd2, setPwd2] = useState('');
  const [err, setErr] = useState('');

  // simple strength rule: ≥8 chars, upper, lower, digit, symbol
  const isStrong = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(pwd);

  const submit = async () => {
    setErr('');
    if (!pwd || !pwd2) return setErr('Please fill both fields.');
    if (pwd !== pwd2)  return setErr("Passwords don't match.");
    if (!isStrong)     return setErr('Use 8+ chars with upper, lower, number & symbol.');

    // TODO: call your API to confirm reset using { token, newPassword: pwd }
    // await api.resetPassword({ token, newPassword: pwd });

    // Go back to login
    navigate('/auth');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-sm">
        {/* RIT header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-blue-600 leading-none">RIT</h1>
          <div className="mt-2 h-1 w-28 bg-blue-600 mx-auto rounded-full" />
        </div>

        {/* 2 dots */}
        <div className="flex justify-center gap-4 mb-6">
          <div className="w-9 h-9 bg-blue-500/60 rounded-full" />
          <div className="w-9 h-9 bg-blue-400 rounded-full" />
        </div>

        {/* Title & helper */}
        <h2 className="text-center text-blue-600 text-2xl font-semibold mb-2">
          Put a new password
        </h2>
        <p className="text-center text-gray-600 text-sm leading-5 mb-8">
          A strong password is a mix<br />
          of uppercase letters,<br />
          lowercase letters, numbers,<br />
          and special characters.
        </p>

        {/* Inputs */}
        <div className="space-y-4 mb-2">
          <input
            type="password"
            placeholder="Type your password here"
            value={pwd}
            onChange={(e) => setPwd(e.target.value)}
            className="w-full border-b border-gray-400 focus:outline-none focus:border-blue-500 p-2"
          />
          <input
            type="password"
            placeholder="Retype the password"
            value={pwd2}
            onChange={(e) => setPwd2(e.target.value)}
            className="w-full border-b border-gray-400 focus:outline-none focus:border-blue-500 p-2"
          />
        </div>

        {err && <p className="text-center text-red-600 text-sm mb-2">{err}</p>}

        {/* NEXT */}
        <button
          onClick={submit}
          className="w-full bg-blue-600 text-white py-3 rounded-md font-semibold hover:bg-blue-700 transition"
        >
          NEXT
        </button>

        {/* Footer */}
        <div className="text-center mt-6 text-sm text-gray-600 space-y-3">
          <p>
            Don&apos;t have an account ?{' '}
            <a href="/auth" className="text-blue-600 font-semibold">Signup</a>
          </p>
          <button className="text-blue-600 font-semibold">Help</button>
        </div>
      </div>
    </div>
  );
};

export default NewPasswordFromLink;
