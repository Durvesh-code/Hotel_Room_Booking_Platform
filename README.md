# 🏨 Hotel Booking System

A full-stack Hotel Booking web application built with **Node.js**, **Express**, **MySQL**, and **EJS**. This system allows users to search for hotels, view room details, and make reservations with email confirmations.

![Project Status](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

---

## 🚀 Features

* **User Authentication**: Secure Login & Registration with password hashing (bcrypt).
* **Hotel Management**: Browse hotels with images, ratings, and location.
* **Search Functionality**: Search hotels by name or city.
* **Room Booking**: Real-time availability checks to prevent double-booking.
* **Dashboard**: "My Bookings" section for users to view history.
* **Email Notifications**: Automated booking confirmations via Brevo SMTP.
* **Admin/Database**: Relational database design with Foreign Keys and Cascade Deletes.

---

## 🛠️ Tech Stack

* **Backend**: Node.js, Express.js
* **Database**: MySQL (using `mysql2` with Connection Pooling)
* **Frontend**: EJS Templating, CSS3
* **Authentication**: Express-Session, BcryptJS
* **Email Service**: Nodemailer (SMTP)

---

## ⚙️ Installation & Setup

Follow these steps to get the project running on your local machine.

### 1. Prerequisites
Make sure you have the following installed:
* [Node.js](https://nodejs.org/) (v14 or higher)
* [MySQL Server](https://dev.mysql.com/downloads/installer/) & Workbench

### 2. Clone the Repository
```bash
git clone [https://github.com/Durvesh-code/Hotel_Room_Booking_Platform.git](https://github.com/Durvesh-code/Hotel_Room_Booking_Platform.git)
cd Hotel-Booking-System


🔐 Configuration (Environment Variables)
Important: This project uses environment variables for security. You must create a .env file in the root directory.

1. Create a file named .env in the project root.
2. Copy and paste the following code into it, replacing the values with your own:
```
# Server Configuration
PORT=3000
SESSION_SECRET=your_secret_key_here

# Database Configuration (MySQL)
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=hotel_booking
DB_PORT=3306

# Email Configuration (Brevo/SMTP)
EMAIL_HOST=smtp-relay.brevo.com
EMAIL_PORT=587
EMAIL_USER=your_brevo_login_email
EMAIL_PASS=your_brevo_smtp_key
```
