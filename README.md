# 💰 PennyWise

**PennyWise** is a full-stack personal finance management application built using the **MERN Stack**. It enables users to efficiently manage their finances by tracking income and expenses, setting category-wise budgets, visualizing spending through interactive charts, and maintaining a personal give-and-take ledger with friends and family—all from a modern, responsive dashboard.

---

# ✨ Features

## 🔐 Authentication & Profile

* Secure JWT-based authentication
* Password hashing with bcrypt
* User registration and login
* Profile management

  * Update name
  * Update email
  * Change password
* Rate-limited authentication endpoints for enhanced security

---

## 💵 Transaction Management

* Add income and expense transactions
* Edit existing transactions
* Delete transactions
* Fixed expense categories:

  * Food
  * Travel
  * Rent
  * Shopping
  * Utilities
  * Entertainment
  * Healthcare
  * Transportation
  * Bills
  * Miscellaneous
* Optional notes for every transaction
* Filter transactions by:

  * Type (Income/Expense)
  * Category
  * Date range

---

## 📊 Dashboard & Analytics

* Total balance overview
* Total income summary
* Total expense summary
* Live savings rate indicator
* Recent transactions widget
* Spending by category (Pie Chart)
* Monthly income vs. expense trend (Bar Chart)
* Server-side analytics powered by MongoDB Aggregation Pipelines

---

## 🎯 Budget Management

* Set monthly budgets by category
* Track spending against budgets
* Visual progress indicators
* Over-budget alerts
* Monthly budget overview
* Total budgeted amount
* Total spent amount
* Categories tracked

---

## 🤝 Ledger (Give & Take Tracker)

* Record money lent to others
* Record money borrowed from others
* Track balances for each contact
* Mark transactions as settled
* Net balance overview
* Outstanding amount summary

---

## 📄 Reports

* Generate monthly expense reports
* Download reports in PDF format

---

## 🧮 Calculator

* Built-in calculator widget
* Available on:

  * Dashboard
  * Ledger

---

## 🎨 User Interface

* Fully responsive design
* Mobile-friendly layout
* Tablet support
* Desktop support
* Modern UI with Tailwind CSS
* Smooth animations
* Interactive hover effects
* Landing page with feature highlights
* Product walkthrough section

---

# 🛠️ Tech Stack

## Frontend

* React (Vite)
* Tailwind CSS
* React Router
* Axios
* Recharts
* Lucide React

---

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcrypt.js
* PDFKit
* Helmet
* express-rate-limit

---

## Database & Deployment

* MongoDB Atlas
* Render (Backend)
* Vercel (Frontend)

---

# 🔒 Security

* JWT Authentication
* Password Hashing (bcrypt)
* Protected Routes
* Helmet Security Headers
* Rate Limiting
* Environment Variables

---

# 👨‍💻 Author

**Dhruv Rathore**

**Email:** [dhruvrathore034@gmail.com](mailto:dhruvrathore034@gmail.com)

**Contact:** +91 8319456636

**LinkedIn:** https://linkedin.com/in/dhruv-rathore

**Link:** https://finance-tracker-six-ivory.vercel.app
