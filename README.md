# URL Shortener Backend

A RESTful URL Shortener backend application built using Node.js, Express.js, and MongoDB. It provides user authentication, URL shortening, link redirection, click tracking, and analytics.

## Features

- User Registration and Login
- Password Hashing using bcrypt
- JWT Authentication
- Forgot Password and Reset Password
- Email Integration using Brevo
- Generate Short URLs using Nano ID
- Store Original and Short URLs in MongoDB
- Fetch User-specific URLs
- Redirect Short URLs to Original URLs
- Track Total Clicks
- Store Click History with Timestamps
- Protected API Routes
- URL Analytics

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- Nano ID
- Brevo
- dotenv
- CORS

## Project Structure

```text
urlShortener_be/
│
├── controllers/
│   ├── user.controller.js
│   └── url.controller.js
│
├── database/
│   └── db.config.js
│
├── middleware/
│   └── verifyToken.js
│
├── models/
│   ├── user.Schema.js
│   └── url.Schema.js
│
├── routes/
│   ├── user.router.js
│   └── url.router.js
│
├── services/
│   └── email.services.js
│
├── .env
├── .gitignore
├── index.js
└── package.json
```

## Installation

1. Clone the repository.
2. Navigate to the backend project folder.
3. Install the dependencies:

```bash
npm install
```

4. Create a `.env` file and configure the required environment variables:

```env
PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
BREVO_API_KEY=your_brevo_api_key
BREVO_SENDER_EMAIL=your_verified_sender_email
```

5. Start the development server:

```bash
npm start
```

## API Features

### Authentication
- Register a new user
- Login with email and password
- Generate JWT tokens
- Request password reset through email
- Reset password using a secure token

### URL Management
- Create shortened URLs
- Generate unique short codes
- Fetch all URLs belonging to the authenticated user
- Redirect short URLs to original URLs
- Track URL clicks and click history

### Analytics
- Total URLs created
- Total clicks
- Individual URL click statistics
- Click history tracking

## Authentication

Protected routes use JWT authentication.

Include the token in the request header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Security

- Passwords are securely hashed using bcrypt.
- JWT is used for authentication.
- Protected routes verify user identity.
- Sensitive credentials are stored in environment variables.
- Password reset tokens have an expiration time.

## Developer

Developed as a MERN Stack project to practice backend development, REST API creation, authentication, MongoDB integration, and URL analytics.
