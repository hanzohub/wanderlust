# Travel Agency Website - Setup Guide

## Quick Start

Your fully functional travel agency website has been created with:
- ✅ **Functional Booking System** - Customers can book tours with date selection and traveler count
- ✅ **Advanced Search** - Filter tours by destination, price, duration
- ✅ **Admin Portal** - Complete management of tours and bookings
- ✅ **User Authentication** - Secure login for admins and customers
- ✅ **Database Integration** - Supabase backend with real data persistence
- ✅ **SEO Friendly** - Structured pages with optimized metadata

## Directory Structure

```
app/
├── page.tsx                          # Home page
├── tours/
│   ├── page.tsx                      # Tour listings with search
│   └── [id]/page.tsx                 # Tour detail page
├── blog/page.tsx                     # Blog section
├── destinations/page.tsx             # Destinations showcase
├── contact/page.tsx                  # Contact page
├── admin/
│   ├── login/page.tsx               # Admin login
│   ├── signup/page.tsx              # Admin registration
│   ├── dashboard/page.tsx           # Admin dashboard
│   ├── tours/
│   │   ├── page.tsx                 # Tours management
│   │   ├── new/page.tsx             # Create tour
│   │   └── [id]/edit/page.tsx       # Edit tour
│   └── bookings/
│       ├── page.tsx                 # Bookings list
│       └── [id]/page.tsx            # Booking details

lib/
├── supabase/
│   ├── client.ts                    # Browser client
│   └── server.ts                    # Server client
└── actions/
    ├── tours.ts                     # Tour server actions
    └── bookings.ts                  # Booking server actions

components/
├── tour-grid.tsx                    # Dynamic tour listing
├── tour-filters.tsx                 # Search filters
├── booking-card.tsx                 # Booking form
├── admin/
│   ├── admin-nav.tsx                # Admin navigation
│   ├── admin-stats.tsx              # Dashboard stats
│   ├── tour-table.tsx               # Tours management table
│   └── booking-table.tsx            # Bookings management table
└── ... (other components)

scripts/
├── 001_create_tables.sql            # Database schema
└── 002_seed_data.sql                # Sample data
```

## Key Features Implemented

### 1. Public Website
- **Home Page**: Hero section with search, featured tours, testimonials
- **Tour Listing**: Fully functional search with filters
- **Tour Details**: Dynamic pages pulling from database
- **Booking Form**: Real-time booking with validation
- **Blog**: Travel tips and guides
- **Contact**: Contact form and support information

### 2. Admin Portal
- **Authentication**: Secure login/signup system
- **Tour CRUD**: Create, Read, Update, Delete tours
- **Booking Management**: View and manage all bookings
- **Status Updates**: Change booking status (pending/confirmed/cancelled)
- **Dashboard**: Key metrics and quick actions

### 3. Database
- **Tours Table**: All tour information
- **Bookings Table**: Customer bookings with status tracking
- **Profiles Table**: User accounts and roles
- **Reviews Table**: Customer testimonials
- **Contact Messages Table**: Support inquiries

## How to Use

### For Customers
1. Visit the home page
2. Browse tours using the search and filters
3. Click on a tour to see details
4. Use the booking form to book
5. Receive confirmation of your booking

### For Admins
1. Go to `/admin/signup` to create an account
2. Sign in at `/admin/login`
3. Manage tours and bookings from the dashboard
4. Create new tours with full details
5. Confirm or cancel customer bookings

## Booking System Details

### How Bookings Work
1. Customer selects a tour and clicks "Book Now"
2. Fills in travel date and number of travelers
3. Can add special requests
4. System calculates total price
5. Booking is created with "pending" status
6. Admin receives the booking in their dashboard
7. Admin can confirm or cancel the booking

### Booking Data Stored
- Tour ID
- Customer ID
- Number of travelers
- Total price
- Special requests
- Booking date
- Current status
- Last update timestamp

## Search System Details

### How Search Works
The tour search system allows filtering by:
- **Destination**: Search by city/region
- **Price Range**: Budget, Moderate, Luxury
- **Duration**: Short (1-5 days), Medium (6-10 days), Long (11+ days)
- **Keyword Search**: Search in title and description

### Real-Time Filtering
- All filters update the tour display instantly
- Filters work together (AND logic)
- "Reset Filters" button clears all selections

## Sample Data

The database is seeded with 5 sample tours:
1. **Bali Beach Paradise** - 7 days, $1,299
2. **Paris City of Lights** - 5 days, $1,499
3. **African Safari Adventure** - 10 days, $2,499
4. **Egyptian Wonders** - 6 days, $1,199
5. **Mount Fuji Trek** - 4 days, $899

You can add more tours through the admin portal.

## Authentication

### Admin Authentication
- Email/password based
- Roles: Admin, Agent, Customer
- Secure session management via Supabase
- JWT tokens for API authentication

### Role-Based Access
- **Admin**: Full access to tours and bookings management
- **Agent**: Can manage tours and bookings (same as admin)
- **Customer**: Can browse and book tours

## API Endpoints

### Tour Server Actions
- `getTours()` - Fetch all tours with optional filters
- `getTourById(id)` - Get single tour details
- `createTour(data)` - Create new tour
- `updateTour(id, data)` - Update tour
- `deleteTour(id)` - Delete tour
- `searchTours(query)` - Search tours by keyword

### Booking Server Actions
- `createBooking(data)` - Create new booking
- `getBookings(userId?)` - Fetch bookings
- `getBookingById(id)` - Get single booking
- `updateBooking(id, data)` - Update booking status
- `deleteBooking(id)` - Delete booking
- `confirmBooking(id)` - Confirm pending booking
- `cancelBooking(id)` - Cancel booking

## Customization

### Adding More Tours
1. Log in to admin portal
2. Click "Create New Tour"
3. Fill in all details
4. Upload image
5. Set pricing and availability

### Updating Tour Information
1. Go to "Manage Tours"
2. Click "Edit" on any tour
3. Update details
4. Save changes

### Customizing Prices
- Update "Price Per Person" for each tour
- Prices are stored in the database
- Update immediately takes effect

### Adding More Amenities
- Edit tour and add amenities in comma-separated format
- Displayed as features in tour details

## Deployment

To deploy this website:

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set Environment Variables**
   - All Supabase variables are already configured

3. **Deploy to Vercel**
   ```bash
   vercel deploy
   ```

## Support

For issues or questions:
- Check ADMIN_GUIDE.md for detailed admin features
- Review database schema in scripts/001_create_tables.sql
- Check component files for implementation details

## Next Steps

1. ✅ Create your admin account at `/admin/signup`
2. ✅ Log in and explore the admin dashboard
3. ✅ Create a new tour to test the system
4. ✅ Test customer booking flow
5. ✅ Customize the website with your branding
6. ✅ Add more tours and manage bookings
7. ✅ Deploy to production

## Technology Stack

- **Frontend**: Next.js 16, React 19, TailwindCSS
- **Backend**: Supabase (PostgreSQL), Server Actions
- **Authentication**: Supabase Auth
- **Database**: PostgreSQL with RLS
- **UI Components**: Shadcn/UI
- **Icons**: Lucide React

Your travel agency website is ready to use! 🎉
