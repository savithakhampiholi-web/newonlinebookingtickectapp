# Full Stack Online Movie Ticket Booking System

Production-style movie booking platform built with:
- ReactJS (Vite) frontend
- Spring Boot backend
- MySQL database
- JWT authentication
- Admin panel, seat locking, and booking flow

## Project Structure

```text
Ticketbookingapp/
|-- onlinebookingticketapp/          # Spring Boot backend
|   |-- src/main/java/com/moviebooking
|   |   |-- controller
|   |   |-- service
|   |   |-- repository
|   |   |-- entity
|   |   |-- dto
|   |   |-- config
|   |   |-- security
|   |-- src/main/resources/application.properties
|
|-- ticketbookingappin-online/       # React frontend
|   |-- src
|   |   |-- components
|   |   |-- pages
|   |   |-- admin
|   |   |-- services
|   |   |-- App.jsx
|   |   |-- main.jsx
|
|-- database/
|   |-- moviebooking.sql
```

## Features

### User
- Register/Login with JWT
- Redirect to `/home` after login
- View movies, posters, theaters, show timings
- Current location map with Google Maps embed
- Search movies and filter by city
- Seat selection with booked seat blocking
- Dummy Razorpay payment page
- Booking confirmation and My Bookings page

### Admin
- Admin login: `/admin/login`
- Dashboard: `/admin/dashboard`
- Add/Update/Delete movies
- Add theaters and show timings
- View users and bookings

### Backend
- Layered architecture
- REST APIs
- JWT security
- Seat availability logic with pessimistic lock (double-booking prevention)

## API Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Movies
- `GET /api/movies`
- `GET /api/movies/{id}`
- `POST /api/movies` (Admin)
- `PUT /api/movies/{id}` (Admin)
- `DELETE /api/movies/{id}` (Admin)

### Theaters
- `GET /api/theaters`
- `POST /api/theaters` (Admin)

### Shows
- `GET /api/shows`
- `GET /api/shows/{id}`
- `POST /api/shows` (Admin)

### Bookings
- `POST /api/bookings`
- `GET /api/bookings/user/{id}`

### Admin
- `GET /api/admin/users`
- `GET /api/admin/bookings`

## Setup Instructions

## 1) Database Setup (MySQL)
1. Create DB and tables:
   - Run [`database/moviebooking.sql`](/c:/Ticketbookingapp/database/moviebooking.sql)
2. Default admin:
   - Email: `admin@moviebooking.com`
   - Password: `Admin@123`

## 2) Backend Setup (Spring Boot)
1. Go to backend folder:
   - `cd onlinebookingticketapp`
2. Set DB env vars (recommended):
   - `set DB_USERNAME=your_mysql_username`
   - `set DB_PASSWORD=your_mysql_password`
   - Optional: `set DB_URL=jdbc:mysql://localhost:3306/moviebooking?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC`
3. Run app:
   - `mvn spring-boot:run`
4. Backend base URL:
   - `http://localhost:8080/api`

## 3) Frontend Setup (React)
1. Go to frontend folder:
   - `cd ticketbookingappin-online`
2. Install dependencies:
   - `npm install`
3. (Optional) Create `.env` for Google Maps:
   - `VITE_GOOGLE_MAPS_KEY=your_google_maps_api_key`
4. Run app:
   - `npm run dev`
5. Open:
   - `http://localhost:5173`

## React Routes
- `/` -> Landing Page
- `/login` -> User Login
- `/register` -> User Register
- `/home` -> Movie Listing
- `/movie/:id` -> Movie Details
- `/booking/:id` -> Seat Booking
- `/payment` -> Razorpay Payment
- `/my-bookings` -> User Bookings
- `/booking-success` -> Confirmation

Admin routes:
- `/admin/login`
- `/admin/dashboard`
- `/admin/movies`
- `/admin/theaters`
- `/admin/bookings`
- `/admin/users`

## Notes
- Razorpay is integrated in dummy mode for local demo.
- Spring Boot seed data creates default movies/theaters/shows if empty.
- Seat booking is protected against race conditions using DB lock on show row.
