# API Reference

Complete reference for all API functions in the Bus Tracking System.

## Authentication API (`lib/auth.ts`)

### registerStudent

Creates a new student account in the system.

**Signature:**
```typescript
registerStudent(
  usn: string,
  email: string,
  fullName: string,
  password: string
): Promise<{ data: any; error: string | null }>
```

**Parameters:**
- `usn` (string): University Serial Number (unique identifier)
- `email` (string): Student's email address
- `fullName` (string): Student's full name
- `password` (string): Account password (min 6 characters)

**Returns:**
- Success: `{ data: {...}, error: null }`
- Failure: `{ data: null, error: "Error message" }`

**Example:**
```typescript
const { data, error } = await registerStudent(
  'USN001',
  'student@college.edu',
  'John Doe',
  'SecurePass123'
);

if (error) {
  console.error('Registration failed:', error);
} else {
  console.log('Account created successfully');
}
```

**Validation:**
- USN must be unique
- Email must be valid format
- Email must be unique
- Password minimum 6 characters

---

### loginWithUSN

Authenticates a student using USN and password.

**Signature:**
```typescript
loginWithUSN(
  usn: string,
  password: string
): Promise<{ student: Student | null; error: string | null }>
```

**Parameters:**
- `usn` (string): University Serial Number
- `password` (string): Account password

**Returns:**
- Success: `{ student: Student, error: null }`
- Failure: `{ student: null, error: "Error message" }`

**Example:**
```typescript
const { student, error } = await loginWithUSN('USN001', 'SecurePass123');

if (error) {
  console.error('Login failed:', error);
} else {
  console.log('Logged in as:', student.full_name);
}
```

**Error Handling:**
- Invalid USN: "Invalid USN or password"
- Wrong password: "Invalid USN or password"
- Database error: Specific error message

---

### logoutStudent

Clears the current session and logs out the user.

**Signature:**
```typescript
logoutStudent(): Promise<{ error: string | null }>
```

**Returns:**
- Success: `{ error: null }`
- Failure: `{ error: "Error message" }`

**Example:**
```typescript
const { error } = await logoutStudent();

if (error) {
  console.error('Logout failed:', error);
} else {
  console.log('Logged out successfully');
}
```

---

### resetPassword

Initiates a password reset process via email.

**Signature:**
```typescript
resetPassword(email: string): Promise<{ error: string | null }>
```

**Parameters:**
- `email` (string): Student's email address

**Returns:**
- Success: `{ error: null }`
- Failure: `{ error: "Error message" }`

**Example:**
```typescript
const { error } = await resetPassword('student@college.edu');

if (error) {
  console.error('Reset failed:', error);
} else {
  console.log('Check your email for reset link');
}
```

**Note:** Email must be registered in the system.

---

### getCurrentUser

Checks if there's an active session and returns current user.

**Signature:**
```typescript
getCurrentUser(): Promise<{ user: User | null; error: string | null }>
```

**Returns:**
- Authenticated: `{ user: User, error: null }`
- Not authenticated: `{ user: null, error: null }`
- Error: `{ user: null, error: "Error message" }`

**Example:**
```typescript
const { user, error } = await getCurrentUser();

if (user) {
  console.log('User is authenticated');
} else {
  console.log('User is not authenticated');
}
```

---

## Bus Service API (`lib/bus-service.ts`)

### getBusRoutes

Fetches all available bus routes.

**Signature:**
```typescript
getBusRoutes(): Promise<{ data: BusRoute[] | null; error: string | null }>
```

**Returns:**
- Success: `{ data: [BusRoute, ...], error: null }`
- Failure: `{ data: null, error: "Error message" }`

**BusRoute Structure:**
```typescript
{
  id: string;              // UUID
  route_number: string;    // "R101"
  route_name: string;      // "North Campus to City"
  description: string;     // Route description
  total_stops: number;     // 8
}
```

**Example:**
```typescript
const { data: routes, error } = await getBusRoutes();

if (error) {
  console.error('Failed to fetch routes:', error);
} else {
  routes.forEach(route => {
    console.log(`${route.route_number}: ${route.route_name}`);
  });
}
```

**Ordering:** Routes are ordered by route_number (alphabetically)

---

### getBusStops

Fetches all stops for a specific route.

**Signature:**
```typescript
getBusStops(routeId: string): Promise<{ data: BusStop[] | null; error: string | null }>
```

**Parameters:**
- `routeId` (string): UUID of the bus route

**Returns:**
- Success: `{ data: [BusStop, ...], error: null }`
- Failure: `{ data: null, error: "Error message" }`

**BusStop Structure:**
```typescript
{
  id: string;              // UUID
  route_id: string;        // Foreign key
  stop_name: string;       // "Main Gate"
  stop_order: number;      // 1, 2, 3...
  latitude: number;        // 13.0326
  longitude: number;       // 77.5771
}
```

**Example:**
```typescript
const routeId = '550e8400-e29b-41d4-a716-446655440000';
const { data: stops, error } = await getBusStops(routeId);

if (error) {
  console.error('Failed to fetch stops:', error);
} else {
  stops.forEach(stop => {
    console.log(`Stop ${stop.stop_order}: ${stop.stop_name}`);
  });
}
```

**Ordering:** Stops are ordered by stop_order (ascending)

---

### getBusesForRoute

Fetches all active buses for a specific route.

**Signature:**
```typescript
getBusesForRoute(routeId: string): Promise<{ data: Bus[] | null; error: string | null }>
```

**Parameters:**
- `routeId` (string): UUID of the bus route

**Returns:**
- Success: `{ data: [Bus, ...], error: null }`
- Failure: `{ data: null, error: "Error message" }`

**Bus Structure:**
```typescript
{
  id: string;               // UUID
  route_id: string;         // Foreign key
  bus_number: string;       // "BUS-101-A"
  current_latitude: number; // 13.0345
  current_longitude: number;// 77.5800
  current_stop_id: string;  // UUID or null
  is_active: boolean;       // true
  delay_minutes: number;    // 0-60
  last_updated: string;     // ISO timestamp
}
```

**Example:**
```typescript
const { data: buses, error } = await getBusesForRoute(routeId);

if (error) {
  console.error('Failed to fetch buses:', error);
} else {
  buses.forEach(bus => {
    console.log(`Bus: ${bus.bus_number} - Delay: ${bus.delay_minutes}min`);
  });
}
```

**Note:** Only returns active buses (is_active = true)

---

### getBusDetails

Fetches detailed information about a specific bus.

**Signature:**
```typescript
getBusDetails(busId: string): Promise<{ data: Bus | null; error: string | null }>
```

**Parameters:**
- `busId` (string): UUID of the bus

**Returns:**
- Found: `{ data: Bus, error: null }`
- Not found: `{ data: null, error: null }`
- Error: `{ data: null, error: "Error message" }`

**Example:**
```typescript
const busId = '550e8400-e29b-41d4-a716-446655440000';
const { data: bus, error } = await getBusDetails(busId);

if (bus) {
  console.log(`Current position: ${bus.current_latitude}, ${bus.current_longitude}`);
}
```

---

### selectBusAndStop

Books a bus and stop for the student (creates route preference).

**Signature:**
```typescript
selectBusAndStop(
  studentId: string,
  busId: string,
  stopId: string
): Promise<{ data: any; error: string | null }>
```

**Parameters:**
- `studentId` (string): UUID of the student
- `busId` (string): UUID of the bus
- `stopId` (string): UUID of the bus stop

**Returns:**
- Success: `{ data: {...}, error: null }`
- Failure: `{ data: null, error: "Error message" }`

**Example:**
```typescript
const { data, error } = await selectBusAndStop(
  studentId,
  busId,
  stopId
);

if (error) {
  console.error('Booking failed:', error);
} else {
  console.log('Bus booked successfully!');
}
```

**Behavior:**
- Deletes previous booking if exists
- Creates new student_route_preferences record
- Uniqueness constraint: one bus per student

---

### getStudentRoutePreference

Fetches the student's current bus/stop selection.

**Signature:**
```typescript
getStudentRoutePreference(
  studentId: string
): Promise<{ data: StudentRoutePreference | null; error: string | null }>
```

**Parameters:**
- `studentId` (string): UUID of the student

**Returns:**
- Found: `{ data: StudentRoutePreference, error: null }`
- Not found: `{ data: null, error: null }`
- Error: `{ data: null, error: "Error message" }`

**StudentRoutePreference Structure:**
```typescript
{
  id: string;              // UUID
  student_id: string;      // Foreign key
  bus_id: string;          // Foreign key
  selected_stop_id: string;// Foreign key
  created_at: string;      // ISO timestamp
}
```

**Example:**
```typescript
const { data: preference, error } = await getStudentRoutePreference(studentId);

if (preference) {
  console.log('Current booking:');
  console.log(`Bus: ${preference.bus_id}`);
  console.log(`Stop: ${preference.selected_stop_id}`);
}
```

---

### getStudentNotifications

Fetches all unread notifications for a student.

**Signature:**
```typescript
getStudentNotifications(
  studentId: string
): Promise<{ data: Notification[] | null; error: string | null }>
```

**Parameters:**
- `studentId` (string): UUID of the student

**Returns:**
- Success: `{ data: [Notification, ...], error: null }`
- No notifications: `{ data: [], error: null }`
- Error: `{ data: null, error: "Error message" }`

**Notification Structure:**
```typescript
{
  id: string;                 // UUID
  student_id: string;         // Foreign key
  bus_id: string;             // Foreign key
  notification_type: string;  // "DELAY", "UPDATE", "ALERT"
  message: string;            // Notification content
  is_read: boolean;           // false (only unread returned)
  created_at: string;         // ISO timestamp
}
```

**Example:**
```typescript
const { data: notifications, error } = await getStudentNotifications(studentId);

if (error) {
  console.error('Failed to fetch notifications:', error);
} else {
  console.log(`You have ${notifications.length} unread notifications`);
  notifications.forEach(notif => {
    console.log(`${notif.notification_type}: ${notif.message}`);
  });
}
```

**Ordering:** Most recent first (created_at DESC)

---

### markNotificationAsRead

Marks a notification as read.

**Signature:**
```typescript
markNotificationAsRead(
  notificationId: string
): Promise<{ error: string | null }>
```

**Parameters:**
- `notificationId` (string): UUID of the notification

**Returns:**
- Success: `{ error: null }`
- Failure: `{ error: "Error message" }`

**Example:**
```typescript
const { error } = await markNotificationAsRead(notificationId);

if (error) {
  console.error('Failed to mark as read:', error);
} else {
  console.log('Notification marked as read');
}
```

---

## Type Definitions (`types/index.ts`)

### Student
```typescript
interface Student {
  id: string;              // UUID
  usn: string;             // Unique
  email: string;           // Unique
  full_name: string;       // Display name
  created_at: string;      // ISO timestamp
}
```

### BusRoute
```typescript
interface BusRoute {
  id: string;              // UUID
  route_number: string;    // Unique
  route_name: string;      // Display name
  description: string;     // Route description
  total_stops: number;     // Stop count
}
```

### BusStop
```typescript
interface BusStop {
  id: string;              // UUID
  route_id: string;        // Foreign key
  stop_name: string;       // Stop name
  stop_order: number;      // Order (1-based)
  latitude: number;        // GPS latitude
  longitude: number;       // GPS longitude
}
```

### Bus
```typescript
interface Bus {
  id: string;              // UUID
  route_id: string;        // Foreign key
  bus_number: string;      // Unique identifier
  current_latitude: number;// Current GPS position
  current_longitude: number;
  current_stop_id: string | null;
  is_active: boolean;      // Operating status
  delay_minutes: number;   // Current delay
  last_updated: string;    // ISO timestamp
  created_at: string;      // ISO timestamp
}
```

### Notification
```typescript
interface Notification {
  id: string;              // UUID
  student_id: string;      // Foreign key
  bus_id: string;          // Foreign key
  notification_type: string; // DELAY, UPDATE, ALERT
  message: string;         // Content
  is_read: boolean;        // Read status
  created_at: string;      // ISO timestamp
}
```

### StudentRoutePreference
```typescript
interface StudentRoutePreference {
  id: string;              // UUID
  student_id: string;      // Foreign key
  bus_id: string;          // Foreign key
  selected_stop_id: string;// Foreign key
  created_at: string;      // ISO timestamp
}
```

---

## Error Handling Pattern

All API functions follow this pattern:

**Success:**
```typescript
{ data: <result>, error: null }
```

**Failure:**
```typescript
{ data: null, error: "<error message>" }
```

**Usage:**
```typescript
const { data, error } = await apiFunction();

if (error) {
  // Handle error
  console.error(error);
} else {
  // Use data
  console.log(data);
}
```

---

## Real-time Features

### Auto-refresh Pattern
```typescript
// Refresh every 5 seconds
useEffect(() => {
  const interval = setInterval(async () => {
    const { data } = await getStudentNotifications(studentId);
    setNotifications(data || []);
  }, 5000);

  return () => clearInterval(interval);
}, [studentId]);
```

---

## Calculations

### ETA Calculation
```typescript
// In BusTracking.tsx
const calculateETA = (bus: Bus, selectedStop: BusStop | undefined) => {
  if (!selectedStop) return 'N/A';

  // Euclidean distance
  const distance = Math.sqrt(
    Math.pow(bus.current_latitude - selectedStop.latitude, 2) +
    Math.pow(bus.current_longitude - selectedStop.longitude, 2)
  );

  // Convert degrees to km and estimate time
  const estimatedMinutes = Math.ceil(distance * 111 * 0.5);

  // Add delay
  return estimatedMinutes + bus.delay_minutes;
};
```

---

## Database Queries

Common SQL operations (for reference):

```sql
-- Get all buses for a route with delay
SELECT * FROM buses
WHERE route_id = $1 AND is_active = true
ORDER BY delay_minutes DESC;

-- Get student's unread notifications
SELECT * FROM notifications
WHERE student_id = $1 AND is_read = false
ORDER BY created_at DESC;

-- Update bus location
UPDATE buses
SET current_latitude = $1, current_longitude = $2, last_updated = now()
WHERE id = $3;

-- Get student preference details
SELECT sr.*, b.bus_number, bs.stop_name
FROM student_route_preferences sr
JOIN buses b ON sr.bus_id = b.id
JOIN bus_stops bs ON sr.selected_stop_id = bs.id
WHERE sr.student_id = $1;
```

---

## Best Practices

1. **Always handle errors:**
   ```typescript
   if (error) {
     setError(error);
     return;
   }
   ```

2. **Use try-catch for multiple operations:**
   ```typescript
   try {
     const { data: routes } = await getBusRoutes();
     const { data: stops } = await getBusStops(routeId);
   } catch (err) {
     setError('Operation failed');
   }
   ```

3. **Cache results when appropriate:**
   ```typescript
   const [routesCache, setRoutesCache] = useState<BusRoute[] | null>(null);

   if (routesCache) {
     return routesCache;
   }
   ```

4. **Validate input before API calls:**
   ```typescript
   if (!email || !password) {
     setError('Please fill all fields');
     return;
   }
   ```

---

## Troubleshooting

**"Invalid USN or password"**
- Verify USN exists in database
- Check password is correct
- Ensure account was created

**"Failed to fetch routes"**
- Check internet connection
- Verify Supabase connection
- Check browser console for errors

**"Booking failed"**
- Verify busId and stopId are valid
- Check student is authenticated
- Verify stop belongs to bus route

**No notifications appearing**
- Check database has notifications for student
- Verify notifications have is_read = false
- Check auto-refresh interval is running
