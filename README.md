# Blinkit Clone - Full Stack E-Commerce Platform 🚀

A comprehensive, full-stack grocery delivery platform built to replicate the core functionalities of Blinkit (formerly Grofers). This project features a robust **React + TailwindCSS** frontend, a scalable **Node.js + Express** backend, a **MongoDB** cloud database, and a React Native **Expo** mobile app architecture.

---

## 🌟 Features

### 🛒 Frontend (Web)
*   **Modern UI/UX:** Built with React, Vite, and TailwindCSS to closely match Blinkit's premium aesthetics.
*   **Authentication:** Secure JWT-based user login and registration.
*   **Dynamic Categories:** Filter products seamlessly by categories fetched directly from the database.
*   **Search Engine:** Real-time search bar to find products quickly.
*   **Shopping Cart:** Add, remove, and manage cart items using Redux Toolkit.
*   **Checkout & Payments:** Fully integrated Stripe checkout logic alongside Cash on Delivery options.
*   **Profile & Order History:** Users can view their past orders with live status tracking.
*   **Admin Dashboard:** A dedicated `/admin` route for store owners to add products directly to MongoDB and upload images via Cloudinary.

### ⚙️ Backend (API)
*   **RESTful API:** Built with Node.js and Express.
*   **Database:** MongoDB Atlas integration using Mongoose for scalable data storage.
*   **Security:** Helmet, CORS, and bcryptjs for secure password hashing.
*   **Cloud Storage:** Integrated Cloudinary for seamless product image uploads via Multer.
*   **Authentication:** JWT-based route protection.

### 📱 Mobile App (React Native/Expo)
*   **Cross-Platform:** A foundational Expo app configured to connect to the backend.
*   **Native UI:** Features a native home screen grid that dynamically renders products.

---

## 🚀 Getting Started

### Prerequisites
*   [Node.js](https://nodejs.org/) (v16+)
*   [MongoDB Atlas Account](https://www.mongodb.com/cloud/atlas)
*   [Cloudinary Account](https://cloudinary.com/) (Optional, for image uploads)
*   [Stripe Account](https://stripe.com/) (Optional, for online payments)

### 1. Clone the repository
```bash
git clone https://github.com/codersenthil/bringit.git
cd bringit
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` directory and add your keys:
```env
PORT=8082
FRONTEND_URL=http://localhost:5173
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
STRIPE_SECRET_KEY=your_stripe_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
```
Start the backend server:
```bash
npm start
```
*(The backend will run on `http://localhost:8082`)*

### 3. Web Frontend Setup
Open a new terminal window:
```bash
cd web
npm install
npm run dev
```
*(The frontend will run on `http://localhost:5173`)*

### 4. Mobile App Setup (Expo)
Open a new terminal window:
```bash
cd mobile
npm install
npx expo start
```
*(Use the Expo Go app on your phone to scan the QR code and test on a real device)*

---

## 🛠️ Tech Stack

*   **Frontend:** React 18, Vite, TailwindCSS, Redux Toolkit, React Router DOM, React Icons.
*   **Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, Cloudinary.
*   **Mobile:** React Native, Expo.

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Connect with Me

Developed by **Senthil**
- [LinkedIn](https://www.linkedin.com/in/codersenthil/)
- [Instagram](https://instagram.com/senthil_114)
- [WhatsApp](https://wa.me/6388264030)
- Email: [thesenthil0114@gmail.com](mailto:thesenthil0114@gmail.com)
