# FeemaFoods — Pizza Delivery & Inventory Management System (Level 3)

A production-grade MERN stack pizza delivery platform featuring user/admin role-based authentication, a 4-step custom pizza builder, real-time order tracking, and automated inventory management.
Demo: http://localhost:5173/login

## Tech Stack
* **Frontend:** React (Vite), Tailwind CSS, React Router, Axios, Lucide Icons, Recharts
* **Backend:** Express.js, Node.js, MongoDB Atlas, Mongoose
* **Security & Auth:** JSON Web Tokens (JWT), BcryptJS, Role-Based Access Control
* **Services:** Nodemailer (Email notifications), Node-Cron (Automated low-stock alerts)

## Key Features
* Customer Authentication & Forgot Password Reset Flow
* 4-Step Interactive Custom Pizza Builder (Base, Sauce, Cheese, Veggies)
* Order Review Summary Step & Simulated Razorpay Payment Processing
* Live Order Tracking with Automatic Polling (Every 5 seconds)
* Protected Admin Portal with Recharts Analytics & Manual Inventory Adjustments
* Automated Stock Decrement on Order Placement & Email Alerts for Low Stock

## Setup Instructions
1. Open a terminal in `/server`, install dependencies (`npm install`), and start the backend (`npm run dev`).
2. Create a `.env` file inside `/server` with `MONGO_URI`, `JWT_SECRET`, `EMAIL_USER`, and `EMAIL_PASS`.
3. Open a second terminal in `/client`, install dependencies (`npm install`), and start the frontend (`npm run dev`).

## Contact
* **Author:** Fatima Qureshi
* **Email:** fema.qureshi@gmail.com
