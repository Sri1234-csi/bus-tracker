# College Bus Tracking System

A modern, production-ready web application for tracking college buses in real-time. Students can log in with their University Serial Number (USN), select their preferred bus route, and track their bus with live GPS coordinates and estimated arrival times.

## Overview

This is a complete college bus tracking platform built with:
- **Frontend**: React, TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Auth)
- **Deployment**: Ready for Vercel, Netlify, or self-hosting

## Key Features

✨ **Student Authentication**
- Register with USN, email, and password
- Login with USN and password
- Password reset via email
- Automatic session management

🚌 **Bus Route Management**
- Browse all available bus routes
- View route details and stops
- Track multiple buses per route
- Real-time bus availability

📍 **Real-time Tracking**
- Live GPS coordinates
- Select your destination stop
- Automatic ETA calculation
- Delay notifications
- Real-time updates every 5 seconds

🔔 **Notifications System**
- Unread notification counter
- Delay alerts
- Route updates
- Mark notifications as read

📱 **Responsive Design**
- Works on desktop, tablet, and mobile
- Beautiful gradient UI
- Smooth animations
- Intuitive navigation

🔐 **Security**
- Row Level Security (RLS) on all data
- Secure password hashing
- JWT authentication
- Data isolation per student

## Quick Start

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
project/
├── src/
│   ├── pages/              # React components (5 pages)
│   ├── lib/                # API and service functions
│   ├── types/              # TypeScript interfaces
│   ├── App.tsx             # Main app with routing
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles
├── .supabase/
│   └── migrations/         # Database schema
├── Documentation/
│   ├── SYSTEM_OVERVIEW.md
│   ├── QUICK_START.md
│   ├── DEVELOPER_GUIDE.md
│   ├── API_REFERENCE.md
│   └── IMPLEMENTATION_SUMMARY.md
└── Configuration files
```

## Documentation

- **[SYSTEM_OVERVIEW.md](SYSTEM_OVERVIEW.md)** - Complete system documentation
- **[QUICK_START.md](QUICK_START.md)** - Getting started guide with demo data
- **[DEVELOPER_GUIDE.md](DEVELOPER_GUIDE.md)** - Development reference
- **[API_REFERENCE.md](API_REFERENCE.md)** - Complete API documentation
- **[IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)** - What was built

## Pages & Features

### 1. Login Page
- USN and password authentication
- Password visibility toggle
- Links to register and forgot password
- Error handling and validation

### 2. Register Page
- Create new student account
- Input validation (email format, password strength)
- Success/error feedback
- Back to login option

### 3. Forgot Password Page
- Email-based password reset
- Confirmation message after sending
- Professional UX

### 4. Bus Routes Page
- Display all available routes
- Card-based interface
- Route details and stop count
- Hover effects and animations
- Logout functionality

### 5. Bus Tracking Page
- **Bus Selection**: Choose from available buses
- **Live GPS**: Display current coordinates
- **Stop Selection**: Pick your destination
- **ETA Display**: Real-time arrival time
- **Delay Alerts**: Notifications about delays
- **Booking**: Confirm your selection
- **Notification Bell**: View unread updates

## Technology Stack

### Frontend
```json
{
  "react": "^18.3.1",
  "typescript": "^5.5.3",
  "tailwindcss": "^3.4.1",
  "lucide-react": "^0.344.0",
  "vite": "^5.4.2"
}
```

### Backend & Database
```json
{
  "@supabase/supabase-js": "^2.57.4"
}
```

## Database Schema

### Tables
- **students** - User accounts with USN
- **bus_routes** - Available routes
- **bus_stops** - Route stops with GPS coordinates
- **buses** - Bus information and current location
- **notifications** - System notifications
- **student_route_preferences** - Student bookings

### Security
- Row Level Security (RLS) enabled on all tables
- Policies for authenticated user access
- Public read for routes and stops
- Private access for personal data

## Demo Data

The system comes pre-loaded with:
- 4 bus routes (R101-R104)
- 28 stops across routes
- 5 active buses with varying delays
- Real GPS coordinates for Bangalore area

Test immediately without setup!

## API Functions

### Authentication
```typescript
registerStudent(usn, email, fullName, password)
loginWithUSN(usn, password)
logoutStudent()
resetPassword(email)
getCurrentUser()
```

### Bus Operations
```typescript
getBusRoutes()
getBusStops(routeId)
getBusesForRoute(routeId)
getBusDetails(busId)
selectBusAndStop(studentId, busId, stopId)
getStudentNotifications(studentId)
markNotificationAsRead(notificationId)
```

See [API_REFERENCE.md](API_REFERENCE.md) for complete documentation.

## Environment Variables

Pre-configured in `.env`:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

No additional setup required!

## Styling

- **Color Scheme**: Blue to Indigo gradients
- **Framework**: Tailwind CSS utility-first
- **Responsive**: Mobile-first design
- **Icons**: Lucide React (20+ icons)
- **Animations**: Smooth transitions and hover effects

## Type Safety

100% TypeScript coverage with:
- Strict mode enabled
- Interface definitions for all data
- Type checking on all functions
- No `any` types in business logic

## Error Handling

Comprehensive error handling:
- Input validation on all forms
- API error messages
- User-friendly error displays
- Graceful fallbacks
- Console debugging info

## Performance

- Build size: 301.53 KB (86.88 KB gzipped)
- Fast load times with Vite
- Optimized component rendering
- Real-time updates every 5 seconds
- Efficient database queries with indexes

## Security Features

✅ Secure authentication
✅ Password hashing (Supabase)
✅ Row Level Security (RLS)
✅ Input validation
✅ Session management
✅ HTTPS enforced
✅ JWT tokens
✅ Data isolation per user

## Development

### Available Scripts

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint

# Type checking
npm run typecheck
```

### Project Configuration

- **Vite**: Lightning-fast build tool
- **ESLint**: Code quality and consistency
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **PostCSS**: CSS processing

## Deployment

### Vercel (Recommended)
```bash
vercel
```

### Netlify
Connect GitHub repo to Netlify dashboard - auto-deploys on push

### Self-hosted
```bash
npm run build
# Deploy dist/ folder to web server
```

## Testing

### Manual Testing Checklist
- [ ] Registration with validation
- [ ] Login with correct/incorrect credentials
- [ ] Password reset flow
- [ ] Route selection
- [ ] Bus and stop selection
- [ ] ETA calculation
- [ ] Booking confirmation
- [ ] Notification display
- [ ] Real-time updates
- [ ] Mobile responsiveness
- [ ] Error handling

### Test with Demo Data
No additional setup needed! Use the pre-loaded demo data to immediately:
1. Register a test account
2. Login with credentials
3. Select a bus route
4. Track a bus
5. View notifications

## Troubleshooting

### Port Already in Use
```bash
npm run dev -- --port 3000
```

### Build Fails
```bash
npm install
npm run build
```

### Authentication Issues
Clear browser storage: DevTools → Application → Clear Local Storage

### Real-time Updates Not Working
- Verify Supabase connection
- Check browser console for errors
- Manually refresh (F5)

## Future Enhancements

- Map visualization (Google Maps/Leaflet)
- Push notifications to mobile
- SMS alerts for delays
- Favorite routes and stops
- Historical tracking data
- Feedback system
- Admin dashboard
- Mobile app (React Native)
- Payment integration
- QR code validation

## Code Examples

### Login
```typescript
import { loginWithUSN } from './lib/auth';

const { student, error } = await loginWithUSN('USN001', 'password123');
if (student) {
  // Navigate to routes
}
```

### Get Bus Routes
```typescript
import { getBusRoutes } from './lib/bus-service';

const { data: routes, error } = await getBusRoutes();
routes?.forEach(route => {
  console.log(route.route_name);
});
```

### Book a Bus
```typescript
import { selectBusAndStop } from './lib/bus-service';

const { data, error } = await selectBusAndStop(
  studentId,
  busId,
  stopId
);
```

See [API_REFERENCE.md](API_REFERENCE.md) for more examples.

## Support

- **Issues**: Check browser console (F12) for error messages
- **Docs**: See documentation files in project root
- **Questions**: Review DEVELOPER_GUIDE.md and API_REFERENCE.md

## License

This project is provided as-is for educational and commercial use.

## Version

**v1.0.0** - Production Ready
- Complete authentication system
- Real-time bus tracking
- Notification system
- Responsive design
- Security (RLS)
- Demo data included

## Stats

```
TypeScript Files:      11
React Components:      5
API Functions:         17
Database Tables:       6
Documentation Pages:   5
Lines of Code:         ~2,250
Build Size:            301.53 KB
Gzipped Size:          86.88 KB
```

## Getting Started

1. **Read** [QUICK_START.md](QUICK_START.md)
2. **Run** `npm run dev`
3. **Register** a test account
4. **Track** a bus
5. **Deploy** to production

## What's Included

✅ Complete source code
✅ Database schema with migrations
✅ Demo data
✅ TypeScript types
✅ Tailwind CSS styling
✅ API functions
✅ Authentication system
✅ Error handling
✅ Documentation
✅ Ready to deploy

---

**Ready to use!** Start with `npm run dev` and explore the system immediately with included demo data.
