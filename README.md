# Blog Project

A full-stack Blog application built with **MERN stack (MongoDB, Express, React, Node.js)**. Users can register, login, create, edit, and delete blog posts. Admin users have additional privileges to manage all users and posts.

---

## **Table of Contents**

- [Features](#features)  
- [Technologies Used](#technologies-used)  
- [Installation](#installation)  
- [Environment Variables](#environment-variables)  
- [Usage](#usage)  
- [Folder Structure](#folder-structure)  
- [Contributing](#contributing)  
- [License](#license)  

---

## **Features**

- User authentication with **JWT**  
- Passwords hashed using **bcrypt**  
- Admin dashboard for managing users and posts  
- Create, edit, delete blog posts  
- Frontend built with **React** and **Axios**  
- Backend API with **Express** and **MongoDB**  

---

## **Technologies Used**

- **Frontend:** React, Axios, Tailwind CSS (or your preferred styling)  
- **Backend:** Node.js, Express.js  
- **Database:** MongoDB / Mongoose  
- **Authentication:** JWT, bcrypt  
- **Dev Tools:** VS Code, Postman, Nodemon  

---

## **Installation**

1. **Clone the repository**

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
cd backend
npm install
cd ../frontend
npm install
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
