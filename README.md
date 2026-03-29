# DevPulse ⚡
> AI-Powered GitHub Developer Analyzer — Get an intelligent developer report card for any GitHub profile in seconds.
> ## 📸 Screenshots

### Home Page
![Home](screenshots/DP P1.png)

### Dashboard
![Dashboard](screenshots/DP P2.png)

### AI Report
![Report](screenshots/DP P3.png)

![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.5-6db33f?style=for-the-badge&logo=springboot)
![React](https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react)
![Groq AI](https://img.shields.io/badge/Groq-Llama%203.3%2070B-f55036?style=for-the-badge)

## 🚀 What is DevPulse?

DevPulse analyzes any GitHub developer profile using the GitHub REST API and generates an AI-powered developer report card using Groq's Llama 3.3 70B model. It provides insights into coding patterns, language usage, repository stats, and career fit suggestions.

## ✨ Features

- 🔍 **GitHub Profile Analysis** — Fetch repos, commits, stars, followers and language breakdown
- 🤖 **AI Report Generation** — Llama 3.3 70B generates developer score, career fit, strengths and improvements
- 📊 **Interactive Dashboard** — Visual stats with language bars and commit heatmap
- 💾 **Smart Caching** — Spring Cache prevents redundant GitHub API calls
- 🗄️ **Smart Storage** — AI reports saved to H2 database, GitHub profiles cached in memory via Spring Cache
- 🎨 **Premium Dark UI** — Built with React, TailwindCSS and Framer Motion

---

## 🛠️ Tech Stack

### Backend
| Technology | Purpose |
|---|---|
| Spring Boot 3.5 | REST API framework |
| Spring Data JPA | Database ORM |
| Spring WebClient | Async HTTP calls to GitHub API |
| Spring Cache | API response caching |
| H2 Database | Stores AI generated reports
| Groq API (Llama 3.3 70B) | AI report generation |
| Lombok | Boilerplate reduction |

### Frontend
| Technology | Purpose |
|---|---|
| React.js 18 | UI framework |
| TailwindCSS | Styling |
| Framer Motion | Animations |
| Axios | HTTP client |
| React Router | Navigation |

---

## ⚙️ Getting Started

### Prerequisites
- Java 17+
- Node.js 18+
- GitHub Personal Access Token
- Groq API Key (free at console.groq.com)

### Backend Setup
```bash
cd backend
```
Add your keys in `src/main/resources/application.properties`:
```properties
github.api.token=your_github_token_here
groq.api.key=your_groq_api_key_here
```
Run:
```bash
./mvnw spring-boot:run
```
Backend starts on `http://localhost:8080`

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Frontend starts on `http://localhost:5173`

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/analyze/profile/{username}` | Fetch raw GitHub profile data |
| `POST` | `/api/analyze/{username}` | Generate full AI report |
| `GET` | `/api/report/{username}` | Get saved report from DB |
| `DELETE` | `/api/report/{username}` | Delete report to regenerate |

---


## 📄 License

MIT License — feel free to use this project for your own portfolio!
