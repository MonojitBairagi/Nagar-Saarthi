# Nagar-Saarthi
Nagar Sathi Grievance Redressal System

A modern web-based Grievance Redressal System built with MERN stack (MongoDB, Express, React, Node.js), featuring role-based access, ticketing, email notifications, PDF reports, and OTP-based authentication.

Features
User Features

Register and verify account using OTP sent via email

Login and logout functionality

Forgot and reset password flow

View and manage personal tickets

Staff Features

View assigned tickets

Update ticket status (OPEN / IN PROGRESS / RESOLVED)

Admin Features

Register new admin users with avatar upload

View all users

View all tickets and assigned tickets

Generate monthly complaint analysis

Download ticket analysis as PDF

Receive notifications for key actions

General Features

Email notifications for registration, password recovery, and ticket updates

Secure password hashing with bcrypt

File uploads handled via Cloudinary

Real-time toast notifications in frontend

Role-based rendering of UI components

Light/Dark theme support

Tech Stack

Frontend: React.js, Redux Toolkit, React Router, Toastify

Backend: Node.js, Express.js, MongoDB, Mongoose

Authentication: JWT, Cookies, OTP

Cloud Storage: Cloudinary for avatars and file uploads

PDF Generation: PDFKit

Email: NodeMailer for notifications