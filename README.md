# PK Nexus Technology Pvt Ltd – Website

Premium IT solutions website for PK Nexus Technology Pvt Ltd.

## Project Structure

```
PK Nexus Website/
├── client/          # React + Vite + Tailwind CSS frontend
├── server/          # Node.js + Express email backend
├── package.json     # Root scripts
└── README.md
```

## Quick Start

### 1. Install dependencies

```bash
npm run install:all
```

Or separately:
```bash
cd client && npm install
cd ../server && npm install
```

### 2. Configure email (REQUIRED for form submission)

```bash
cd server
copy .env.example .env
```

Open `server/.env` and fill in your SMTP credentials:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=your-gmail@gmail.com
SMTP_PASS=your-app-password          # Gmail App Password (not your login password)
COMPANY_EMAIL=Pknexusgroup@gmail.com
```

**Gmail App Password setup:**
1. Enable 2-Step Verification at https://myaccount.google.com/security
2. Go to Security → App Passwords
3. Select "Mail" and generate a 16-character password
4. Paste it into `SMTP_PASS`

### 3. Start development servers

Open two terminals:

**Terminal 1 – Frontend:**
```bash
cd client
npm run dev
```
Opens at http://localhost:3000

**Terminal 2 – Backend:**
```bash
cd server
npm run dev
```
Starts at http://localhost:5000

### 4. Build for production

```bash
cd client
npm run build
```
Output in `client/dist/`

## Features

- ✅ Full responsive design (mobile, tablet, desktop)
- ✅ Sticky navigation with smooth scrolling
- ✅ Hero section with animations
- ✅ 9 service categories with expandable details
- ✅ 3 pricing plans (Standard ₹6,000 / Premium ₹10,000 / Professional ₹13,000)
- ✅ Mobile app development section
- ✅ Business email solutions section
- ✅ Why Choose Us section
- ✅ 5-step development process
- ✅ Portfolio with category filter
- ✅ FAQ accordion
- ✅ Working inquiry form → email to Pknexusgroup@gmail.com
- ✅ WhatsApp, phone, and email contact buttons
- ✅ SEO meta tags + Open Graph
- ✅ robots.txt + sitemap.xml
- ✅ Custom 404 page
- ✅ Honeypot spam protection
- ✅ Rate limiting on inquiry endpoint
- ✅ Form validation (frontend + backend)

## Contact

- Phone / WhatsApp: 8340133207
- Email: Pknexusgroup@gmail.com
