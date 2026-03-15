# 💬 WebChat Pro — Real-Time Chat Application

A full-stack real-time chat application built with **ReactJS**, **Redux**, **Node.js**, **Express.js**, **MongoDB**, and **WebSocket (Socket.IO)**.

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-18-339933?style=for-the-badge&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-6-47A248?style=for-the-badge&logo=mongodb)
![Socket.IO](https://img.shields.io/badge/Socket.IO-4-black?style=for-the-badge&logo=socket.io)

---

## ✨ Features

- 🔐 **JWT Authentication** — Secure register & login
- 💬 **Real-time Messaging** — Instant delivery via WebSocket
- 👥 **One-to-One Chat** — Private conversations
- 🟢 **Online/Offline Status** — Live user presence tracking
- 🔔 **Real-time Notifications** — Unread message badges
- 📜 **Chat History** — Messages persisted in MongoDB
- 🔍 **User Search** — Find and start conversations
- 😊 **Emoji Support** — Rich message experience
- 🌙 **Dark Theme UI** — Premium dark interface
- 📱 **Responsive Design** — Works on all screen sizes

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | ReactJS 18, Redux Toolkit, React Router v6 |
| Styling | CSS3 (custom dark theme) |
| Real-time | WebSocket via Socket.IO |
| Backend | Node.js, Express.js |
| Database | MongoDB with Mongoose ODM |
| Auth | JWT + bcrypt |
| HTTP Client | Axios |

---

## 📁 Project Structure

```
webchat-pro/
├── frontend/               # ReactJS application
│   ├── src/
│   │   ├── components/     # Chat, Auth, common UI components
│   │   ├── pages/          # Page-level components
│   │   ├── store/          # Redux Toolkit store + slices
│   │   ├── hooks/          # Custom React hooks
│   │   ├── utils/          # Helper functions, API, socket
│   │   └── styles/         # Global CSS
│   └── package.json
├── backend/                # Node.js + Express API
│   ├── routes/             # API route definitions
│   ├── controllers/        # Business logic
│   ├── models/             # Mongoose schemas
│   ├── middleware/         # Auth middleware
│   ├── config/             # DB config
│   └── server.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18
- MongoDB (local or Atlas)

### 1. Clone the repo
```bash
git clone https://github.com/ADITYACHANDEL10/webchat-pro.git
cd webchat-pro
```

### 2. Backend setup
```bash
cd backend
npm install
cp .env.example .env
# Fill in your .env values
npm run dev
```

### 3. Frontend setup
```bash
cd ../frontend
npm install
npm start
```

App → **http://localhost:3000** | API → **http://localhost:5000**

---

## 🔑 Demo Accounts

| Name | Email | Password |
|------|-------|----------|
| Aditya | aditya@webchat.com | aditya123 |
| Priya | priya@webchat.com | priya123 |
| Rahul | rahul@webchat.com | rahul123 |

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Get all users |
| GET | `/api/users/search?q=name` | Search users |

### Messages
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/messages/:userId` | Get conversation |
| POST | `/api/messages` | Send message |
| DELETE | `/api/messages/:id` | Delete message |

### Conversations
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/conversations` | Get all conversations |
| POST | `/api/conversations` | Create conversation |

---

## ⚡ WebSocket Events

| Event | Direction | Description |
|-------|-----------|-------------|
| `message:send` | Client → Server | Send new message |
| `message:receive` | Server → Client | Receive new message |
| `user:online` | Server → Client | User came online |
| `user:offline` | Server → Client | User went offline |
| `user:typing` | Client → Server | User is typing |
| `user:typing-stop` | Server → Client | User stopped typing |
| `notification:new` | Server → Client | New message notification |

---

## 👨‍💻 Author

**Aditya Pratap Singh Chandel**
- GitHub: [@ADITYACHANDEL10](https://github.com/ADITYACHANDEL10)
- LinkedIn: [aditya-chandel10](https://linkedin.com/in/aditya-chandel10)
- Email: adityasinghc515@gmail.com

---

## 📄 License

MIT License
