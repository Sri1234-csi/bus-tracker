# College Bus Tracking System

A modern, fully-featured web application for tracking college buses in real-time. Students can log in with their University Serial Number (USN), select their bus route, and track their assigned bus with live GPS coordinates and estimated arrival times.

## Features

### Authentication System
- **Login**: Students login using their USN and password
- **Registration**: New students can create accounts with their USN, full name, email, and password
- **Forgot Password**: Secure password reset functionality via email
- **Session Management**: Persistent authentication with automatic session detection

### Bus Route Management
- **Route Listing**: View all available bus routes with descriptions and stop information
- **Dynamic Route Selection**: Beautiful card-based interface showing route details
- **Multiple Buses Per Route**: Track different buses running on the same route

### Real-time Tracking
- **Live GPS Coordinates**: Display current latitude and longitude of buses
- **Bus Selection**: Choose which bus to track among available options
- **Stop Selection**: Pick your destination stop from the route
- **Estimated Arrival Time**: Calculate and display ETA based on current location and distance
- **Delay Notifications**: Alert students about delays in real-time

### Notification System
- **Delay Alerts**: Automatic notifications when buses are delayed
- **Route Updates**: Receive updates about route changes or special announcements
- **Bell Icon Indicator**: Visual indicator showing number of unread notifications
- **Notification Management**: Mark notifications as read

### User Interface
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern Gradients**: Beautiful blue and indigo gradient backgrounds
- **Intuitive Navigation**: Clear flow from login → route selection → live tracking
- **Real-time Updates**: Auto-refresh of bus locations and notifications every 5 seconds

## Technology Stack

### Frontend
- **React 18.3** - UI framework
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS styling
- **Lucide React** - Beautiful SVG icons
- **Vite** - Lightning-fast build tool

### Backend & Database
- **Supabase** - PostgreSQL database with real-time capabilities
- **Supabase Auth** - Secure authentication system
- **Row Level Security (RLS)** - Fine-grained data access control

## Project Structure

```
src/
├── pages/
│   ├── Login.tsx              # Login page with USN input
│   ├── Register.tsx           # Student registration
│   ├── ForgotPassword.tsx     # Password reset flow
│   ├── BusRoutes.tsx          # Route selection page
│   └── BusTracking.tsx        # Live tracking interface
├── lib/
│   ├── supabase.ts            # Supabase client setup
│   ├── auth.ts                # Authentication functions
│   └── bus-service.ts         # Bus and route data functions
├── types/
│   └── index.ts               # TypeScript type definitions
├── App.tsx                    # Main app component with routing
├── main.tsx                   # Application entry point
└── index.css                  # Global styles
```

## Database Schema

### Tables
- **students** - User profiles with USN and authentication data
- **bus_routes** - Available bus routes with route numbers and descriptions
- **bus_stops** - Individual stops on each route with GPS coordinates
- **buses** - Bus information including current location and delay status
- **notifications** - System notifications for students
- **student_route_preferences** - Student's selected bus and stop

### Security
- All tables have Row Level Security (RLS) enabled
- Students can only access their own data
- Bus routes and stops are publicly readable
- Authentication required for tracking and bookings

## API Functions

### Authentication (`lib/auth.ts`)
- `registerStudent(usn, email, fullName, password)` - Create new account
- `loginWithUSN(usn, password)` - Login using USN
- `logoutStudent()` - Logout and clear session
- `resetPassword(email)` - Initiate password reset
- `getCurrentUser()` - Check current authentication status

### Bus Services (`lib/bus-service.ts`)
- `getBusRoutes()` - Fetch all available routes
- `getBusStops(routeId)` - Get stops for a specific route
- `getBusesForRoute(routeId)` - Get active buses on a route
- `getBusDetails(busId)` - Get specific bus information
- `selectBusAndStop(studentId, busId, stopId)` - Book a bus and stop
- `getStudentNotifications(studentId)` - Fetch unread notifications
- `markNotificationAsRead(notificationId)` - Mark notification as read

## Pages & Features

### 1. Login Page (`pages/Login.tsx`)
- Enter USN and password
- Password visibility toggle
- Error messages for invalid credentials
- Links to registration and forgot password
- Modern gradient design with smooth transitions

### 2. Register Page (`pages/Register.tsx`)
- Create new student account
- Fields: USN, Full Name, Email, Password, Confirm Password
- Input validation (email format, password strength, matching passwords)
- Success/error feedback with smooth transitions

### 3. Forgot Password Page (`pages/ForgotPassword.tsx`)
- Email-based password reset
- Confirmation message after sending reset link
- Back to login option
- Professional UX with checkmark confirmation

### 4. Bus Routes Page (`pages/BusRoutes.tsx`)
- Displays all available bus routes
- Card-based interface with route number and description
- Shows number of stops per route
- Animated hover effects
- Logout functionality
- Clean grid layout

### 5. Bus Tracking Page (`pages/BusTracking.tsx`)
- **Left Section**: Bus selection and route visualization
  - Multiple buses available for selection
  - Current GPS coordinates displayed
  - Live bus tracking visualization

- **Middle Section**: Stop selection
  - Ordered list of all stops on the route
  - Visual stop indicator with order number
  - GPS coordinates for each stop

- **Right Section**: Booking summary
  - Selected bus information
  - Your selected stop
  - Real-time ETA calculation
  - Delay alerts and status

- **Top**: Notification bell with unread count
  - View all notifications
  - Mark as read
  - Delay alerts prominently displayed

## Key Calculations

### Estimated Arrival Time (ETA)
```
ETA = Distance * 111 * 0.5 + Delay Minutes
- Distance calculated using Euclidean distance formula
- Converted to travel time (assumes ~50% speed of straight-line distance)
- Adds current delay minutes from bus data
```

## How to Use

### For Students

1. **First Time Users**
   - Click "Create New Account"
   - Enter your USN, name, email, and password
   - Account is created and you're redirected to login

2. **Login**
   - Enter your USN and password
   - Select a bus route from the available options

3. **Track Your Bus**
   - Choose a bus running on your selected route
   - Select your destination stop
   - View real-time GPS coordinates and ETA
   - Book the bus to start receiving notifications
   - Monitor delay alerts

4. **Notifications**
   - Click the bell icon to view unread notifications
   - Mark notifications as read
   - Stay updated on delays and route changes

## Real-time Features

- **Live Location Updates**: Bus positions update every 5 seconds
- **ETA Recalculation**: Arrival time updates based on current location
- **Delay Notifications**: Instant alerts when delays exceed threshold
- **Auto-refresh**: Notifications fetch automatically every 5 seconds

## Styling & Design

- **Color Scheme**: Blue (#0066CC) to Indigo (#4F46E5) gradients
- **Typography**: Clean, modern sans-serif fonts with 3 weight levels
- **Spacing**: 8px base unit for consistent spacing
- **Responsive**: Mobile-first design with breakpoints for all screen sizes
- **Animations**: Smooth transitions and hover effects throughout

## Environment Variables

The following variables are pre-configured in `.env`:
- `VITE_SUPABASE_URL` - Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Public API key for client-side requests

## Demo Data

The system comes pre-populated with demo data:
- 4 bus routes (R101-R104)
- 28 stops across all routes
- 5 active buses
- Real GPS coordinates for Bangalore area

You can test immediately using these routes!

## Development

### Build the Project
```bash
npm run build
```

### Run Linting
```bash
npm run lint
```

### Type Checking
```bash
npm run typecheck
```

## Production Ready Features

✓ Type-safe TypeScript codebase
✓ Responsive mobile design
✓ Secure authentication with password hashing
✓ Row Level Security on all data
✓ Error handling and validation
✓ Loading states and user feedback
✓ Real-time data synchronization
✓ Notification system
✓ Session persistence

## Security Considerations

1. **Authentication**: Supabase handles secure password hashing and JWT tokens
2. **Data Access**: RLS policies ensure students only see their data
3. **API Keys**: Anonymous key is used for client-side operations
4. **Session**: Automatic logout on authentication errors
5. **Input Validation**: All user inputs are validated before submission

## Future Enhancements

- Map visualization with actual route maps
- Push notifications to mobile devices
- SMS alerts for delays
- Favorite routes and stops
- Historical tracking data
- Feedback and rating system
- Integration with campus calendar
- QR code for quick bus validation
