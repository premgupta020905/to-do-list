# Todo List
A task management application built using React, Node.js, Express.js and MongoDB. It allows users to add tasks, update them, change their status and keep track of their daily work.

# Features
- Add new tasks
- View all tasks
- View a single task by ID
- Update task details
- Delete tasks
- Change task status (Pending / Completed)
- Search tasks by title
- Responsive user interface
- Store tasks in MongoDB

# Technologies Used

*Frontend*
- React.js
- Tailwind CSS
- Axios
- Vite

*Backend*
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST API
- CORS
- Dotenv

# Installation and Setup

1. Clone the Repository

```bash
git clone git@github.com:premgupta020905/to-do-list.git
cd Task-33
```

2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and add your MongoDB connection string:

```env
MONGO_URI=your_mongodb_connection_string
```

Start the backend server:

```bash
npm run dev
```

Backend runs at `http://localhost:8081`.

3. Frontend Setup

Open another terminal in the project folder and run:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

# API Endpoints

Base URL: `http://localhost:8081/api/tasks`

Method  Endpoint                Description 

POST    `/`                     Create a new task 
GET     `/`                     Get all tasks 
GET     `/:id`                  Get a task by ID 
PUT     `/:id`                  Update a task 
DELETE  `/:id`                  Delete a task 
PATCH   `/:id/status`           Update task status 
GET     `/search?search=React`  Search tasks by title 

# Task Data Structure

```json
{
  "title": "Learn React",
  "description": "Practice React development",
  "status": "pending"
}
```

Available status values:
- `pending`
- `completed`

# Database

MongoDB is used to store task information. Mongoose is used for database connection, schema definition and database operations.

# Error Handling

The API handles errors such as:
- Missing required fields
- Task not found
- Invalid task status
- Database errors

# Author
Prem Gupta