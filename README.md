# AI Coding Platform

A full-stack web application for an AI-powered coding platform built with React and Node.js.

## Project Structure

```
├── client/          # Frontend React application with Vite
├── server/          # Backend Node.js/Express API
│   ├── controllers/ # Request handlers
│   ├── models/      # Database schemas
│   ├── routes/      # API routes
│   ├── middleware/  # Authentication and other middleware
│   └── db/          # Database configuration
└── package.json     # Project dependencies
```

## Technologies Used

- **Frontend**: React, Vite, ESLint
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Authentication**: JWT with authMiddleware

## Getting Started

### Client Setup
```bash
cd client
npm install
npm run dev
```

### Server Setup
```bash
cd server
npm install
npm start
```

## Features

- User authentication with JWT
- Question management (CRUD operations)
- Protected routes with authentication middleware
- RESTful API design
- Real-time question updates

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user

### Questions
- `GET /questions/all` - Get all questions
- `POST /questions/add` - Add new question
- `PUT /questions/update/:id` - Update question
- `DELETE /questions/delete/:id` - Delete question

## License

MIT
