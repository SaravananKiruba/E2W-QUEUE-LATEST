# Quick Reference Card

## 🚀 Application URLs

- **Main App**: http://localhost:3000
- **Patient Join**: http://localhost:3000/patient/join
- **Admin Login**: http://localhost:3000/login
- **Admin Dashboard**: http://localhost:3000/admin/dashboard
- **Doctor Dashboard**: http://localhost:3000/doctor/dashboard

---

## 🔐 Demo Credentials

### Admin
```
Username: admin
Password: admin123
```

### Doctors
```
Dr. Smith (General):     dr.smith / doctor123
Dr. Jones (Dental):      dr.jones / doctor123
Dr. Garcia (Dermatology): dr.garcia / doctor123
```

---

## 🎯 Key Features by Role

### Patient (No Login)
- ✅ Join via QR code or web
- ✅ Real-time status updates
- ✅ Cancel token
- ✅ Multi-language (EN/ES)

### Doctor
- ✅ View service-specific queue
- ✅ Call next patient
- ✅ Complete consultation
- ✅ Toggle availability

### Admin
- ✅ Manage entire queue
- ✅ Add/Edit/Delete patients
- ✅ Start/Pause queue
- ✅ View analytics
- ✅ Export PDF/CSV
- ✅ Configure settings

---

## 📊 Services Available

1. General Consultation (15 min)
2. Dental Care (20 min)
3. Dermatology (25 min)
4. Laboratory (10 min)
5. Physiotherapy (30 min)

---

## 🎨 Status Colors

- 🔵 **Blue** - Waiting
- 🟢 **Green** - In Progress / Completed
- 🟠 **Orange** - Skipped / Paused
- 🔴 **Red** - Cancelled

---

## ⌨️ Quick Actions (Admin)

- **Search**: Type in search box
- **Filter**: Use dropdowns
- **Sort**: Click column or sort dropdown
- **Add**: Click "Add Patient"
- **Edit**: Click ✏️ icon
- **Skip**: Click ⏩ icon
- **Complete**: Click ✓ icon
- **Delete**: Click 🗑️ icon
- **Reorder**: Click ↑ or ↓ arrows

---

## 📱 Patient Mobile Flow

1. Scan QR or visit site
2. Fill name + service
3. Get token number
4. Save status page link
5. Monitor position
6. Get notified (coming soon)
7. Visit clinic on turn

---

## 🔧 Admin Tasks

### Start of Day
1. Login as admin
2. Start queue
3. Add any walk-in patients

### During Day
- Monitor queue dashboard
- Handle priority cases
- Manage patient flow
- Track analytics

### End of Day
1. Complete remaining patients
2. Export daily report
3. Review analytics
4. Pause queue

---

## 📈 Analytics Metrics

- Total Patients Today
- Average Wait Time
- Average Service Time
- Active Queue Size
- Completed Today
- Cancelled Today
- Service Performance
- Hourly Distribution

---

## 🛠️ Common Issues

### Patient can't join?
→ Check if queue is paused by admin

### Doctor can't call patient?
→ Set status to "Available"

### ETA shows "Paused"?
→ Admin needs to start queue

### Export not working?
→ Check browser download settings

---

## 💡 Pro Tips

### For Patients
- Save your status page URL
- Check position regularly
- Cancel if you can't wait

### For Doctors
- Set unavailable during breaks
- Complete consultations promptly
- Check waiting queue regularly

### For Admins
- Adjust service times based on reality
- Export reports daily
- Monitor peak hours
- Use reorder for emergencies

---

## 📁 Important Files

- `README.md` - Technical documentation
- `USER_GUIDE.md` - Complete user manual
- `FEATURES.md` - Feature implementation list
- `QUICK_REFERENCE.md` - This file

---

## 🔄 System Updates

**Auto-Refresh Intervals**:
- Patient status: 10 seconds
- Admin dashboard: Real-time
- Doctor dashboard: Real-time

**ETA Calculation**:
```
ETA = Position × Service Time
(Updates automatically on queue changes)
```

---

## 📞 Support

1. Check USER_GUIDE.md
2. Review FEATURES.md
3. Check browser console for errors
4. Contact system admin

---

## ✅ Pre-Launch Checklist

- [ ] All services configured
- [ ] Service times adjusted
- [ ] Admin credentials set
- [ ] Doctor accounts created
- [ ] QR codes printed
- [ ] Staff trained
- [ ] Network tested
- [ ] Backup plan ready

---

**Version**: 1.0.0  
**Status**: Production Ready ✅  
**Last Updated**: November 2025

---

## 🎓 Training Resources

1. **5-Minute Quick Start**
   - Watch patient join demo
   - Try doctor workflow
   - Explore admin features

2. **Complete Training** (30 min)
   - Read USER_GUIDE.md
   - Practice all roles
   - Test all features

3. **Admin Training** (15 min)
   - Dashboard overview
   - Patient management
   - Analytics & reports

---

**Need Help?** Open USER_GUIDE.md for detailed instructions!
