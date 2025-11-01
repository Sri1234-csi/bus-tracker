# Developer Guide

## Architecture Overview

The Bus Tracking System uses a modern three-layer architecture:

### Layer 1: UI Components (Frontend)
Located in `src/pages/` - React components handling user interface

### Layer 2: Business Logic (Services)
Located in `src/lib/` - Functions for authentication and data operations

### Layer 3: Data Layer (Supabase)
PostgreSQL database with Row Level Security policies

## Component Architecture

### Main App Component (`App.tsx`)
- **Responsibility**: Page routing and state management
- **State**: `currentPage`, `studentId`, `selectedRoute`, `selectedBuses`
- **Props**: None (root component)
- **Children**: All page components

```
App (State Management)
├── Login (page)
├── Register (page)
├── ForgotPassword (page)
├── BusRoutes (page)
└── BusTracking (page)
```

### Authentication Pages
- **Login.tsx**: USN/password login
- **Register.tsx**: New account creation
- **ForgotPassword.tsx**: Password reset flow

### Feature Pages
- **BusRoutes.tsx**: Route listing and selection
- **BusTracking.tsx**: Live bus tracking interface

## Service Layer

### Authentication (`lib/auth.ts`)
Manages user authentication operations:
- Registration with email verification
- Login with USN → email mapping
- Logout and session clearing
- Password reset via email
- Session validation

**Key Functions**:
```typescript
loginWithUSN(usn: string, password: string)
registerStudent(usn: string, email: string, fullName: string, password: string)
logoutStudent()
resetPassword(email: string)
getCurrentUser()
```

### Bus Operations (`lib/bus-service.ts`)
Manages bus and route data:
- Fetch routes and stops
- Get active buses for routes
- Book buses and stops
- Handle notifications
- Calculate ETAs

**Key Functions**:
```typescript
getBusRoutes(): Promise<{data: BusRoute[] | null; error: any}>
getBusStops(routeId: string): Promise<{data: BusStop[] | null; error: any}>
getBusesForRoute(routeId: string): Promise<{data: Bus[] | null; error: any}>
selectBusAndStop(studentId: string, busId: string, stopId: string)
getStudentNotifications(studentId: string)
```

## Data Models

### Student
```typescript
{
  id: uuid                // Primary key
  usn: text              // University Serial Number (unique)
  email: text            // Email address (unique)
  full_name: text        // Student's full name
  created_at: timestamp  // Account creation time
  updated_at: timestamp  // Last update time
}
```

### Bus Route
```typescript
{
  id: uuid               // Primary key
  route_number: text     // e.g., "R101" (unique)
  route_name: text       // e.g., "North Campus to City"
  description: text      // Route description
  total_stops: integer   // Number of stops
}
```

### Bus Stop
```typescript
{
  id: uuid              // Primary key
  route_id: uuid        // Foreign key to bus_routes
  stop_name: text       // e.g., "Main Gate"
  stop_order: integer   // Order in route (1, 2, 3...)
  latitude: decimal     // GPS latitude
  longitude: decimal    // GPS longitude
}
```

### Bus
```typescript
{
  id: uuid              // Primary key
  route_id: uuid        // Foreign key to bus_routes
  bus_number: text      // e.g., "BUS-101-A" (unique)
  current_latitude: decimal
  current_longitude: decimal
  current_stop_id: uuid // Foreign key to bus_stops (nullable)
  is_active: boolean    // Whether bus is operating
  delay_minutes: integer
  last_updated: timestamp
}
```

### Notification
```typescript
{
  id: uuid              // Primary key
  student_id: uuid      // Foreign key to students
  bus_id: uuid          // Foreign key to buses
  notification_type: text  // "DELAY", "ALERT", "UPDATE"
  message: text         // Notification content
  is_read: boolean      // Read status
  created_at: timestamp
}
```

### Student Route Preference
```typescript
{
  id: uuid              // Primary key
  student_id: uuid      // Foreign key to students
  bus_id: uuid          // Foreign key to buses
  selected_stop_id: uuid // Foreign key to bus_stops
  created_at: timestamp
}
```

## Data Flow Examples

### Login Flow
```
User Input (USN + Password)
↓
loginWithUSN() in lib/auth.ts
↓
Query students table for email by USN
↓
Call supabase.auth.signInWithPassword()
↓
Fetch student record
↓
Return student data to App.tsx
↓
Redirect to BusRoutes page
```

### Bus Booking Flow
```
User selects bus + stop
↓
handleBookBus() in BusTracking.tsx
↓
selectBusAndStop() in lib/bus-service.ts
↓
Delete old preference (if exists)
↓
Insert new student_route_preferences record
↓
Show success message
↓
Auto-fetch notifications every 5 seconds
```

### ETA Calculation
```
Bus Location (current_lat, current_lon)
↓
Student's Stop Location (stop_lat, stop_lon)
↓
Calculate Euclidean distance
↓
Distance × 111 km (degrees to km) × 0.5 (speed factor)
↓
Add bus.delay_minutes
↓
Display total minutes to arrival
```

## Adding New Features

### Add a New Page
1. Create `src/pages/NewPage.tsx`
2. Define component props interface
3. Implement UI with Tailwind classes
4. Add case in App.tsx routing
5. Update Page type union

Example:
```typescript
// src/pages/StudentProfile.tsx
interface StudentProfileProps {
  studentId: string;
  onBack: () => void;
}

export default function StudentProfile({ studentId, onBack }: StudentProfileProps) {
  // Component implementation
}
```

### Add a New Service Function
1. Open `src/lib/bus-service.ts`
2. Create async function
3. Use try-catch pattern
4. Return `{ data, error: null }` on success
5. Return `{ data: null, error: message }` on failure

Example:
```typescript
export async function getRouteDetails(routeId: string) {
  try {
    const { data, error } = await supabase
      .from('bus_routes')
      .select('*')
      .eq('id', routeId)
      .maybeSingle();

    if (error) throw error;
    return { data, error: null };
  } catch (error: any) {
    return { data: null, error: error.message };
  }
}
```

### Add Real-time Updates
Use Supabase subscriptions:

```typescript
const subscription = supabase
  .from('buses')
  .on('*', payload => {
    // Handle updates
  })
  .subscribe();

// Cleanup
subscription.unsubscribe();
```

## Database Operations

### Creating Migration
```bash
# Name format: NNN_description.sql
supabase migration create add_new_table
```

### Running Migrations
Migrations in `.supabase/migrations/` are applied automatically.

### Common Queries
```sql
-- Update bus location
UPDATE buses
SET current_latitude = 13.0340, current_longitude = 77.5790
WHERE bus_number = 'BUS-101-A';

-- Add notification
INSERT INTO notifications (student_id, bus_id, notification_type, message)
VALUES (uuid, uuid, 'DELAY', '5 minutes delay reported');

-- Get unread notifications
SELECT * FROM notifications
WHERE student_id = uuid AND is_read = false
ORDER BY created_at DESC;
```

## Error Handling

All service functions follow consistent error handling:

```typescript
export async function operation() {
  try {
    // Database operation
    if (error) throw error;
    return { data, error: null };
  } catch (error: any) {
    return { data: null, error: error.message };
  }
}
```

Usage:
```typescript
const { data, error } = await operation();
if (error) {
  setError(error);
  return;
}
// Use data
```

## Type Safety

All components use TypeScript interfaces:

```typescript
interface LoginProps {
  onLoginSuccess: (studentId: string) => void;
  onRegisterClick: () => void;
  onForgotPasswordClick: () => void;
}
```

Import types from `src/types/index.ts`:
```typescript
import { Student, BusRoute, Bus } from '../types';
```

## Styling Best Practices

### Color System
- Primary: Blue (#2563EB) to Indigo (#4F46E5)
- Accent: Green for success, Red for errors, Yellow for warnings
- Neutral: Gray scale for text and backgrounds

### Spacing
- Use Tailwind's 8px base unit
- Padding: `p-4`, `p-6`, `p-8`
- Margin: `m-4`, `m-6`, `mb-6`
- Gap: `gap-4`, `gap-6`

### Responsive Breakpoints
```
sm: 640px   (mobile)
md: 768px   (tablet)
lg: 1024px  (desktop)
xl: 1280px  (large desktop)
```

Example:
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* Content */}
</div>
```

### Component Variants
- **Buttons**: `bg-blue-600 hover:shadow-lg`
- **Cards**: `bg-white rounded-xl shadow-lg`
- **Inputs**: `border-gray-300 focus:ring-blue-500`
- **Text**: `text-gray-900` (headings), `text-gray-600` (body)

## Performance Optimization

### Code Splitting
Each page loads independently - no issues with current setup.

### Real-time Updates
- Use 5-second polling (not real-time subscriptions)
- Prevents excessive database hits
- Suitable for non-critical updates

### Memoization (if needed)
```typescript
import { useMemo } from 'react';

const memoizedValue = useMemo(() => {
  return calculateExpensiveValue(data);
}, [data]);
```

## Security Considerations

### Row Level Security
All tables have RLS enabled:
```sql
ALTER TABLE table_name ENABLE ROW LEVEL SECURITY;

CREATE POLICY "policy_name"
  ON table_name FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());
```

### Authentication
- Passwords hashed by Supabase
- JWT tokens in headers
- Session validation on page load
- Automatic logout on auth errors

### Input Validation
```typescript
// Validate email format
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailRegex.test(email)) {
  setError('Invalid email format');
}
```

## Testing

### Manual Testing Checklist
- [ ] Registration creates account
- [ ] Login with correct credentials
- [ ] Failed login shows error
- [ ] Forgot password sends email
- [ ] Route selection works
- [ ] Bus selection displays correct info
- [ ] Stop selection updates
- [ ] ETA calculates correctly
- [ ] Booking saves preference
- [ ] Notifications display and update
- [ ] Logout clears session
- [ ] Mobile layout is responsive

## Deployment

### Vercel Deployment
```bash
vercel
```

### Netlify Deployment
Connect GitHub repo to Netlify, it auto-deploys.

### Self-hosted
```bash
npm run build
# Copy dist/ folder to web server
```

## Debugging

### Browser DevTools
- **Console**: Check for errors
- **Network**: Verify API calls
- **Application**: Check local storage and cookies
- **Performance**: Profile slow operations

### Supabase Logs
- Go to Supabase dashboard
- Check API logs for database errors
- Monitor real-time event logs

### Common Issues

**Blank page:**
- Check console for errors
- Verify Supabase connection in `.env`
- Check browser console (F12)

**Authentication fails:**
- Verify email/password is correct
- Check user exists in database
- Clear local storage

**Data not loading:**
- Check network tab for API failures
- Verify RLS policies
- Check Supabase connection

## Future Improvements

1. **Real-time Maps**: Integrate Google Maps or Leaflet
2. **Push Notifications**: Send alerts to mobile
3. **Schedule Integration**: Show bus timetables
4. **SMS Alerts**: Text notifications
5. **Analytics**: Track usage patterns
6. **Admin Dashboard**: Manage buses and routes
7. **Mobile App**: Native iOS/Android apps
8. **Payment Integration**: Ticket purchasing
