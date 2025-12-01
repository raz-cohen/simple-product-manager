# Product Catalog System

A full-stack product catalog application built with React and Node.js/Express.

## Features

- **Customer Catalog**: Browse products with search and pagination
- **Product Details**: View detailed information about each product
- **Admin Dashboard**: Manage products with full CRUD operations
- **Bulk Price Update**: Apply percentage discounts to multiple products at once

## Tech Stack

### Backend
- Node.js + Express
- TypeScript
- In-memory data store with Faker.js for seeding
- Zod for validation
- CORS enabled

### Frontend
- React 18 + TypeScript
- Vite for build tooling
- TanStack Query (React Query) for data fetching
- React Router for navigation
- React Hook Form for forms
- Tailwind CSS for styling
- Lucide React for icons

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm

### Installation

1. Install backend dependencies:
```bash
cd backend
npm install
```

2. Install frontend dependencies:
```bash
cd frontend
npm install
```

### Running the Application

1. Start the backend server (from the `backend` directory):
```bash
npm run dev
```
The backend will run on http://localhost:3000

2. Start the frontend server (from the `frontend` directory):
```bash
npm run dev
```
The frontend will run on http://localhost:5173

### API Endpoints

- `GET /api/products` - Get paginated list of products (supports `page`, `limit`, `search` query params)
- `GET /api/products/:id` - Get single product by ID
- `POST /api/products` - Create a new product
- `PUT /api/products/:id` - Update an existing product
- `DELETE /api/products/:id` - Delete a product
- `PUT /api/products/bulk-update-price` - Apply bulk discount to multiple products

### Routes

- `/` - Customer catalog (public)
- `/products/:id` - Product details (public)
- `/admin` - Admin dashboard (product management)

## Project Structure

```
.
├── backend/
│   ├── src/
│   │   ├── server.ts       # Express server setup
│   │   ├── routes.ts       # API route handlers
│   │   ├── store.ts        # In-memory data store
│   │   └── types.ts        # TypeScript interfaces
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Catalog.tsx
│   │   │   ├── ProductDetails.tsx
│   │   │   └── AdminDashboard.tsx
│   │   ├── api.ts          # API client & React Query hooks
│   │   ├── App.tsx         # Main app component
│   │   └── main.tsx        # Entry point
│   ├── package.json
│   └── tsconfig.json
│
└── README.md
```

## Development Notes

- The backend uses an in-memory store, so data resets on server restart
- 50 products are automatically seeded on server startup
- No authentication is implemented (as per requirements)

