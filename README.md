# 🛍️ Glass Store – Modern Full-Stack E-Commerce Platform

A fully customizable, glassmorphism-themed e-commerce and company website built with React, Node.js, Express, and MongoDB.  
Manage everything from a powerful admin panel: products, orders, tickets, users, site content, theme styling, header/footer, payment gateways (Zarinpal & PayPal), and more. Supports Persian (Farsi) and English languages.

---

## ✨ Features

### 🛒 Store & Product Management
- Product CRUD (title, description, price, images, stock, category, custom attributes)
- Dynamic product catalog with search
- Shopping cart (persisted in localStorage)
- Checkout with payment gateway selection

### 💳 Payment Gateways
- **Zarinpal** (Iranian gateway) – full integration with sandbox support
- **PayPal** – REST API integration (Client ID / Secret)
- Admin can enable/disable each gateway, edit merchant ID / API keys, toggle sandbox mode
- Manual order creation for users from admin panel

### 👤 User System
- Registration & Login with JWT authentication
- Admin credentials stored in `.env` (no database storage for admin)
- User profile with edit (name, email, phone)
- Order history and ticket list in user profile

### 🎫 Ticketing System
- Users can create support tickets
- Admin can reply and close tickets
- Expandable ticket view in both user and admin panels

### 🎨 Customizable Glassmorphism Theme
- Fully editable theme from admin panel:
  - Background color, glass blur, border radius, opacity, primary/secondary colors
  - Dark mode toggle
  - Live preview (changes apply instantly)
- Beautiful particle background, animated gradients, hover effects, framer-motion animations

### 📄 Dynamic Content Management
- Edit homepage sections: Hero, Features, Products showcase, Statistics
- Toggle each section on/off
- Edit About Us, Contact Info, Header links, Footer text/links
- Multi-language support (Farsi & English) with language switcher
- SEO meta tags (title, description)

### 📊 Admin Dashboard
- Stats: total revenue, orders count, users count, products count
- Recent orders list
- Manage products, orders, tickets, users
- Sidebar navigation with smooth animations

### 🌐 Responsive & Modern UI
- Glassmorphism cards with backdrop-filter
- Animated headers, footers, and page transitions (framer-motion)
- Mobile-friendly design

---

## 🧰 Tech Stack

**Frontend:**
- React 18 (Vite)
- React Router v6
- Axios
- Framer Motion (animations)
- CSS Variables & Glassmorphism

**Backend:**
- Node.js
- Express
- MongoDB + Mongoose
- JWT (jsonwebtoken)
- bcryptjs (password hashing)
- Multer (file upload)
- Zarinpal & PayPal SDKs

**Other:**
- dotenv (environment variables)
- Vite proxy for development

---