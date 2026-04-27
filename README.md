# AlgoFlix 🎬
**Master Algorithms. The Visual Way.**

A production-level, Netflix-inspired full-stack web application for visualizing and learning Data Structures and Algorithms (DAA).

## ✨ Features
* **Netflix-Style UI:** Beautiful dark mode, glassmorphism, fluid animations (Framer Motion).
* **Interactive Player:** Visualize algorithms step-by-step. Play, pause, adjust speed, and scrub through history.
* **Real-time Complexity:** See the current step progress visually.
* **Gamification:** Track your progress, time spent, and algorithm completion in your Profile dashboard.
* **Full-stack JWT Auth:** Secure user authentication using Node.js, Express, and MongoDB.

## 🚀 Tech Stack
* **Frontend:** React (Vite), Tailwind CSS v4, Framer Motion, Zustand (State Management), Radix UI.
* **Backend:** Node.js, Express, MongoDB (Mongoose), JSON Web Tokens (JWT).

## 🛠️ How to Run Locally

### Prerequisites
1. **Node.js** (v18+)
2. **MongoDB** (Local instance running on `localhost:27017` OR a MongoDB Atlas URI)

### Setup
1. Clone the repository or extract the project files.
2. Install dependencies for the root, server, and client:
   ```bash
   npm run install-all
   ```
3. Update environment variables:
   * The backend `.env` file is located at `server/.env`.
   * Update the `MONGO_URI` if you are using MongoDB Atlas instead of a local database.

### Start the Application
Run the following command from the root directory to start both the backend and frontend concurrently:
```bash
npm run dev
```
* **Frontend:** `http://localhost:5173`
* **Backend:** `http://localhost:5000`

---

## 🌍 Deployment Instructions

### 1. Database (MongoDB Atlas)
* Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
* Get your connection string (URI).
* Add your IP address to the Network Access whitelist.

### 2. Backend (Render / Railway)
1. Push your code to GitHub.
2. Go to [Render.com](https://render.com) or Railway and create a new **Web Service**.
3. Set the Root Directory to `server`.
4. Build Command: `npm install`
5. Start Command: `npm start`
6. Add Environment Variables:
   * `MONGO_URI` = `<Your MongoDB Atlas URI>`
   * `JWT_SECRET` = `<Your Secret String>`
   * `CLIENT_URL` = `<Your Vercel URL>`

### 3. Frontend (Vercel)
1. Go to [Vercel](https://vercel.com).
2. Import your GitHub repository.
3. Set the Framework Preset to **Vite**.
4. Set the Root Directory to `client`.
5. Under Build and Output settings, ensure it's `npm run build` and `dist`.
6. Go to `client/vite.config.js` and update the proxy config or add an environment variable for the API base URL (`VITE_API_URL`), and update Axios instances to point to the deployed Render backend URL.
