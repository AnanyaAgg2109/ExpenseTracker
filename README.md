# MERN Expense Tracker

A full-stack expense tracking application built with MongoDB, Express.js, React, and Node.js.

## Features

- 🔐 **User Authentication** - Register, login with JWT tokens
- 💰 **Income Management** - Track income sources with recurring options
- 💸 **Expense Management** - Detailed expense recording with categories
- 🎯 **Budget Management** - Set category-wise budget limits
- 📊 **Analytics & Visualization** - Spending trends with charts
- 🎯 **Savings Goals** - Track progress towards savings targets
- 💳 **Loan Tracking** - Manage loans with EMI calculations
- 📱 **Responsive Design** - Works on desktop and mobile

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing

### Frontend
- React 18
- Vite (build tool)
- React Router for navigation
- Recharts for data visualization
- Axios for API calls
- Local Storage for offline data

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd expense-tracker
   ```

2. **Setup Backend**
   ```bash
   cd server
   npm install
   cp .env.example .env
   ```
   
   Edit `.env` with your MongoDB URI and JWT secret:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/expense-tracker
   JWT_SECRET=your_super_secret_jwt_key
   ```

3. **Setup Frontend**
   ```bash
   cd ../client
   npm install
   ```

### Running the Application

1. **Start Backend Server**
   ```bash
   cd server
   npm run dev
   ```
   Server runs on http://localhost:5000

2. **Start Frontend (in new terminal)**
   ```bash
   cd client
   npm run dev
   ```
   Client runs on http://localhost:5173

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (protected)

### Income Management
- `POST /api/income` - Add income
- `GET /api/income` - Fetch user incomes
- `PUT /api/income/:id` - Update income
- `DELETE /api/income/:id` - Delete income

### Expense Management
- `POST /api/expense` - Add expense
- `GET /api/expense` - Fetch user expenses
- `PUT /api/expense/:id` - Update expense
- `DELETE /api/expense/:id` - Delete expense

### Budget Management
- `POST /api/budget` - Set/update budget limit
- `GET /api/budget` - Fetch user budgets
- `DELETE /api/budget/:id` - Delete budget

## Project Structure

```
expense-tracker/
├── server/              # Backend API
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Auth middleware
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── server.js        # Entry point
│   └── package.json
├── client/              # Frontend React app
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── contexts/    # React contexts
│   │   ├── hooks/       # Custom hooks
│   │   ├── pages/       # Page components
│   │   ├── utils/       # Utilities & API client
│   │   └── App.jsx      # Main App component
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Available Scripts

### Backend (server/)
- `npm start` - Production server
- `npm run dev` - Development with nodemon
- `npm test` - Run tests

### Frontend (client/)
- `npm run dev` - Development server
- `npm run build` - Production build
- `npm run preview` - Preview production build

## Environment Variables

### Server (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/expense-tracker
JWT_SECRET=your_jwt_secret_key_here
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.
