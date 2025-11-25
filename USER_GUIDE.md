# Clinic Queue Management System - User Guide

## Quick Start

The application is now running at: **http://localhost:3000**

## System Overview

This is a comprehensive clinic queue management system that handles patient registration, queue tracking, doctor consultations, and administrative management.

## User Roles & Access

### 1. Patient (No Login Required)
**Access**: Public pages
- Join queue via QR code or web form
- View real-time queue status
- Cancel tokens

### 2. Doctor
**Access**: `/doctor/dashboard`
**Credentials**:
- Dr. Smith: `dr.smith` / `doctor123` (General Consultation)
- Dr. Jones: `dr.jones` / `doctor123` (Dental Care)
- Dr. Garcia: `dr.garcia` / `doctor123` (Dermatology)

### 3. Admin
**Access**: `/admin/dashboard`
**Credentials**: `admin` / `admin123`

---

## Patient Journey

### Step 1: Join Queue
1. Visit `http://localhost:3000`
2. Click "Join Queue" or scan QR code
3. Fill in your details:
   - Name (required)
   - Phone number (optional)
   - Select service (required)
4. Click "Register"

### Step 2: Get Token
After registration, you'll see:
- Your unique token number (e.g., T101)
- Current position in queue
- Estimated wait time
- Service selected

### Step 3: Monitor Status
- The status page auto-refreshes every 10 seconds
- View real-time position updates
- Get notified when your turn approaches
- Progress bar shows queue movement

### Step 4: Cancel (Optional)
- Click "Cancel Token" if you need to leave
- Confirm cancellation
- Your spot will be freed for others

---

## Doctor Workflow

### Login
1. Navigate to `http://localhost:3000/login`
2. Enter doctor credentials
3. You'll be redirected to your dashboard

### Dashboard Features

#### Availability Status
- Toggle between "Available" and "Unavailable"
- When unavailable, you cannot call patients
- Shows your current status with color indicators

#### Current Patient Section
- Displays the patient currently in consultation
- Shows: Token, Name, Phone
- "Complete Consultation" button to finish

#### Waiting Queue Table
- View all patients waiting for your service
- Shows: Position, Token, Name, Phone, Joined Time, ETA
- Next patient is highlighted

#### Call Next Patient
1. Ensure you're set to "Available"
2. Complete any current consultation
3. Click "Call Next Patient"
4. Patient status changes to "In Progress"
5. Complete consultation when done

---

## Admin Workflow

### Login
1. Navigate to `http://localhost:3000/login`
2. Enter admin credentials: `admin` / `admin123`
3. Access full admin dashboard

### Dashboard Overview

#### Analytics Cards (Top Section)
- **Total Patients Today**: All registered patients
- **Active in Queue**: Currently waiting
- **Completed Today**: Successfully served
- **Avg. Wait Time**: Average time patients wait
- **Avg. Service Time**: Average consultation duration
- **Queue Status**: Running or Paused

#### Queue Controls
- **Pause/Start Queue**: Control queue flow
- **Add Patient**: Manual patient registration
- **Export**: Download queue data as PDF or CSV
- **Analytics**: View detailed reports

### Search & Filter

#### Search Bar
Search by:
- Patient name
- Token number
- Phone number

#### Filters
- **Service**: Filter by specific service
- **Status**: Filter by patient status
  - Waiting
  - In Progress
  - Completed
  - Cancelled

#### Sorting
- **Sort by Position**: Queue order
- **Sort by Join Time**: Registration time
- **Sort by Name**: Alphabetical
- **Order**: Ascending ↑ or Descending ↓

### Patient Management

#### Edit Patient
1. Click Edit icon (pencil) on patient row
2. Modify: Name, Phone, or Service
3. Click "Update"
4. Queue automatically recalculates

#### Skip Patient
1. Click Skip icon (forward arrow)
2. Patient moves to end of queue
3. Other patients move up

#### Complete Patient
1. Click Complete icon (checkmark)
2. Patient marked as completed
3. Removed from active queue

#### Reorder Patient
1. Use Up ↑ or Down ↓ arrows
2. Manually adjust patient position
3. Queue recalculates automatically

#### Delete Patient
1. Click Delete icon (trash)
2. Confirm deletion
3. Patient permanently removed

### Analytics Page

Access via "Analytics" button from dashboard

#### Key Metrics
- Total patients today with trend
- Completion and cancellation rates
- Wait time and service time analysis
- Current queue size

#### Service Performance
- Table showing performance by service
- Completion rates with progress bars
- Active vs completed patients

#### Hourly Distribution
- Visual chart of patient flow by hour
- Peak time identification
- Capacity planning insights

#### Export Reports
- **PDF**: Formatted report with all patient data
- **CSV**: Spreadsheet format for analysis

### Settings Page

Access via "Settings" button from dashboard

#### Language Settings
- Switch between English and Spanish
- Affects patient-facing pages
- Admin pages remain in English

#### Service Time Configuration
- Set average consultation time per service
- Affects ETA calculations
- Changes take effect immediately

#### Notification Settings
- Enable/disable notifications
- Configure SMS alerts (requires API)
- Configure WhatsApp alerts (requires API)
- Configure email alerts (requires SMTP)
- Set notification threshold (positions before turn)

#### Queue Configuration
- Default service time
- Auto-start queue daily
- Auto-refresh patient status pages

---

## Common Tasks

### Adding a Walk-in Patient (Admin)
1. Click "Add Patient" button
2. Enter name and phone
3. Select service
4. Click "Add"
5. Patient gets token and joins queue

### Handling Priority Cases (Admin)
1. Find patient in table
2. Use ↑ arrow to move up
3. Or manually set position
4. Patient gets updated ETA

### Pausing Queue for Break (Admin)
1. Click "Pause Queue" button
2. All ETAs show "Paused"
3. Click "Start Queue" to resume
4. ETAs recalculate automatically

### Calling Next Patient (Doctor)
1. Complete current patient if any
2. Click "Call Next Patient"
3. Patient notification triggered
4. Patient status → In Progress

### Exporting Daily Report (Admin)
1. Go to Analytics page
2. Click "Export PDF" or "Export CSV"
3. File downloads automatically
4. Contains all patient data for the day

---

## Features Highlights

### Real-Time Updates
- Patient status pages auto-refresh
- Admin dashboard shows live data
- Doctor queue updates automatically

### Mobile Optimization
- Patient pages are mobile-friendly
- Touch-optimized buttons
- Responsive layouts
- No horizontal scrolling

### Multi-Language
- Toggle between English/Spanish
- All patient-facing text translated
- Service names in both languages

### Intelligent ETA
- Calculates based on:
  - Service-specific consultation time
  - Position in queue
  - Queue state (running/paused)
- Updates on any queue change

### Comprehensive Analytics
- Daily statistics
- Service-wise breakdown
- Time-based analysis
- Export functionality

---

## Troubleshooting

### Patient Can't Join Queue
- Check if queue is paused (admin needs to start it)
- Verify services are active
- Clear browser cache

### Doctor Can't Call Patient
- Ensure status is set to "Available"
- Complete current patient first
- Check if queue is paused by admin

### ETA Shows "Paused"
- Admin has paused the queue
- Wait for admin to resume
- Or contact clinic staff

### Export Not Working
- Ensure browser allows downloads
- Check popup blocker settings
- Try different browser

---

## Keyboard Shortcuts

### Admin Dashboard
- `Ctrl/Cmd + F`: Focus search bar
- `Escape`: Close modals

---

## Technical Information

### Browser Requirements
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Mobile Support
- iOS 13+
- Android 8+

### Network
- Works on local network
- Access via IP: `http://192.168.29.31:3000`
- QR code includes full URL

---

## Data & Privacy

### Session Data
- Admin/Doctor sessions stored in browser
- Logout clears session
- No persistent cookies

### Patient Data
- Mock data for demonstration
- No real database connection
- Data resets on page refresh
- For production: integrate real database

---

## Support & Feedback

For issues or suggestions:
1. Check this guide first
2. Review README.md for technical details
3. Contact system administrator

---

## Tips for Best Experience

### For Patients
- Save status page link after registration
- Enable notifications in browser
- Check position regularly
- Cancel if you need to leave

### For Doctors
- Set status to Unavailable during breaks
- Complete consultations promptly
- Review waiting queue regularly
- Check patient details before calling

### For Admins
- Monitor queue size throughout day
- Adjust service times based on reality
- Review analytics daily
- Export reports for records
- Pause queue during lunch/breaks

---

**System Version**: 1.0.0  
**Last Updated**: November 2025  
**Status**: Fully Operational ✓
