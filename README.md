# Clinic Queue Management System

A comprehensive, full-featured clinic queue management system built with React, TypeScript, and Chakra UI. This system implements all 25 user stories from the requirements document with mock data, sorting, filtering, and a beautiful responsive UI.

## Features

### Authentication & Access Control
- ✅ **US-00**: Admin Login with secure authentication
- ✅ **US-01**: Admin Logout functionality
- ✅ **US-02**: Doctor Login & Role-based Access

### Patient Self-Service
- ✅ **US-03**: QR-Based Patient Entry
- ✅ **US-04**: Patient Queue Registration
- ✅ **US-05**: Patient Profile for Visit
- ✅ **US-06**: Multiple Service Selection
- ✅ **US-07**: Mobile-Friendly Patient UI

### Patient Status & Notifications
- ✅ **US-08**: Digital Token Generation
- ✅ **US-09**: Join Confirmation Screen
- ✅ **US-10**: Real-Time Queue Status & Auto-Refresh
- ✅ **US-11**: Revisit Status Page
- ✅ **US-12**: Instant Notification Alerts (SMS/WhatsApp) - Configuration UI
- ✅ **US-13**: Cancel My Token
- ✅ **US-14**: Multi-Language Support (English/Spanish)

### Admin Queue Management
- ✅ **US-15**: Central Queue Dashboard with sorting & filtering
- ✅ **US-16**: Start, Pause & Resume Queue
- ✅ **US-17**: Manual Patient Registration by Admin
- ✅ **US-18**: Edit, Skip, Complete, and Remove Patient
- ✅ **US-19**: Reorder Queue (Priority Handling)
- ✅ **US-20**: Queue Analytics & Export (PDF/CSV)

### ETA & Service Time
- ✅ **US-21**: Configurable Average Service Time
- ✅ **US-22**: ETA Calculation & Auto-Recalculation

### Doctor Module
- ✅ **US-23**: Doctor Queue View & Status Toggle
- ✅ **US-24**: Call Next Patient & In-Progress State

### System Automations
- ✅ **US-25**: System Auto-Reorder & Auto-Notify

## Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **UI Library**: Chakra UI
- **Routing**: React Router v6
- **State Management**: React Context API
- **PDF Export**: jsPDF with autotable
- **QR Code**: qrcode.react
- **Build Tool**: Vite
- **Icons**: React Icons & Chakra Icons

## Project Structure

```
src/
├── components/          # Reusable components
│   └── ProtectedRoute.tsx
├── context/            # React Context providers
│   ├── AuthContext.tsx
│   ├── QueueContext.tsx
│   └── LanguageContext.tsx
├── data/              # Mock data and translations
│   ├── mockData.ts
│   └── translations.ts
├── pages/             # Page components
│   ├── auth/
│   │   └── LoginPage.tsx
│   ├── patient/
│   │   ├── QRJoinPage.tsx
│   │   ├── PatientJoinPage.tsx
│   │   ├── ConfirmationPage.tsx
│   │   └── PatientStatusPage.tsx
│   ├── admin/
│   │   ├── AdminDashboard.tsx
│   │   ├── AnalyticsPage.tsx
│   │   └── SettingsPage.tsx
│   └── doctor/
│       └── DoctorDashboard.tsx
├── types/             # TypeScript type definitions
│   └── index.ts
├── App.tsx            # Main app component with routing
└── main.tsx          # Entry point
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:3000`

## Demo Credentials

### Admin Access
- **Username**: `admin`
- **Password**: `admin123`

### Doctor Access
- **Dr. Smith (General Consultation)**
  - Username: `dr.smith`
  - Password: `doctor123`

- **Dr. Jones (Dental Care)**
  - Username: `dr.jones`
  - Password: `doctor123`

- **Dr. Garcia (Dermatology)**
  - Username: `dr.garcia`
  - Password: `doctor123`

## Key Features

### Patient Features
- 📱 Mobile-optimized interface
- 🔢 Digital token generation
- ⏱️ Real-time queue position updates
- 🌐 Multi-language support (English/Spanish)
- ❌ Self-service token cancellation
- 🔄 Auto-refresh every 10 seconds

### Admin Features
- 📊 Comprehensive analytics dashboard
- 🔍 Advanced search, filter, and sort
- ✏️ Full CRUD operations on patients
- ⬆️⬇️ Reorder queue with drag functionality
- 📥 Export to PDF and CSV
- ⚙️ Configurable service times
- ⏯️ Start/Pause queue control

### Doctor Features
- 👨‍⚕️ Service-specific queue view
- 📞 Call next patient functionality
- ✅ Complete consultation
- 🔔 Availability status toggle

### System Features
- 🧮 Automatic ETA calculation
- 🔄 Auto-reorder on queue changes
- 💾 Session persistence
- 🎨 Beautiful, clean UI
- 📱 Responsive design
- 🌈 Professional color schemes

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Queue Management Features

### Sorting Options
- Sort by position (ascending/descending)
- Sort by join time
- Sort by patient name

### Filtering Options
- Filter by service type
- Filter by patient status (waiting, in-progress, completed, cancelled)
- Search by name, token, or phone number

### Patient Status Types
- **Waiting**: Patient is in queue
- **In Progress**: Currently being served
- **Completed**: Consultation finished
- **Cancelled**: Patient cancelled their token
- **Skipped**: Patient temporarily moved back in queue

## Multi-Language Support

The system supports English and Spanish with easy language switching:
- Patient-facing pages have language toggle
- All UI text is translated
- Service names available in both languages

## Analytics & Reporting

The system provides:
- Total patients today
- Average wait time
- Average service time
- Active queue size
- Completed/Cancelled counts
- Service-wise performance metrics
- Hourly distribution charts
- PDF and CSV export functionality

## Customization

### Adding New Services
Edit `src/data/mockData.ts` to add new services:

```typescript
{
  id: 'service6',
  name: 'X-Ray',
  nameEs: 'Rayos X',
  avgServiceTime: 15,
  isActive: true,
}
```

### Changing Service Times
Use the Settings page in admin dashboard to adjust service times, or modify them in the code.

### Adding New Languages
1. Add translations to `src/data/translations.ts`
2. Update the `Language` type in `src/types/index.ts`
3. Add language option in settings

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Mobile Support

The patient-facing pages are fully optimized for mobile devices with:
- Touch-friendly buttons
- Responsive layouts
- Readable font sizes
- No horizontal scrolling

## Future Enhancements

- Real-time WebSocket updates
- SMS/WhatsApp integration
- Email notifications
- Database integration
- User management system
- Appointment scheduling
- Payment integration
- Multi-clinic support

## License

MIT License - Feel free to use this project for your clinic or healthcare facility.

## Support

For questions or issues, please create an issue in the repository.

---

Built with ❤️ for better healthcare experiences
