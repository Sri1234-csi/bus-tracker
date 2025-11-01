# Quick Start Guide

## Getting Started with Bus Tracking System

### Prerequisites
- Node.js 16+
- npm or yarn
- A modern web browser

### Initial Setup (Already Done!)

The system is pre-configured with:
- Supabase database with complete schema
- Demo data (4 routes, 28 stops, 5 buses)
- Authentication system
- All required dependencies

### Running the Application

1. **Development Mode**
   ```bash
   npm run dev
   ```
   Opens at `http://localhost:5173`

2. **Build for Production**
   ```bash
   npm run build
   ```

3. **Preview Production Build**
   ```bash
   npm run preview
   ```

## Test the System Immediately

### Option 1: Demo Login (Fastest - 1 Click!)
1. **Go to Login page**
2. **Click "Demo Login (DEMO001)"** button
   - Instantly logged in with demo account
   - **USN**: DEMO001
   - **Password**: Demo123456
3. **You'll see 4 available bus routes**

### Option 2: Create Your Own Test Account
1. **Go to Login page**
2. **Click "Create New Account"**
3. **Use any test data:**
   - USN: `TEST001`
   - Name: `John Doe`
   - Email: `test@college.edu`
   - Password: `Test123`
4. **Login with your new credentials**

### Then Track a Bus
1. **Click any route**
2. **Select a bus** (multiple buses available)
3. **Choose your destination stop**
4. **View real-time ETA**
5. **Confirm booking**

### Demo Bus Routes
- **R101** - North Campus to City Center (8 stops)
- **R102** - South Campus Express (6 stops)
- **R103** - Downtown Shuttle (10 stops)
- **R104** - Airport Connection (5 stops)

### Demo Buses
- **BUS-101-A** - On Route R101 (No delay)
- **BUS-101-B** - On Route R101 (5 min delay)
- **BUS-102-A** - On Route R102 (No delay)
- **BUS-103-A** - On Route R103 (10 min delay)
- **BUS-104-A** - On Route R104 (No delay)

## Key Features to Explore

### 1. Authentication
- Register with USN
- Login with credentials
- View logout functionality
- Test forgot password flow

### 2. Route Selection
- Browse all routes
- View route details and stops
- See available buses per route

### 3. Live Tracking
- Select a bus
- Choose destination stop
- View real-time GPS coordinates
- See estimated arrival time
- Monitor delay alerts

### 4. Notifications
- Bell icon shows unread notifications
- Delay alerts appear automatically
- Mark notifications as read

## File Organization

```
src/
├── pages/           # Main UI components
├── lib/             # API and auth functions
├── types/           # TypeScript interfaces
├── App.tsx          # Main routing
└── index.css        # Global styles
```

## Database Access

To manually check the database:
1. Go to your Supabase dashboard
2. Navigate to SQL Editor
3. Run queries on the tables:
   - `students` - User accounts
   - `bus_routes` - Available routes
   - `bus_stops` - Route stops
   - `buses` - Bus information
   - `notifications` - System notifications

## Customization Tips

### Add More Demo Routes
Edit the seed migration (`.supabase/migrations/002_seed_demo_data.sql`) to add:
- New routes
- More stops
- Additional buses

### Modify Styling
- Change colors in component files (hex codes in gradients)
- Update Tailwind config in `tailwind.config.js`
- Add custom CSS in `src/index.css`

### Update Bus Delay Status
In Supabase, update the `buses` table:
```sql
UPDATE buses SET delay_minutes = 15 WHERE bus_number = 'BUS-101-A';
```

## Troubleshooting

### Port Already in Use
If port 5173 is taken:
```bash
npm run dev -- --port 3000
```

### Build Fails
Run these commands:
```bash
npm install
npm run build
```

### Authentication Issues
Clear browser storage and try again:
1. Open DevTools (F12)
2. Go to Application tab
3. Clear Local Storage
4. Refresh the page

### Real-time Updates Not Working
The app auto-refreshes every 5 seconds. If data doesn't update:
1. Manually refresh the page (F5)
2. Check Supabase connection in `.env`
3. Verify browser console for errors (F12)

## Next Steps

1. **Customize Demo Data**: Add your actual bus routes and stops
2. **Configure Routes**: Edit bus stops with real GPS coordinates
3. **Deploy**: Push to production using Vercel, Netlify, or similar
4. **Monitor**: Set up real-time bus tracking backend
5. **Extend**: Add more features like maps, schedules, etc.

## Support Resources

- **React Docs**: https://react.dev
- **Supabase Docs**: https://supabase.com/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **TypeScript**: https://www.typescriptlang.org/docs/

## Production Checklist

Before going live:
- [ ] Update environment variables for production
- [ ] Customize demo data with real routes
- [ ] Test all authentication flows
- [ ] Verify RLS policies
- [ ] Test on mobile devices
- [ ] Set up error monitoring
- [ ] Configure backups
- [ ] Add SSL certificate
- [ ] Set up CDN
- [ ] Configure custom domain
