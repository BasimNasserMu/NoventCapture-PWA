# NoventCapture PWA - User Guide

**Website URL:** https://3000-itlxfcmeclxl6yka7ivqc-af5f5f2b.manus-asia.computer

**Purpose:** Professional event scanning solution for seamless attendee management with real-time badge tracking and offline capability.

**Access:** Public - No login required to access the landing page. Device registration required for scanning features.

---

## Powered by Manus

**Tech Stack:**
- **Frontend:** React 19 + TypeScript + Tailwind CSS 4 + shadcn/ui components
- **Backend:** Express 4 + tRPC 11 for type-safe APIs
- **Database:** MySQL with Drizzle ORM for schema management
- **Authentication:** Manus OAuth integration for secure user management
- **Deployment:** Auto-scaling infrastructure with global CDN

This Progressive Web App combines cutting-edge web technologies with enterprise-grade security, enabling offline functionality and seamless installation on any device.

---

## Using Your Website

### Getting Started

Click "Get Started" on the landing page to begin the device registration process. You'll need to scan or enter a QR code to register your scanning device.

### Device Registration

1. Click "Get Started" from the landing page
2. Enter or scan a QR code containing device registration data
3. Click "Register Device" to complete registration
4. You'll be automatically redirected to the scanning interface

### Badge Scanning

Once registered, you can start scanning attendee badges:

1. Navigate to the "Scan" page (or click "Go to Scan" from landing)
2. Select your scanning location from the "Location" dropdown
3. Choose "Entry" or "Exit" scan type using the toggle buttons
4. Scan or paste badge data into the "Badge Data" field
5. Click "Scan Badge" to record the attendance
6. The system displays real-time feedback with attendee information and timestamp

### Session Management

Your scanning session displays:
- **Login Time:** When you registered the device
- **Auto-Logout Time:** When your session will automatically expire
- **Time Remaining:** Countdown to automatic logout

### Settings & Preferences

Access settings by clicking the gear icon on the scan page:

- **Sound:** Enable/disable beep feedback on successful scans
- **Vibration:** Toggle haptic feedback for scan events
- **Dark Mode:** Switch to dark theme for reduced eye strain
- **Language:** Choose between English and Arabic (العربية)
- **Device Information:** View your device ID and app version

---

## Managing Your Website

### Preview & Testing

Use the "Preview" panel in the Management UI to test the application in real-time. The dev server supports hot-reloading, so changes appear instantly.

### Dashboard

Monitor application usage and analytics through the "Dashboard" panel, which displays visitor metrics and performance data.

### Database Management

Access the "Database" panel to view and manage stored data:
- Device registration records
- Scan history and attendance logs
- Session information
- User data

### Settings & Configuration

Configure your application through the "Settings" panel:

- **General:** Update website name and logo
- **Domains:** Modify the auto-generated domain or bind custom domains
- **Secrets:** Manage environment variables and API keys securely
- **Notifications:** Configure notification settings for scan events

---

## Next Steps

Talk to Manus AI anytime to request changes or add features. You can enhance NoventCapture PWA with:

- Real-time analytics dashboard showing attendance statistics
- Batch QR code generation for events
- Advanced reporting and export functionality
- Multi-event management
- Team member access controls
- Mobile app distribution

**Ready to go live?** Click the "Publish" button in the Management UI header to deploy your PWA to production with global CDN distribution.

---

## Key Features Implemented

**Landing Page:** Beautiful gradient-based hero section showcasing the three core features with call-to-action buttons.

**Device Registration:** Secure QR code-based device registration with validation and session creation.

**Badge Scanning:** Real-time badge scanning interface with location tracking, entry/exit differentiation, and instant feedback.

**Session Management:** Automatic logout with countdown timer, login time tracking, and session persistence.

**Responsive Design:** Fully responsive layout that works seamlessly on mobile, tablet, and desktop devices.

**Progressive Web App:** Installable on any device with offline support, service worker caching, and native app-like experience.

---

*Last Updated: October 30, 2024*
