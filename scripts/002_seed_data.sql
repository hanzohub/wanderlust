-- Seed sample tours with data
INSERT INTO public.tours (
  title, description, destination, category, price_per_person, 
  duration_days, max_participants, image_url, start_date, end_date, amenities, itinerary
) VALUES
(
  'Bali Beach Paradise',
  'Experience the stunning beaches and cultural wonders of Bali. Includes yoga sessions, temple visits, and water sports.',
  'Bali, Indonesia',
  'beach',
  1299,
  7,
  30,
  '/beautiful-bali-beach-resort.jpg',
  '2026-03-15',
  '2026-03-22',
  '["Beach Access", "Yoga Classes", "Spa Treatments", "Temple Tours", "Water Sports"]'::jsonb,
  '[{"day": 1, "activity": "Arrival and beach relaxation"}, {"day": 2, "activity": "Temple tour"}, {"day": 3, "activity": "Water sports"}, {"day": 4, "activity": "Yoga and spa"}, {"day": 5, "activity": "Cultural exploration"}, {"day": 6, "activity": "Adventure activities"}, {"day": 7, "activity": "Departure"}]'::jsonb
),
(
  'Paris City of Lights',
  'Discover the romantic charm of Paris with guided tours of iconic landmarks, museums, and world-class cuisine.',
  'Paris, France',
  'cultural',
  1499,
  5,
  25,
  '/eiffel-tower-paris-cityscape.jpg',
  '2026-04-10',
  '2026-04-15',
  '["Museum Access", "Guided Tours", "Restaurant Reservations", "Seine River Cruise", "Night Tours"]'::jsonb,
  '[{"day": 1, "activity": "Eiffel Tower visit"}, {"day": 2, "activity": "Louvre Museum"}, {"day": 3, "activity": "Seine River Cruise"}, {"day": 4, "activity": "Versailles Palace"}, {"day": 5, "activity": "Last-minute shopping"}]'::jsonb
),
(
  'African Safari Adventure',
  'Wildlife safari experience in the heart of Africa. See the Big Five and explore pristine wilderness.',
  'Kenya, Africa',
  'adventure',
  2499,
  10,
  15,
  '/african-safari-with-elephants.jpg',
  '2026-02-15',
  '2026-02-25',
  '["Safari Vehicles", "Professional Guide", "Meals", "Lodge Accommodation", "Photography Equipment"]'::jsonb,
  '[{"day": 1, "activity": "Arrival and briefing"}, {"day": 2, "activity": "First safari"}, {"day": 3, "activity": "Wildlife tracking"}, {"day": 4, "activity": "Masai village visit"}, {"day": 5, "activity": "Photography session"}, {"day": 6, "activity": "Game drive"}, {"day": 7, "activity": "Hot air balloon ride"}, {"day": 8, "activity": "Cultural immersion"}, {"day": 9, "activity": "Final safari"}, {"day": 10, "activity": "Departure"}]'::jsonb
),
(
  'Egyptian Wonders',
  'Explore ancient Egypt with visits to the pyramids, Cairo Museum, and Nile River cruise.',
  'Egypt',
  'cultural',
  1199,
  6,
  20,
  '/egyptian-pyramids-at-sunset.jpg',
  '2026-03-01',
  '2026-03-07',
  '["Pyramid Tours", "Museum Access", "Nile Cruise", "Camel Rides", "Local Guide"]'::jsonb,
  '[{"day": 1, "activity": "Cairo arrival"}, {"day": 2, "activity": "Giza Pyramids tour"}, {"day": 3, "activity": "Cairo Museum"}, {"day": 4, "activity": "Sphinx visit"}, {"day": 5, "activity": "Nile River Cruise"}, {"day": 6, "activity": "Local markets"}]'::jsonb
),
(
  'Mount Fuji Trek',
  'Experience Japan''s iconic mountain with cultural immersion and stunning views of cherry blossoms.',
  'Japan',
  'mountain',
  899,
  4,
  20,
  '/mount-fuji-with-cherry-blossoms.jpg',
  '2026-04-01',
  '2026-04-05',
  '["Mountain Guide", "Traditional Lodging", "Meals", "Photography Tours", "Cultural Experience"]'::jsonb,
  '[{"day": 1, "activity": "Arrival and temple tour"}, {"day": 2, "activity": "Mountain trek"}, {"day": 3, "activity": "Summit attempt"}, {"day": 4, "activity": "Cherry blossom viewing"}]'::jsonb
),
(
  'Santorini Island Getaway',
  'Relax in Santorini with stunning sunsets, white-washed buildings, and delicious Mediterranean cuisine.',
  'Santorini, Greece',
  'beach',
  1599,
  5,
  20,
  '/santorini-blue-dome-churches.jpg',
  '2026-05-01',
  '2026-05-06',
  '["Hotel Accommodation", "Wine Tasting", "Beach Access", "Sailing Tours", "Local Restaurants"]'::jsonb,
  '[{"day": 1, "activity": "Island arrival and exploration"}, {"day": 2, "activity": "Wine tasting tour"}, {"day": 3, "activity": "Beach day and sailing"}, {"day": 4, "activity": "Sunset viewing"}, {"day": 5, "activity": "Local culture and cuisine"}]'::jsonb
);

-- Seed some reviews
INSERT INTO public.reviews (tour_id, user_id, rating, title, comment)
SELECT 
  t.id,
  p.id,
  5,
  'Amazing Experience!',
  'Had an incredible time exploring Bali. The guides were knowledgeable and the accommodations were perfect.'
FROM public.tours t, public.profiles p
WHERE t.title = 'Bali Beach Paradise' 
LIMIT 1;
