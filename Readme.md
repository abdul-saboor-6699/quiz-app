# 🧠 MCQ Quiz App

A full-stack multiple-choice quiz application built with **Node.js**, **Express**, **MongoDB (Mongoose)**, and vanilla **HTML/CSS/JS**.

---

## 📁 Project Structure

```
Quiz-app/
├── client/                  # Frontend (static files)
│   ├── index.html           # Home page
│   ├── quiz.html            # Take a quiz
│   ├── result.html          # View past results
│   ├── admin.html           # Admin panel (add content)
│   ├── script.js            # Shared JS utilities
│   └── style.css            # Global styles
│
└── server/                  # Backend (Node.js + Express)
    ├── engine/
    │   └── quizEngine.js    # Quiz logic (shuffle, evaluate)
    ├── routes/
    │   ├── subjects.routes.js
    │   ├── chapters.routes.js
    │   ├── mcqs.routes.js
    │   └── results.routes.js
    ├── src/
    │   ├── db/
    │   │   └── db.js        # MongoDB connection
    │   ├── models/
    │   │   ├── subject.model.js
    │   │   ├── chapter.model.js
    │   │   ├── mcq.model.js
    │   │   └── testResult.model.js
    │   └── index.js         # Main server entry point
    ├── package.json
    └── package-lock.json
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [MongoDB](https://www.mongodb.com/) running locally on default port `27017`

### Installation & Run

```bash
# 1. Navigate to the server folder
cd Quiz-app/server

# 2. Install dependencies
npm install

# 3. Start the server (production)
npm start

# OR start with auto-reload (development)
npm run dev
```

The app will be available at: **http://localhost:5000**

---

## 🌐 Pages

| URL | Description |
|-----|-------------|
| `http://localhost:5000/` | Home page |
| `http://localhost:5000/admin.html` | Admin panel — add subjects, chapters, MCQs |
| `http://localhost:5000/quiz.html` | Take a quiz |
| `http://localhost:5000/result.html` | View quiz history |

---

## 🛠️ API Endpoints

Base URL: `http://localhost:5000/api`

### Subjects
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/subjects` | Get all subjects |
| `POST` | `/subjects` | Create a subject `{ name }` |
| `DELETE` | `/subjects/:id` | Delete a subject |

### Chapters
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/chapters` | Get all chapters (optional `?subject=`) |
| `POST` | `/chapters` | Create a chapter `{ name, subject }` |
| `DELETE` | `/chapters/:id` | Delete a chapter |

### MCQs
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/mcqs` | Get all MCQs (optional `?chapter=` or `?subject=`) |
| `POST` | `/mcqs` | Create an MCQ `{ chapter, question, options[], answer }` |
| `DELETE` | `/mcqs/:id` | Delete an MCQ |

### Results
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/results` | Get all quiz results |
| `POST` | `/results` | Save a result `{ username, subject, chapter, score, total }` |

---

## ✨ Features

- 📚 Manage **subjects**, **chapters**, and **MCQs** from a premium Admin Panel
- ❓ Take quizzes with randomized question order and shuffled options
- 📊 View quiz history with scores and dates
- 🎨 Clean, responsive UI with dark-themed admin panel
- 🔧 RESTful API backend with MongoDB persistence

---

## 🧰 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js, Express 5 |
| Database | MongoDB + Mongoose |
| Dev Tools | Nodemon |

---

## 📄 License

MIT — free to use and modify.
