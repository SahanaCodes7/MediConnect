# Frontend - Healthcare Appointment System

**React + Vite + React Router** frontend for the healthcare appointment system.

## 🚀 Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Create `.env.local` (optional)**
   ```
   VITE_API_BASE_URL=http://localhost:5000
   ```
   Defaults to `http://localhost:5000` if not set.

3. **Start development server**
   ```bash
   npm run dev
   ```

App runs on `http://localhost:5173`

## 📁 Project Structure

```
src/
├── App.jsx                  # Main app with routing
├── main.jsx                 # React entry point
├── api.js                   # Axios instance with auth
├── styles.css               # Global styles
├── context/
│   └── AuthContext.jsx      # Global auth state
├── components/
│   ├── Navbar.jsx           # Navigation bar
│   └── ProtectedRoute.jsx   # Route protection
└── pages/
    ├── Login.jsx            # Login form
    ├── Register.jsx         # Registration form
    ├── Dashboard.jsx        # Role-based dashboard
    ├── Appointments.jsx     # Booking & management
    └── Admin.jsx            # Admin panel
```

## 🎯 Pages & Features

### Login (`/login`)
- Email and password authentication
- JWT token storage
- Redirect to dashboard on success
- Demo credentials display

### Register (`/register`)
- Name, email, password input
- Role selection (patient/doctor)
- Optional specialization for doctors
- Form validation with error display

### Dashboard (`/`)
**Patient View**
- Welcome greeting
- Next appointment preview
- Quick "Book New Appointment" button
- Upcoming appointments highlight

**Doctor View**
- Today's schedule summary
- Patient list for today
- Total appointments count
- Link to manage all appointments

**Admin View**
- System statistics (users, doctors, patients)
- Appointment count
- Quick link to admin panel

### Appointments (`/appointments`)
**Patient Features**
- Browse doctors dropdown
- Select date (future dates only)
- See available time slots
- Add appointment reason
- View appointment history
- Cancel appointments
- Status badge display

**Doctor Features**
- View today's appointments
- Filter by status
- Confirm pending appointments
- Cancel with reason
- Patient information display

### Admin Panel (`/admin`)
- User statistics cards
- User management table with filters
- Role-based filtering
- Search by name/email
- Appointment summary statistics
- Appointments by doctor breakdown

## 🔐 Authentication

**AuthContext** (`context/AuthContext.jsx`)
```javascript
{
  user,           // Current user object
  token,          // JWT token
  isAuthenticated,
  loading,        // Initial load state
  login(token, user),
  logout(),
  updateUser(user)
}
```

**Protected Routes**
```javascript
<ProtectedRoute allowedRoles={['admin']}>
  <Admin />
</ProtectedRoute>
```

## 🎨 Styling

Modern, responsive CSS:
- Color-coded badges (status, role)
- Smooth transitions and hover effects
- Mobile-friendly layout
- Accessible form inputs
- Clear visual hierarchy

**Status colors:**
- 🟡 Pending: Yellow
- 🟢 Confirmed: Green
- 🔴 Cancelled: Red

## 🔌 API Integration

**Axios instance** (`api.js`):
- Auto-adds JWT token to requests
- Standardized base URL
- Error handling

**Example:**
```javascript
const res = await api.post('/api/appointments', {
  doctorId, date, slot, reason
});
```

## 📦 Available Scripts

```bash
npm run dev         # Development server (hot reload)
npm run build       # Production build
npm run preview     # Preview production build
```

## 🌐 Environment Variables

```
VITE_API_BASE_URL  # Backend API URL (default: http://localhost:5000)
```

Set in `.env.local` or production platform (Vercel).

## 🎯 User Flows

### Patient Books Appointment
1. Login/Register
2. Dashboard → "Book New Appointment"
3. Select Doctor
4. Select Date
5. Select available Time Slot
6. Add Reason
7. Submit
8. See confirmation

### Doctor Manages Appointments
1. Login as doctor
2. Dashboard shows today's schedule
3. Go to Appointments
4. View patient appointments
5. Click "Confirm" or "Cancel"
6. Status updates in real-time

### Admin Views Stats
1. Login as admin
2. Dashboard shows system stats
3. Click "Go to Admin Panel"
4. See all users, filter by role
5. View appointment analytics
6. Monitor system health

## 🚀 Deployment (Vercel)

1. Push to GitHub
2. Connect repo to Vercel
3. Set environment variable:
   ```
   VITE_API_BASE_URL=https://your-backend.onrender.com
   ```
4. Deploy (auto-deploys on git push)

## 🔒 Security

✅ JWT stored in localStorage
✅ Auto-included in request headers
✅ Protected route components
✅ Role-based access control
✅ Input validation on forms
✅ Error handling without sensitive data

## 🧪 Testing

**Test as Patient:**
- Login: john.smith@example.com / patient123
- Book appointment with different doctors
- Try cancelling
- Check dashboard

**Test as Doctor:**
- Login: sarah.johnson@clinic.com / doctor123
- Confirm/cancel patient appointments
- Check today's schedule

**Test as Admin:**
- Login: admin@clinic.com / admin123
- View all users
- Filter by role
- See appointment stats

## 🐛 Troubleshooting

| Issue | Fix |
|-------|-----|
| "Cannot connect to backend" | Check VITE_API_BASE_URL, backend running |
| Token errors | Clear localStorage, login again |
| Slots not showing | Check doctor availability, date validity |
| CORS errors | Verify backend has CORS enabled |
| Forms not submitting | Check API response, network tab |

## 💡 Development Tips

- Use React DevTools browser extension
- Open Network tab to see API calls
- Check localStorage for token/user
- Use browser console for debugging
- Hot reload works with Vite (changes instant)

---

**Built with modern React best practices!**
