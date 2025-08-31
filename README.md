# MongoEase - Inventory Management System

A full-stack inventory management application built with React, Node.js, Express, and MongoDB.

## Features

- ✅ **Product Management**: Add, view, and manage products
- ✅ **Real-time Dashboard**: View inventory statistics and low stock alerts
- ✅ **MongoDB Integration**: Persistent data storage with Mongoose ODM
- ✅ **Modern UI**: Built with React, TypeScript, and Tailwind CSS
- ✅ **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for fast development
- Tailwind CSS for styling
- Shadcn/ui components
- React Hook Form for form handling
- Axios for API calls

### Backend
- Node.js with Express
- MongoDB with Mongoose ODM
- CORS enabled for frontend integration
- Environment variable configuration

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

### 1. Clone and Setup
```bash
git clone <repository-url>
cd mongo-ease-main
```

### 2. Install Dependencies
```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

### 3. Configure Environment
```bash
# Copy environment example
cp server/env.example server/.env

# Edit server/.env with your MongoDB connection string
MONGODB_URI=mongodb://localhost:27017/mongo-ease
PORT=5000
```

### 4. Start MongoDB
Make sure MongoDB is running on your system:
```bash
# On Windows (if installed as a service)
# MongoDB should start automatically

# On macOS/Linux
mongod
```

### 5. Run the Application
```bash
# Option 1: Run both frontend and backend simultaneously
npm run dev:full

# Option 2: Run separately
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/products` | Create a new product |
| `GET` | `/api/products` | Fetch all products |
| `GET` | `/health` | Health check |

## Project Structure

```
mongo-ease-main/
├── src/                    # Frontend source code
│   ├── components/        # React components
│   ├── pages/            # Page components
│   ├── services/         # API services
│   ├── types/            # TypeScript interfaces
│   └── ...
├── server/                # Backend server
│   ├── models/           # Mongoose models
│   ├── server.js         # Express server
│   └── ...
├── package.json           # Frontend dependencies
└── server/package.json    # Backend dependencies
```

## Usage

### Adding Products
1. Navigate to the Dashboard
2. Fill out the "Add New Product" form
3. Enter product name, price, and quantity
4. Click "Add Product"
5. The product will be saved to MongoDB and appear in the table

### Viewing Products
- All products are displayed in a table on the dashboard
- Products are sorted by creation date (newest first)
- Low stock alerts are shown for products with quantity < 5

## Development

### Frontend Development
```bash
npm run dev          # Start Vite dev server
npm run build        # Build for production
npm run lint         # Run ESLint
```

### Backend Development
```bash
cd server
npm run dev          # Start with nodemon (auto-restart)
npm start            # Start production server
```

### Database
The application uses MongoDB with Mongoose. Make sure you have:
- MongoDB running locally on port 27017, or
- A MongoDB Atlas connection string in your `.env` file

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check your connection string in `.env`
   - Verify network access if using MongoDB Atlas

2. **Port Already in Use**
   - Change the port in `server/.env`
   - Kill processes using the default port

3. **CORS Issues**
   - Backend is configured to allow all origins in development
   - Check that the frontend is making requests to the correct backend URL

### Debug Mode
Enable debug logging by setting environment variables:
```bash
DEBUG=* npm run server
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE). 