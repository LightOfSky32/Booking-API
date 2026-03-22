# Booking API 
A simple REST API for managing service bookings, built with Node.js, Express, and MongoDB. It demonstrate basic authentication operations using Node.js, Express.js, jsonwebtoken, bycrypt.js and MongoDB as well as morgan and nodemon. 

## Postman documentation url

```
  https://documenter.getpostman.com/view/49958636/2sBXijJXMG

```

## The features of this api:
  
    The features include the ability to: 

- User registration and login with JWT authentication
- Create, view, and manage bookings
- Duplicate booking prevention (same service + time slot)
- Input validation with Zod
- Role-based access (user / admin)
- Paginated booking results

## Tech Stack 
- **Runtime:** Node.js
- **Framework:** Express
- **Database:** MongoDB (Mongoose)
- **Auth:** JSON Web Tokens (JWT)
- **Validation:** Zod
- **Logging:** Morgan



## How to run the project/ setup

**Prerequisites**
- Node.js v18+
- A MongoDB database (local or MongoDB Atlas)

### A. Download the project file or clone it:

to clone use 

```
   git clone <insert this repoistory-link from the green code button>
   cd booking-api
```

### B. Install the dependencies:

just open a terminal and run 

``` 
npm install 
```

### C. Create a .env file in the main folder:
Copy the example env file and fill in your values

it should contain a db link from mongodb and a jwt secret key as well as the following variables below,  the names should be exactly as they are in the env example file or below
example:

```
   MONGO_URI==your mongodb-url
   PORT=your port number
   JWT_SECRET=your jwt secret code 
```

   | Variable | Description |
   |---|---|
   | `PORT` | Port the server runs on  |
   | `MONGO_URI` | Your MongoDB connection string |
   | `JWT_SECRET` | A long, random secret string for signing tokens |

### D. Start the server 

use 

```
# Development (with auto-reload)
  npm run dev

# Production
   npm start
```


### E to close the server

use ctrl + C

---
 
## API Endpoints
 
### Auth
 
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register a new user |
| POST | `/api/auth/login` | Public | Login and receive a JWT |
| GET | `/api/auth/me` | Private | Get current user profile |
 
### Bookings
 
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/booking` | Private | Create a new booking |
| GET | `/api/booking` | Private | Get your bookings (paginated) |
| GET | `/api/booking/:id` | Private | Get a single booking |
| GET | `/api/booking/admin/all` | Admin only | Get all bookings across all users |
 
### Authentication
 
Protected routes require a Bearer token in the `Authorization` header:
 
```
Authorization: Bearer <your_token>
```
 
---
 
## Request & Response Examples
 
### Register
**POST** `/api/auth/register`
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secret123"
}
```
 
### Login
**POST** `/api/auth/login`
```json
{
  "email": "john@example.com",
  "password": "secret123"
}
```
 
### Create Booking
**POST** `/api/booking`
```json
{
  "name": "John Doe",
  "service": "Haircut",
  "dateTime": "2026-04-01T10:00:00.000Z"
}
```
 
> `dateTime` must be a valid ISO 8601 string and must be in the future.
 
### Paginate Bookings
**GET** `/api/booking?page=1`
 
---

## my folder structure
```
Booking-api
|___src
|   |
|   |__config/
|   |  |__db.js
|   |__controllers/
|   |  |__auth.controller.js
|   |  |__booking.controller.js
|   |__middleware/
|   |  |__authMiddleware.js
|   |  |__errorHandler.js
|   |__models/
|   |  |__user.model.js
|   |  |__booking.model.js
|   |___routes/
|   |   |__auth.routes.js
|   |   |__booking.routes.js
|   |___validators/
|      |__booking.validator.js
|___.env.example
|___.gitignore
|___package.json
|___package-lock.json
|___server.js
|___README.md

```
