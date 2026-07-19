💬 WhatsApp Clone

A modern real-time messaging web application inspired by WhatsApp, built using React.js and Firebase. This project demonstrates real-time communication, cloud authentication, file storage, responsive UI, and modern frontend architecture.


🌐 Live Demo

🚀 Try it here: https://clone-8cb92.web.app

📖 Overview

This project recreates the core experience of WhatsApp Web while showcasing modern web development practices.

Users can securely sign in with Google, manage their profile, add contacts, exchange messages in real time, upload profile pictures, view online/offline status, and enjoy a clean responsive interface with dark mode support.

The project was built to strengthen concepts such as:

Real-Time Databases

Authentication

Cloud Storage

React State Management

Routing

Responsive UI

Firebase Services

✨ Features

🔐 Authentication

Google Sign-In Authentication

Secure Protected Routes

Persistent Login Sessions

Automatic User Registration

💬 Real-Time Messaging

Instant message delivery

Real-time Firestore listeners

Automatic chat scrolling

Enter-to-send support

Chronological message ordering

Individual conversations for every pair of users

👤 User Profiles

Edit display name

Update status

Upload profile picture

Firebase Storage integration

Profile picture synchronization

👥 Contact Management

Add contacts using email

Remove contacts

Contact search

Personal contact list

🟢 Presence System

Online indicator

Last seen timestamp

Automatic online/offline updates

🗑 Message Management

Delete for Me

Delete for Everyone

Right-click context menu

🎨 User Experience

Dark Mode

Responsive Design

Loading States

Empty States

Clean WhatsApp-inspired Interface

🛠 Tech Stack

Frontend

React.js

Tailwind CSS

React Router

Context API

Lucide React

Backend & Cloud

Firebase Authentication

Cloud Firestore

Firebase Storage

Deployment

Firebase Hosting

📸 Screenshots

Add screenshots of the following pages for the best GitHub presentation:

Login Page

Home Screen

Chat Window

Profile Page

Dark Mode

Mobile View

🧠 How It Works

Authentication

Users authenticate using Google Sign-In. New users are automatically added to Firestore after their first login.

Contacts

Each user maintains their own contact list, allowing a personalized messaging experience instead of displaying every registered user.

Chat System

Every conversation uses a deterministic Chat ID generated from the two user IDs, ensuring both users always access the same conversation without creating duplicate chat rooms.

Real-Time Updates

Messages are synchronized instantly using Firestore's real-time listeners, allowing seamless communication without refreshing the page.

Presence

Users automatically appear online while logged in, and their last seen timestamp is updated when they leave.

🚀 Getting Started

Clone the Repository

git clone https://github.com/your-username/whatsapp-clone.git

Navigate into the Project

cd whatsapp-clone

Install Dependencies

npm install

Start Development Server

npm run dev

🔥 Firebase Configuration

Create a Firebase project and enable:

Authentication (Google Provider)

Cloud Firestore

Firebase Storage

Firebase Hosting

Create a .env file and add your Firebase credentials.

VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=

📂 Project Structure

src/
│
├── components/
├── context/
├── pages/
├── firebase/
├── assets/
├── App.jsx
└── main.jsx

🎯 Learning Outcomes

This project helped strengthen my understanding of:

React Hooks

Context API

Component Architecture

Firebase Authentication

Cloud Firestore

Firebase Storage

Real-Time Applications

Protected Routes

State Management

Responsive UI Design

📈 Future Improvements

Read Receipts

Typing Indicator

Image & File Sharing

Voice Messages

Group Chats

Message Reactions

Push Notifications

End-to-End Encryption

Video & Audio Calling

🤝 Contributing

Contributions, suggestions, and feedback are always welcome.

If you have ideas for improving this project, feel free to fork the repository and submit a pull request.

📜 License

This project is created for educational and portfolio purposes.

⭐ Support

If you found this project helpful or interesting, consider giving it a ⭐ on GitHub.

It motivates me to build more exciting projects and continue learning!

👨‍💻 Developer

Ayush Singh

Building modern web applications with React, Firebase, and JavaScript while continuously exploring full-stack development.
