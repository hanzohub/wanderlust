# Travel Agency Website - Admin Guide

## Overview
This travel agency website includes a fully functional admin portal for managing tours and bookings, along with a customer-facing website for browsing and booking tours.

## Features

### 1. Public Features (Customer Side)
- **Home Page**: Hero section with featured tours, customer testimonials, and call-to-action
- **Tour Browse & Search**: Customers can search tours by destination, price range, duration
- **Tour Details**: Full tour information with amenities, itinerary, and customer reviews
- **Booking System**: Real-time booking with traveler count and special requests
- **Blog Section**: Travel tips and guides
- **Contact Page**: Contact form and live chat support links
- **Destination Showcase**: Featured destinations with detailed information
- **Customer Reviews**: Real testimonials and ratings from past travelers

### 2. Admin Portal Features
- **Admin Login/Signup**: Secure authentication for admins and travel agents
- **Admin Dashboard**: Overview of key metrics (total tours, bookings, pending/confirmed)
- **Tour Management**:
  - View all tours in a table format
  - Create new tours with full details
  - Edit existing tour information
  - Delete tours
  - Track tour categories, pricing, and capacity

- **Booking Management**:
  - View all customer bookings
  - See booking details (customer info, tour info, number of travelers)
  - Update booking status (pending → confirmed)
  - Cancel bookings
  - Delete bookings from the system
  - Real-time booking status tracking

- **Admin Navigation**: Easy access to all features from persistent navigation

## How to Access

### Admin Portal
1. Navigate to `/admin/login`
2. If you don't have an account, go to `/admin/signup`
3. Create an account with role as "Admin" or "Travel Agent"
4. After login, you'll see the admin dashboard

### Default Credentials
You can create your own admin account by signing up at `/admin/signup`

## Tour Management

### Creating a New Tour
1. From the admin dashboard, click "Create New Tour"
2. Fill in the tour details:
   - **Title**: Tour name
   - **Destination**: Where the tour is located
   - **Description**: Detailed tour description
   - **Category**: Beach, Mountain, Cultural, Adventure, or City
   - **Price Per Person**: Cost per traveler
   - **Duration**: Number of days
   - **Max Participants**: Maximum travelers per tour
   - **Image URL**: Path to tour image
   - **Start/End Dates**: Tour dates
   - **Amenities**: Comma-separated list of included amenities
3. Click "Create Tour"

### Editing a Tour
1. Go to "Manage Tours" from the dashboard
2. Find the tour you want to edit
3. Click "Edit" button
4. Update the information
5. Click "Update Tour"

### Deleting a Tour
1. Go to "Manage Tours"
2. Click "Delete" button next to the tour
3. Confirm the deletion

## Booking Management

### Viewing Bookings
1. From the admin dashboard, click "View Bookings"
2. See all customer bookings in a table format
3. Table shows:
   - Tour name
   - Customer name and email
   - Number of travelers
   - Total price
   - Booking status
   - Booking date

### Managing a Booking
1. Click "View" on any booking to see full details
2. On the booking detail page, you can:
   - See full customer and tour information
   - Confirm pending bookings
   - Cancel bookings if needed
   - Delete bookings from the system

### Booking Statuses
- **Pending**: New booking awaiting confirmation
- **Confirmed**: Booking has been confirmed
- **Cancelled**: Booking has been cancelled

## Customer Booking Process

### From Customer Side
1. Browse tours using the search and filters on `/tours`
2. Click on a tour to view details
3. Use the booking card to:
   - Select travel date
   - Choose number of travelers
   - Add special requests
   - See calculated total price
4. Click "Book Now" to submit the booking
5. Booking appears in admin system as "Pending"

## Database Schema

### Tours Table
- `id`: Unique identifier
- `title`: Tour name
- `description`: Detailed description
- `destination`: Location
- `category`: Tour type
- `price_per_person`: Cost per traveler
- `duration_days`: Length in days
- `max_participants`: Maximum capacity
- `image_url`: Image path
- `start_date`: Tour start date
- `end_date`: Tour end date
- `amenities`: JSON array of amenities
- `itinerary`: JSON array of daily activities
- `created_by`: Admin who created the tour
- `created_at`: Creation timestamp
- `updated_at`: Last update timestamp

### Bookings Table
- `id`: Unique identifier
- `tour_id`: Referenced tour
- `user_id`: Customer/traveler
- `num_travelers`: Number of people
- `total_price`: Total booking price
- `special_requests`: Customer notes
- `status`: pending/confirmed/cancelled
- `booking_date`: When booking was made
- `updated_at`: Last status update

### Profiles Table
- `id`: User identifier
- `email`: User email
- `full_name`: User full name
- `role`: admin/agent/customer
- `updated_at`: Last update timestamp

## Tips for Admin Users

1. **Keep Pricing Updated**: Regularly review and update tour prices to stay competitive
2. **Manage Capacity**: Monitor max participants to ensure quality experiences
3. **Respond to Bookings**: Check the bookings page regularly and confirm pending bookings
4. **Update Dates**: Keep start and end dates current for accurate tour scheduling
5. **Rich Descriptions**: Use detailed descriptions to help customers understand what to expect
6. **Amenities List**: Keep the amenities list complete and accurate

## Troubleshooting

### Can't log in?
- Make sure you created an account at `/admin/signup`
- Check that you selected "Admin" or "Travel Agent" role during signup
- Verify your email and password are correct

### Tour not showing up?
- Make sure you clicked "Create Tour" (not just filled the form)
- Check that all required fields are filled
- The tour will appear in the Manage Tours list after creation

### Booking disappeared?
- Check the booking status might have changed
- The "Delete" action permanently removes bookings
- Consider using "Cancel" instead to keep booking history

## Security Notes

- Admin credentials are authenticated through Supabase
- Passwords are securely hashed
- All admin actions are tied to user accounts
- Bookings are linked to customer profiles
- Row Level Security is enabled on all database tables

## Next Steps

1. Log in to the admin portal
2. Create a few sample tours
3. Test the customer booking flow
4. Manage the bookings from the admin portal
5. Customize the website content as needed
