RIT – Multi-Role Rental App (Demo)

A web app that onboards users with document OCR, phone/email OTP flow, and a role-based dashboard for Property Owners, Tenants, and Community Managers.

⚠️ This is a front-end demo. Auth, OTP, and OCR are mocked locally (no backend). Use the demo credentials below to explore.

✨ Features

Role-based onboarding (select role → upload ID → OCR → fill info → phone OTP → email OTP → set password)

OCR extraction from uploaded ID/passport using Tesseract.js

Strong password meter with live feedback

Role-synced dashboard (Owner / Tenant / Manager) with bottom navigation

Persistent session using localStorage

“Help” modal available across screens

🧱 Tech Stack

React 18 + TypeScript

Vite (dev server & build)

React Router (routing)

Tesseract.js (client OCR)

lucide-react (icons)

Tailwind-style utility classes (works as plain CSS classes; Tailwind optional)

🚀 Quick Start

1. Requirements

Node.js ≥ 18 (16.14+ works)

npm ≥ 8

2. Install dependencies
   npm i

# If you haven’t installed yet, run:

npm i react react-dom react-router-dom lucide-react tesseract.js
npm i -D vite typescript @types/react @types/react-dom

3. Run the app
   npm run dev

Open the URL Vite prints (usually http://localhost:5173
).

4. Build & preview
   npm run build
   npm run preview

🔑 Demo Credentials

Choose any role on the Role Select screen, then use:

Email:

owner@demo.com → Property Owner

tenant@demo.com → Tenant

manager@demo.com → Community Manager

Password: password123

The “save my login credentials” checkbox is always on in this demo.
Wrong password shows a centered red error.

🗂️ Project Structure
src/
App.tsx
main.tsx
components/
SignupLogin.tsx # All onboarding screens + OCR + OTP + password
Dashboard.tsx # Role router + bottom nav
SplashScreen.tsx # Initial splash (optional)
ProtectedRoute.tsx # Gated routes
Settings.tsx
dashboards/
PropertyOwnerDashboard.tsx
TenantDashboard.tsx
CommunityManagerDashboard.tsx
contexts/
AuthContext.tsx # user state, login(), setRole(), localStorage sync
DataContext.tsx # demo notifications, etc.
assets/
(images or icons if any)
index.html

🔐 Auth & Role Sync (How it works)

AuthContext holds user and isAuthenticated.

On successful login, we persist user in localStorage.

The chosen role is also stored in localStorage and merged into user.

Dashboard reads the effective role from:

navigation state (if present),

localStorage.role,

user.role,
and calls setRole() (from AuthContext) to keep everything in sync.

🧪 OCR Notes

OCR is performed client-side via tesseract.js when you click “Looks good → NEXT” after uploading an ID/passport.

Simple regex heuristics fill firstName, lastName, dob, cityOfBirth, and sex.
(Real documents vary—adjust the parsing rules to your format.)

📱 OTP & Password

Phone OTP and Email OTP fields mimic a real flow (no backend).

Password strength meter encourages:

length ≥ 8

mix of upper/lowercase, numbers, and symbols

🎨 Styling (Tailwind Optional)

The UI uses utility-like classes. For full Tailwind styling (optional):

npm i -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

tailwind.config.js

/** @type {import('tailwindcss').Config} \*/
export default {
content: ["./index.html", "./src/**/\*.{ts,tsx,js,jsx}"],
theme: { extend: {} },
plugins: [],
};

src/index.css

@tailwind base;
@tailwind components;
@tailwind utilities;

Import once in main.tsx:

import './index.css';

🧰 Scripts

Add these to package.json if not present:

{
"scripts": {
"dev": "vite",
"build": "vite build",
"preview": "vite preview",
"typecheck": "tsc --noEmit"
}
}

🐛 Troubleshooting

Blank screen / router not working
Ensure your app is served from / (default Vite). If deploying under a subpath, set base in vite.config.ts.

OCR fails or slow
Large images take longer; try smaller JPG/PNG. Network throttling may affect the Tesseract worker load.

Role not switching
Clear localStorage or ensure AuthContext.setRole() is called (Dashboard does this automatically on mount based on navigation/local storage).

🧭 Roadmap

Wire real backend for OTP, document validation, and auth

Replace demo OCR heuristics with field-level parsers (per country/ID type)

Add unit tests for onboarding flow

Internationalization (i18n) for labels and error messages
