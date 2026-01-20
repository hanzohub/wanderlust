# Travel Agency Website - Testing Guide

## Testing Checklist

### 1. Admin Portal Setup

#### Step 1: Create Admin Account
- [ ] Navigate to `/admin/signup`
- [ ] Fill in:
  - Full Name: Your name
  - Email: your-admin@email.com
  - Password: Strong password
  - Role: Admin
- [ ] Click "Create Account"
- [ ] Should redirect to login page after success
- [ ] Check email for verification (if configured)

#### Step 2: Admin Login
- [ ] Go to `/admin/login`
- [ ] Enter your email and password
- [ ] Should redirect to `/admin/dashboard`
- [ ] Dashboard shows stats: Total Tours, Total Bookings, Pending Bookings, Confirmed Bookings

### 2. Tour Management Testing

#### Create a New Tour
- [ ] Click "Create New Tour" from dashboard
- [ ] Fill in form:
  - Title: "Test Tour - Paris Adventure"
  - Destination: "Paris, France"
  - Description: "Experience the magic of Paris..."
  - Category: "Cultural"
  - Price: "1500"
  - Duration: "5"
  - Max Participants: "20"
  - Image URL: "/eiffel-tower-paris-cityscape.jpg"
  - Start Date: Pick a future date
  - End Date: 5 days later
  - Amenities: "Hotel, Museum Access, Guided Tours"
- [ ] Click "Create Tour"
- [ ] Should redirect to tours list
- [ ] New tour appears in the table

#### View Tours List
- [ ] Go to `/admin/tours`
- [ ] Should see table with all tours
- [ ] Columns: Title, Destination, Price, Duration, Capacity, Actions
- [ ] Can see "Edit" and "Delete" buttons for each tour

#### Edit a Tour
- [ ] Click "Edit" on any tour
- [ ] Change the price to "1600"
- [ ] Update description
- [ ] Click "Update Tour"
- [ ] Should redirect to tours list
- [ ] Updated price should reflect

#### Delete a Tour
- [ ] Click "Delete" on a test tour
- [ ] Confirm deletion when prompted
- [ ] Tour should disappear from list

### 3. Public Tour Browsing

#### Browse Tours Page
- [ ] Navigate to `/tours`
- [ ] Should see all tours in a grid
- [ ] Each card shows: Image, Title, Destination, Price, Duration

#### Search and Filter
- [ ] Try search box: Type "Paris"
  - [ ] Should filter to show Paris tour only
- [ ] Filter by Destination:
  - [ ] Select "Asia"
  - [ ] Should show Asia tours
- [ ] Filter by Price:
  - [ ] Select "Budget" (Under $1,000)
  - [ ] Should show only affordable tours
- [ ] Filter by Duration:
  - [ ] Select "Medium" (6-10 days)
  - [ ] Should show matching duration
- [ ] Reset filters button:
  - [ ] Click "Reset Filters"
  - [ ] All tours should show again

#### View Tour Details
- [ ] Click on any tour card
- [ ] Should go to `/tours/[id]` detail page
- [ ] Page shows:
  - [ ] Large tour image
  - [ ] Tour title
  - [ ] Full description
  - [ ] Amenities list
  - [ ] Tour details (destination, duration, price)
  - [ ] Booking card on the right

### 4. Booking System Testing

#### Make a Booking (Customer Side)
- [ ] On tour detail page, use the booking card:
  - [ ] Select a travel date
  - [ ] Select number of travelers (2)
  - [ ] Add a special request (optional)
  - [ ] See total price calculate: $3,000 (2 × $1,500)
- [ ] Click "Book Now"
- [ ] Should see success message: "Your booking has been created"
- [ ] Log out or use a different browser to simulate customer

#### Check Booking in Admin
- [ ] Go to `/admin/bookings`
- [ ] Should see your booking in the table
- [ ] Shows: Tour name, Customer, Travelers, Total, Status (Pending)
- [ ] Click "View" to see booking details

#### Update Booking Status
- [ ] On booking detail page, click "Confirm Booking"
- [ ] Status should change from "Pending" to "Confirmed"
- [ ] Can now click "Cancel Booking" if needed

### 5. Authentication Testing

#### Login Persistence
- [ ] Log in to admin portal
- [ ] Refresh the page
- [ ] Should stay logged in
- [ ] Close tab and reopen admin dashboard
- [ ] Should redirect to login (session might be expired)

#### Role-Based Access
- [ ] Log in as Admin
- [ ] Can access `/admin/dashboard`, `/admin/tours`, `/admin/bookings`
- [ ] Log out
- [ ] Try to access `/admin/dashboard` without login
- [ ] Should redirect to `/admin/login`

#### Logout
- [ ] Click "Logout" in admin navigation
- [ ] Should redirect to home page
- [ ] Try accessing admin pages
- [ ] Should redirect to login

### 6. Database Verification

#### Tours Table
- [ ] Go to admin portal
- [ ] View all tours
- [ ] Should see created tours in list
- [ ] Data matches what you entered

#### Bookings Table
- [ ] Make a booking from customer side
- [ ] Go to admin bookings
- [ ] New booking should appear
- [ ] All booking details preserved

#### Profiles Table
- [ ] Admin signup created a profile
- [ ] Profile should have: email, full_name, role

### 7. Search Functionality

#### Search by Destination
- [ ] On tours page, type "Bali" in search
- [ ] Results should filter to show Bali tour
- [ ] Clear and type "Egypt"
- [ ] Should show Egypt tour

#### Search by Price
- [ ] Filter: Price Range → Luxury ($2,500+)
- [ ] Should show expensive tours
- [ ] Filter: Price Range → Budget (Under $1,000)
- [ ] Should show cheap tours

#### Combined Filters
- [ ] Select: Destination "Asia" AND Price "Budget"
- [ ] Should show only Asia tours under $1,000
- [ ] Works correctly with multiple filters

### 8. Mobile Responsiveness

#### Mobile View
- [ ] Open browser dev tools (F12)
- [ ] Set to mobile view (375px width)
- [ ] Test navigation (should collapse to mobile menu)
- [ ] Test tour grid (should be 1 column on mobile)
- [ ] Test booking card (should be full width)
- [ ] Test admin dashboard (tables should be scrollable)

### 9. Error Handling

#### Invalid Inputs
- [ ] Try creating a tour without filling required fields
- [ ] Should show validation errors
- [ ] Try booking without selecting a date
- [ ] Should show error message

#### Not Found
- [ ] Try accessing `/tours/invalid-id`
- [ ] Should show tour not found message
- [ ] Try accessing non-existent admin booking
- [ ] Should show booking not found

### 10. Performance

#### Page Load
- [ ] Tours page loads with all tours visible
- [ ] Should load in reasonable time (< 3 seconds)
- [ ] Filters update instantly
- [ ] No noticeable lag

#### Admin Dashboard
- [ ] Dashboard loads stats
- [ ] Stats should be accurate
- [ ] Responsive when updating bookings

## Test Scenarios

### Scenario 1: Complete Booking Flow
1. Create a tour as admin
2. Browse to tour as customer
3. Book the tour with 3 travelers
4. Verify booking appears in admin
5. Confirm booking status
6. Check booking details

### Scenario 2: Multiple Filters
1. Go to tours page
2. Apply price filter → "Budget"
3. Apply destination filter → "Asia"
4. Apply duration filter → "Short"
5. Verify results show only matching tours
6. Reset and verify all tours show again

### Scenario 3: Admin Workflow
1. Sign up as admin
2. Create 3 new tours
3. View all tours
4. Edit one tour's price
5. Delete one tour
6. Receive a booking from customer
7. View and confirm booking

### Scenario 4: Edge Cases
1. Create tour with max participants = 5
2. Try booking with 10 travelers
3. Try updating booking status from cancelled to confirmed
4. Try searching with special characters
5. Try filtering with no results

## Expected Results

✅ All features working correctly
✅ Database properly storing data
✅ Authentication secure and working
✅ Search filtering functional
✅ Bookings manageable from admin
✅ UI responsive on mobile
✅ Error messages helpful and clear
✅ Performance acceptable

## Known Limitations

- Email verification not set up (optional feature)
- Payment processing not implemented (use as bookings pipeline)
- Real-time notifications not configured (batch updates work)
- Bulk operations not available (manage individually)
- Advanced reporting not included (data available for export)

## Troubleshooting During Testing

### Tour Not Showing After Creation
- Refresh the page
- Check admin/tours page
- Verify tour was saved (check for success message)

### Booking Not Appearing
- Make sure you're logged in as customer
- Check admin/bookings with correct filters
- Verify database has booking data

### Filter Not Working
- Refresh the page
- Clear browser cache
- Try resetting filters and reapplying

### Login Not Working
- Verify email and password correct
- Check account created successfully
- Try incognito window (clear session)

## Success Indicators

✅ Admin can create, read, update, delete tours
✅ Customer can search and filter tours
✅ Booking system captures all required data
✅ Bookings persist in database
✅ Admin can manage booking status
✅ Authentication protects admin routes
✅ All data validates correctly
✅ UI responsive and user-friendly

You're all set to test your travel agency website! 🧪
