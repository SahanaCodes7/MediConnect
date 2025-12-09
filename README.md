# 💊 MediConnect - Healthcare Appointment System

A **professional full-stack MERN** healthcare appointment booking platform with doctor discovery, appointment management, and role-based access control.

## 🚀 Quick Start

### **On Windows - Easiest:**
1. Double-click `START_BACKEND.bat` (keeps window open)
2. Double-click `START_FRONTEND.bat` in another window
3. Open browser: `http://localhost:5175`

### **Or Manual:**
```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd frontend && npm run dev
```

## 🔐 Demo Credentials

Use these to login (all doctors use password `doctor123`):

| Role | Email | Password |
|------|-------|----------|
| Patient | `john.smith@example.com` | `patient123` |
| Doctor | `sarah.johnson@mediconnect.com` | `doctor123` |
| Admin | `admin@mediconnect.com` | `admin123` |

**Note**: All doctor emails now use `@mediconnect.com` domain. Total of **48 doctors** available (6 per specialization).

## ✨ Key Features

### 🎨 Professional UI/UX
- **Purple & White Theme**: Modern healthcare branding (#6C63FF primary)
- **Responsive Design**: Mobile (480px), Tablet (768px), Desktop (1024px+)
- **AI-Generated Doctor Avatars**: Professional profile images from ui-avatars.com
- **Professional Medical Icons**: Color-coded specialty icons from icons8.com
- **Status Badges**: Visual appointment status indicators (Pending, Confirmed, Cancelled)
- **Card-Based Layouts**: Modern, spacious design with smooth animations

### 👨‍⚕️ Doctor Discovery & Management
- **8 Medical Specializations** with 6 doctors each (48 total):
  - General Practitioner, Cardiologist, Pediatrician, Dermatologist
  - Neurologist, Orthopedic Surgeon, Dentist, Ophthalmologist
- **Specialty Sidebar Navigation**: Professional medical icons for easy filtering
- **Doctor Cards**: Display name, specialty, clinic, location, experience, ratings, about bio
- **Doctor Registration**: Dropdown specialization selector (no text input needed)
- **Professional Profiles**: Each doctor has unique clinic, location, contact, ratings

### 🔐 Authentication & Profiles
- User registration with role selection
- JWT-based authentication (7-day tokens)
- Profile management (personal info for patients, clinic info for doctors)
- Password hashing with bcryptjs

### 📅 Smart Appointment Booking
- Dynamic time slot generation based on doctor availability
- Availability rules: working days + hourly slots
- Double-booking prevention
- Automatic 30-minute slot generation
- Status tracking (pending → confirmed/cancelled)

### 👨‍⚕️ Doctor Dashboard
- Set availability (working days + hours)
- View today's schedule
- Confirm or cancel appointments
- Track consultation fees and clinic details

### 👤 Patient Features
- Browse doctors by specialization
- View available slots for selected date
- Book appointments with reason
- Cancel appointments
- Track appointment status

### 🔐 Admin Panel
- View all users with filtering
- System statistics (users, doctors, appointments)
- Appointment analytics by doctor
- User management

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Axios, React Router |
| Backend | Node.js, Express, MongoDB |
| Database | MongoDB Atlas |
| Auth | JWT |
| Deployment | Render (backend), Vercel (frontend) |

## 📁 Project Structure

```
healthcare-appointment-system/
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env
│   └── src/
│       ├── config/db.js
│       ├── models/
│       │   ├── User.js (with doctor fields)
│       │   └── Appointment.js
│       ├── routes/
│       │   ├── authRoutes.js
│       │   ├── appointmentRoutes.js
│       │   └── adminRoutes.js
│       ├── middleware/
│       │   ├── authMiddleware.js
│       │   └── errorHandler.js
│       ├── validation/
│       │   ├── authValidator.js
│       │   └── appointmentValidator.js
│       ├── helpers/
│       │   └── appointmentHelper.js (availability logic)
│       └── seed/
│           └── seedDemoData.js
│
└── frontend/
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── api.js
        ├── styles.css
        ├── context/AuthContext.jsx
        ├── components/
        │   ├── Navbar.jsx
        │   └── ProtectedRoute.jsx
        └── pages/
            ├── Login.jsx
            ├── Register.jsx
            ├── Dashboard.jsx
            ├── Appointments.jsx
            └── Admin.jsx
```

## 🚀 Quick Start

### Prerequisites
- Node.js 14+
- MongoDB Atlas account
- npm or yarn

### Backend Setup

```bash
cd backend
npm install
```

Create `.env`:
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/healthcare-appointments
JWT_SECRET=your_secret_key_change_in_production
PORT=5000
```

Seed demo data:
```bash
npm run seed
```

Start server:
```bash
npm run dev
```

**Server**: http://localhost:5000

### Frontend Setup

```bash
cd frontend
npm install
```

Create `.env.local` (optional):
```
VITE_API_BASE_URL=http://localhost:5000
```

Start app:
```bash
npm run dev
```

**App**: http://localhost:5173

## 👥 Demo Credentials

After running seed script:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@clinic.com | admin123 |
| Doctor | sarah.johnson@clinic.com | doctor123 |
| Patient | john.smith@example.com | patient123 |

## 🔄 Latest Updates (v2.0)

### 📧 Email Domain Change
- Migrated all doctor emails from `@clinic.com` to `@mediconnect.com`
- Admin email: `admin@mediconnect.com`
- All seed data updated for consistency

### 👨‍⚕️ Doctor Discovery Enhancements
- Expanded doctor database: **48 doctors total** (6 per specialization)
- Each doctor has unique profile with clinic name, location, phone, experience, ratings
- Professional AI-generated avatars (ui-avatars.com) for all doctors
- Color-coded medical specialty icons (icons8.com) for easy visual identification

### 🎨 UI/UX Improvements
- Replaced emoji icons with professional medical icons from icons8.com
- Doctor registration now uses **specialization dropdown** instead of text input
- Fixed "Dr. Dr." duplication in appointment dropdown display
- Professional circular avatars with gradient backgrounds for doctors
- Status badges with emojis and colors (⏳ Pending, ✅ Confirmed, ❌ Cancelled)

### 🏥 Specializations Available
1. **General Practitioner** (👨‍⚕️) - Primary care physicians
2. **Cardiologist** (❤️) - Heart specialists
3. **Pediatrician** (👶) - Children's health doctors
4. **Dermatologist** (🧴) - Skin specialists
5. **Neurologist** (🧠) - Nervous system specialists
6. **Orthopedic Surgeon** (🦴) - Bone & joint specialists
7. **Dentist** (🦷) - Dental care providers
8. **Ophthalmologist** (👁️) - Eye care specialists

## 📡 API Endpoints

### Auth
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Current user profile
- `PUT /api/auth/me` - Update profile
- `GET /api/auth/doctors` - List all doctors

### Appointments
- `POST /api/appointments` - Book appointment
- `GET /api/appointments` - List appointments
- `GET /api/appointments/available-slots/:doctorId?date=YYYY-MM-DD` - Get available slots
- `PUT /api/appointments/:id/status` - Update status
- `DELETE /api/appointments/:id` - Cancel appointment

### Admin
- `GET /api/admin/users` - List users
- `GET /api/admin/appointments/summary` - Stats
- `GET /api/admin/stats` - System stats

## 🎓 Key Implementation Details

### Appointment Availability
- **availableDays**: Array of weekday numbers (0=Sun, 1=Mon, ... 6=Sat)
- **availableTimeSlots**: Array of time ranges (e.g., "09:00-12:00")
- System auto-generates 30-minute slots from these ranges
- Validation prevents booking outside these constraints

### Validation
- Input validation using helper functions
- Centralized error handler middleware
- Detailed error messages for users
- Server-side validation on all endpoints

### Authentication
- JWT tokens in Authorization header
- Tokens expire after 7 days
- Middleware enforces auth and role checks
- Secure password hashing with bcryptjs

## 🌐 Deployment

### Backend (Render)
1. Push to GitHub
2. Create Web Service on Render
3. Connect repo, set env vars, deploy

### Frontend (Vercel)
1. Push to GitHub
2. Create project on Vercel
3. Set `VITE_API_BASE_URL`, deploy

## 🔒 Security

✅ Password hashing (bcryptjs)
✅ JWT authentication
✅ Role-based access control
✅ Input validation (frontend + backend)
✅ Error messages without sensitive info
✅ Environment variables for secrets

## 🧪 Testing Flows

### Patient Flow
1. Register as patient
2. Login
3. Go to Appointments → Book New
4. Select doctor → Date → Available slot
5. View in dashboard

### Doctor Flow
1. Register as doctor with specialization
2. Set availability (e.g., Mon-Fri, 09:00-17:00)
3. Patients book → Appointments show up
4. Confirm or cancel appointments

### Admin Flow
1. Login with admin account
2. View users, statistics
3. See appointment analytics
4. Monitor system health

## 📊 Data Models

**User**
```javascript
{
  name, email, password (hashed),
  role: 'patient' | 'doctor' | 'admin',
  phone, gender, dateOfBirth,
  // Doctor only:
  specialization, clinicName, clinicAddress,
  consultationFee, availableDays, availableTimeSlots
}
```

**Appointment**
```javascript
{
  patient (ref), doctor (ref),
  date, slot, reason,
  status: 'pending' | 'confirmed' | 'cancelled',
  cancelReason
}
```

## 🎯 Interview Talking Points

- **Full-stack**: React frontend, Express backend, MongoDB database
- **Features**: Multi-role system, smart scheduling, real-time validation
- **Best practices**: Input validation, error handling, JWT auth, role-based access
- **Scalability**: Pagination, filtering, aggregation pipelines
- **Deployment**: Production-ready on Render and Vercel

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Connection refused on 5000 | Check backend is running, port available |
| CORS errors | Check `VITE_API_BASE_URL` matches backend URL |
| MongoDB connection | Verify URI, check IP whitelist, user permissions |
| Slots not showing | Check doctor availability (days + hours), date validity |

## 💡 Future Enhancements

- Email/SMS notifications
- Video consultations
- Payment integration
- Medical history
- Ratings & reviews
- Real-time updates (Socket.io)
- Google Calendar sync
- Document upload

## 📝 License

MIT - Use freely for learning and projects.

---

**Perfect for portfolio and interviews! Built with modern MERN best practices.**

Make sure backend is running before using the frontend.

---

## Deploy

### Backend on Render

1. Push this project to GitHub.
2. In Render, create a **New Web Service** and select the `backend` folder.
3. Set:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Add environment variables:
   - `MONGO_URI` = your MongoDB connection string
   - `JWT_SECRET` = any strong random string
5. Deploy – note the Render URL (e.g. `https://healthcare-api.onrender.com`).

### Frontend on Vercel

1. Create a new Vercel project and select the `frontend` folder.
2. In **Environment Variables**, set:
   - `VITE_API_BASE_URL` = your Render backend URL (e.g. `https://healthcare-api.onrender.com`)
3. Deploy.

You now have a **live full-stack MERN project** you can show in your resume and during interviews.