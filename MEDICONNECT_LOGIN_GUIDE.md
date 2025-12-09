# MediConnect - Complete Setup & Login Guide

## ✅ Database is Seeded

Your database has been seeded with the following demo credentials:

### **Demo Credentials (Use These to Login)**

| Role | Email | Password |
|------|-------|----------|
| **Admin** | `admin@clinic.com` | `admin123` |
| **Doctor** | `sarah.johnson@clinic.com` | `doctor123` |
| **Patient** | `john.smith@example.com` | `patient123` |

---

## 🚀 How to Start the Application

### **Step 1: Start Backend Server**
```bash
cd backend
npm run dev
```
- Backend will run on: `http://localhost:5000`
- You should see: `MongoDB connected` and `Server running on port 5000`

### **Step 2: Start Frontend (in another terminal)**
```bash
cd frontend
npm run dev
```
- Frontend will run on: `http://localhost:5175` (or 5173, 5174 if ports are in use)

---

## 🔐 Login Instructions

1. **Open browser** → `http://localhost:5175`
2. **Login page** should show "MediConnect"
3. **Enter credentials** (choose one):
   - Email: `sarah.johnson@clinic.com`
   - Password: `doctor123`
   
4. **Click "Sign In"** button

---

## ✅ Password Verification

✓ Passwords are correctly hashed in MongoDB  
✓ Password comparison is working (tested)  
✓ All 8 doctors and 5 patients are in database  
✓ 10 sample appointments are created  

---

## 🎯 Features Available After Login

### **For Patients:**
- ✓ View All Doctors page (specialty filtering)
- ✓ Book appointments with doctors
- ✓ View my appointments
- ✓ Cancel appointments
- ✓ Filter by status (pending, confirmed, cancelled)

### **For Doctors:**
- ✓ View dashboard
- ✓ See patient appointments
- ✓ Confirm/decline pending appointments
- ✓ View appointment details

### **For Admin:**
- ✓ View system statistics
- ✓ Manage users
- ✓ Access admin panel

---

## 💊 Project Name: MediConnect

All branding has been updated:
- ✓ Navbar shows "💊 MediConnect"
- ✓ Login page shows "MediConnect"
- ✓ Seed message confirms "MediConnect is ready to use!"
- ✓ Purple & white professional theme (#6C63FF)

---

## 🆘 Troubleshooting

### If you see "Invalid email or password":
1. ✓ Make sure **Backend server is running** (`npm run dev` in /backend)
2. ✓ Check MongoDB is connected
3. ✓ Use exact credentials from table above
4. ✓ Check email is lowercase

### If Port 5000 is already in use:
```bash
# Kill the process using port 5000
lsof -ti:5000 | xargs kill -9  # Mac/Linux
netstat -ano | findstr :5000   # Windows
```

### If you see connection error:
- Ensure .env file has correct MongoDB URI
- Check internet connection to MongoDB Atlas
- Verify MongoDB cluster is active

---

## 📊 Database Structure

**Users Created:**
- 1 Admin
- 8 Doctors (with professional profiles, ratings, experience years)
- 5 Patients

**Appointments:**
- 10 sample appointments with various statuses (pending, confirmed, cancelled)

**Specialties Available:**
- General Practitioner, Cardiologist, Pediatrician, Dermatologist
- Neurologist, Orthopedic Surgeon, Dentist, Ophthalmologist

