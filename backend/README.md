# Backend - Healthcare Appointment System

**Node.js + Express + MongoDB** backend for the healthcare appointment system.

## 🚀 Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Create `.env` file**
   ```
   MONGO_URI=mongodb+srv://username:password@cluster0.mongodb.net/healthcare-appointments
   JWT_SECRET=your_super_secret_key_change_this_in_production
   PORT=5000
   ```

3. **Seed demo data (optional but recommended)**
   ```bash
   npm run seed
   ```
   Creates 3 doctors, 4 patients, 1 admin, and sample appointments.

4. **Start development server**
   ```bash
   npm run dev
   ```

Server runs on `http://localhost:5000`

## 📡 API Endpoints

### Auth (`/api/auth`)
- `POST /register` - Register user
- `POST /login` - Login, returns JWT
- `GET /me` - Current user profile
- `PUT /me` - Update profile
- `GET /doctors` - List all doctors

### Appointments (`/api/appointments`)
- `POST /` - Book appointment (patient)
- `GET /` - List appointments (role-filtered)
- `GET /available-slots/:doctorId?date=YYYY-MM-DD` - Available slots
- `GET /:id` - Appointment details
- `PUT /:id/status` - Update status (doctor/admin)
- `DELETE /:id` - Cancel appointment

### Admin (`/api/admin`)
- `GET /users` - List users (admin only)
- `GET /appointments/summary` - Appointment stats
- `GET /stats` - System statistics

## 📁 Project Structure

```
src/
├── config/
│   └── db.js                        # MongoDB connection
├── models/
│   ├── User.js                      # Patient/Doctor/Admin
│   └── Appointment.js               # Appointment booking
├── routes/
│   ├── authRoutes.js                # Auth endpoints
│   ├── appointmentRoutes.js         # Booking endpoints
│   └── adminRoutes.js               # Admin endpoints
├── middleware/
│   ├── authMiddleware.js            # JWT verification
│   └── errorHandler.js              # Error handling
├── validation/
│   ├── authValidator.js             # Register/login validation
│   └── appointmentValidator.js      # Booking validation
├── helpers/
│   └── appointmentHelper.js         # Slot logic
└── seed/
    └── seedDemoData.js              # Demo data
```

## ✨ Key Features

### Authentication
- Register with role selection
- JWT tokens (7-day expiry)
- Protected routes with middleware
- Role-based access control
- Secure password hashing

### Smart Scheduling
- Dynamic 30-minute slot generation
- Doctor availability constraints (days + hours)
- Double-booking prevention
- Real-time validation

### Doctor Availability
```javascript
availableDays: [1, 2, 3, 4, 5]           // Mon-Fri (0=Sun, 6=Sat)
availableTimeSlots: ["09:00-12:00", "14:00-17:00"]
```

### Comprehensive Validation
- Input validation on all endpoints
- Centralized error handler
- Meaningful error messages
- Server-side validation required

### Admin Dashboard
- User management with filters
- Appointment statistics
- Doctor performance metrics
- System analytics

## 🗄️ Database Schema

**User**
```javascript
{
  name, email, password (hashed),
  role: 'patient' | 'doctor' | 'admin',
  phone, gender, dateOfBirth,
  // Doctor fields:
  specialization, clinicName, clinicAddress,
  consultationFee, availableDays, availableTimeSlots
}
```

**Appointment**
```javascript
{
  patient (ref), doctor (ref),
  date, slot (e.g., "10:30-11:00"),
  reason, status ('pending' | 'confirmed' | 'cancelled'),
  cancelReason
}
```

## 🔧 Middleware

**authMiddleware**
- Verifies JWT token
- Extracts user (id, role, name, email)
- Optional role enforcement
- Detailed error messages

**errorHandler**
- Standardized error responses
- Handles validation errors
- JWT errors
- Database errors
- Format: `{ message, details? }`

## 🌍 Environment Variables

```
MONGO_URI          # MongoDB Atlas connection
JWT_SECRET         # JWT signing secret
PORT               # Server port (default: 5000)
```

## 📦 Available Scripts

```bash
npm run dev        # Development (nodemon auto-reload)
npm start          # Production
npm run seed       # Populate demo data
```

## 🔒 Security

✅ Passwords hashed (bcryptjs)
✅ JWT stateless auth
✅ Role-based access control
✅ Input validation
✅ Error messages safe (no info leaks)
✅ CORS enabled

## 📝 Demo Credentials

After seeding:

| User | Email | Password |
|------|-------|----------|
| Admin | admin@clinic.com | admin123 |
| Doctor | sarah.johnson@clinic.com | doctor123 |
| Patient | john.smith@example.com | patient123 |

## 🌐 Deployment

### Render
1. Push to GitHub
2. Create Web Service
3. Connect repo
4. Set env vars (MONGO_URI, JWT_SECRET)
5. Deploy

Auto-deploys on git push.

## 🐛 Troubleshooting

| Issue | Fix |
|-------|-----|
| Can't connect to MongoDB | Check MONGO_URI, IP whitelist, permissions |
| Port 5000 in use | Set different PORT in .env |
| JWT errors | Verify JWT_SECRET matches frontend |
| CORS errors | Check frontend origin in middleware |
| No data in seed | Check MongoDB connection before running seed |

## 💡 Development Tips

- Use `npm run dev` for hot-reload
- MongoDB Compass for database visualization
- Postman/Thunder Client for API testing
- Check MongoDB Atlas UI for real-time data
- Logs show request/response details (morgan)

---

**Built with production-ready practices!**
npm run dev
```

API will run on `http://localhost:5000`.

This backend is ready to be deployed to **Render**. Use:

- Start command: `npm start`
- Environment variable: `MONGO_URI`, `JWT_SECRET`