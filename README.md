# Supermarket Products CRUD

This is a full-stack Products CRUD application built with Node.js, Express, MongoDB, and Tailwind CSS.  
It allows users to create, read, update, and delete products with image upload.

---

## Technologies Used

Backend:
- Node.js
- Express
- MongoDB
- Mongoose
- Multer
- dotenv
- cors

Frontend:
- HTML
- Tailwind CSS (CDN)
- JavaScript (Fetch API)

---

## Installation & Setup

1. Install dependencies

npm install

2. Create a .env file in the root folder:

MONGO_URI=your_mongodb_connection_string  
PORT=5000

3. Add to .gitignore:

node_modules/  
.env

4. Start MongoDB, then run:

node index.js

Server runs on:
http://localhost:3000

---

## API Endpoints

GET /api/products  
GET /api/products/:id  
POST /api/products  
PUT /api/products/:id  
DELETE /api/products/:id  

---

## Image Upload

Images are stored in:

/uploads

They are served using:

app.use("/uploads", express.static("uploads"));

http://localhost:3000/uploads/filename.jpg

---

## Frontend

Open index.html in the browser.  
Make sure the backend server is running.

---

## Postman

- postman_collection.json included  
- Screenshots saved in /screenshots  

---

## Figma Design

Figma Link:
https://www.figma.com/design/vp9Ip4RoDbG2NnUcFgDlBq/Untitled?node-id=0-1&p=f&t=mhp5Pa6shtAJeK2s-0

