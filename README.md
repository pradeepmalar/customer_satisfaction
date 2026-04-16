# Customer Feedback Submitter

This repository contains a React frontend and a Spring Boot backend for submitting customer feedback.

## Project Structure

- `frontend/` - React app built with Vite (Single file component)
- `backend/` - Spring Boot backend with MySQL persistence (Single file service)

## Setup

### 1. Create a Blank Database

You just need an empty database named `feedback_db` in MySQL. Spring Boot will automatically construct the table schema for you on startup.

```sql
CREATE DATABASE feedback_db;
```

### 2. Configure the backend

Update `backend/src/main/resources/application.properties` if your MySQL credentials differ.

### 3. Start the backend

From `backend/`:

If you have Gradle installed globally:
```bash
gradle bootRun
```

Or you can run the `FeedbackApplication` using your IDE (e.g. IntelliJ).

### 4. Start the frontend

From `frontend/`:

```bash
npm install
npm run dev
```

### 5. Use the application

Open the browser at `http://localhost:5173` and submit feedback using the rating selector and comment field.

## API

- `POST /api/feedback`
  - Request body: `{ "rating": 1..5, "comment": "Your text" }`
  - Response: saved feedback record
