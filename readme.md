# 📝 Simple Node.js To-Do API (HTTP Module)

## 📌 Overview

This project is a basic To-Do List API built using Node.js **without Express.js**.
It uses the built-in `http` module to handle requests and perform CRUD operations on a simple array.

---

## 🚀 Features

* Get all tasks
* Add a new task
* Delete a task
* Basic routing using HTTP module
* JSON request handling (manual)

---

## 🛠️ Tech Stack

* Node.js
* HTTP module (core)

---

## 📂 Project Structure

```
project/
│── server.js   # Main server file
│── README.md   # Documentation
```

---

## ▶️ How to Run

### 1. Clone the repository

```
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

### 2. Run the server

```
node server.js
```

### 3. Open in browser / Postman

```
http://localhost:4000
```

---

## 📡 API Endpoints

### 🔵 Get All Todos

* **URL:** `/todos`
* **Method:** `GET`

**Response:**

```
sayan das,oracle,software dev
```

---

### 🟢 Add Todo

* **URL:** `/todos`
* **Method:** `POST`

**Request Body:**

```json
{
  "item": "Learn Node.js"
}
```

**Response:**

```
Added successfully
```

---

### 🔴 Delete Todo

* **URL:** `/todos`
* **Method:** `DELETE`

**Request Body:**

```json
{
  "item": "oracle"
}
```

---

## ⚠️ Limitations

* No unique ID system (uses array index)
* No proper JSON responses
* No validation for invalid input
* DELETE does not send response properly
* Uses plain text instead of JSON
* Not scalable for production use

---

## 🔧 Future Improvements

* Add unique ID for each task
* Convert responses to JSON format
* Use Express.js for better routing
* Add error handling & validation
* Implement PUT (update) API
* Connect with database (MongoDB)

---

## 📚 Learning Outcome

* Understanding how HTTP servers work internally
* Handling request streams (`data`, `end`)
* Manual routing without frameworks

---

## 👨‍💻 Author

Sayan Das
