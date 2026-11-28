# Black Oak Society

> **Crafted for the Extraordinary.**

Black Oak Society is a full-stack MERN e-commerce application built as
my flagship portfolio project. The goal of this project is to
demonstrate practical full-stack development skills by implementing
authentication, product management, shopping workflow, payment
integration, image management, and a responsive user experience.

> **Status:** Active Development

------------------------------------------------------------------------

# Live Demo

**Frontend:** https://black-oak-society.vercel.app
 

------------------------------------------------------------------------

# Tech Stack

## Frontend

-   React
-   Vite
-   React Router
-   Tailwind CSS
-   Axios
-   Lucide React
-   Swiper.js
-   GSAP (where implemented)

## Backend

-   Node.js
-   Express.js
-   MongoDB
-   Mongoose

## Authentication

-   JWT Access Token
-   JWT Refresh Token
-   HTTP Only Cookies
-   Role Based Access Control (RBAC)

## Storage

-   Cloudinary

## Payments

-   Razorpay

## Deployment

-   Frontend: Vercel
-   Backend: Render
-   Database: MongoDB Atlas

------------------------------------------------------------------------

# Features

## Authentication

-   User Registration with OTP
-   Email OTP Verification
-   Login & Logout
-   Forgot Password
-   Reset Password
-   Change Password
-   Refresh Token
-   Protected Routes

## Shopping

-   Product Listing
-   Product Details
-   Search
-   Featured Products
-   Categories
-   Brands
-   Wishlist
-   Cart
-   Checkout
-   Orders
-   Order Details

## Payments

-   Razorpay Integration
-   Payment Verification

## Admin

-   Product Management
-   Brand Management
-   Category Management
-   Order Management
-   Customer Management
-   Payment Management

------------------------------------------------------------------------

# Project Structure

``` text
Black-Oak-Society/
├── backend/
├── frontend/
└── README.md
```

------------------------------------------------------------------------

# Getting Started

## Clone Repository

``` bash
git clone https://github.com/ayushray198-coder/Black-Oak-Society.git
cd Black-Oak-Society
```

## Backend

``` bash
cd backend
npm install
npm run dev
```

## Frontend

``` bash
cd frontend
npm install
npm run dev
```

------------------------------------------------------------------------

# Environment Variables

Copy `backend/.env.example` to `backend/.env` and
`frontend/.env.example` to `frontend/.env`, then fill in the credentials.
Never commit either `.env` file. Set `VITE_API_BASE_URL` to the backend API
root (including `/api/v1`) for the environment you are running.

> Configure values such as MongoDB connection, JWT secrets, Cloudinary
> credentials, Razorpay keys, email configuration, and frontend/backend
> URLs according to your local or production environment.

------------------------------------------------------------------------


# Security

-   JWT Authentication
-   Refresh Tokens
-   HTTP Only Cookies
-   Password Hashing
-   Helmet
-   CORS
-   Protected Routes
-   Role Based Authorization

------------------------------------------------------------------------

# Deployment

  Service    Platform
  ---------- ---------------
  Frontend   Vercel
  Backend    Render
  Database   MongoDB Atlas

------------------------------------------------------------------------

# Author

**Ayush Kumar Rai**

GitHub: https://github.com/ayushray198-coder

------------------------------------------------------------------------

# License

This project is licensed under the MIT License.

------------------------------------------------------------------------

# Acknowledgements

Thanks to the open-source community and the developers behind React,
Express, MongoDB, Vite, Tailwind CSS, Cloudinary, Razorpay, and other
libraries used in this project.
