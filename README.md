# Elementum Landing Page

A modern, responsive landing page built using **React, TypeScript, and Tailwind CSS** with a clean, scalable architecture and Docker support for production deployment.

---

## 🛠 Tech Stack

- **React (Vite)** – Frontend framework
- **TypeScript** – Type safety
- **Tailwind CSS** – Utility-first styling
- **SVG Assets** – For scalable UI elements
- **Docker** – Containerized deployment

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```
git clone https://github.com/iankitkd/elementum_landing.git
cd elementum_landing
```

### 2. Install dependencies

```
npm install
```

### 3. Run development server

```
npm run dev
```

App will be available at:

```
http://localhost:5173
```

---

## 🐳 Run with Docker

### Build the Docker image

```
docker build -t elementum-app .
```

### Run the container

```
docker run -p 3000:80 elementum-app
```

Open in browser:

```
http://localhost:3000
```

---
