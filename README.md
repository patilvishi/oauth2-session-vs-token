# 🔐 Spring Boot Auth Demo – JWT vs Session-Based Authentication

This project demonstrates two common authentication strategies using Spring Boot:

1. **JWT-Based Authentication (Stateless)**  
2. **Session-Based Authentication (Stateful)**  

Also includes a **React frontend** for the JWT-based flow.

---

## 🧱 Tech Stack

- 🔙 Spring Boot 2.7.x
- 🔐 Spring Security
- 🎯 JWT (Java Web Token)
- 🧠 In-memory authentication
- ⚛️ React (for JWT frontend)
- ⚙️ CORS configuration
- 📦 Maven

---

## 📁 Project Structure

```bash
.
├── backend
│   ├── jwt-auth           # JWT-based auth (stateless)
│   └── session-auth       # Session-based auth (stateful)
└── frontend
    └── react-app          # React app for JWT login + protected call
