# Let's Connect - Fullstack Social Media Skeleton

This is a minimal full-stack social media project (backend: Node/Express + MongoDB, frontend: React).
Use this as a starting point for learning and deploying a social media app.

## Contents
- backend/: Express API with auth (JWT), users, posts
- frontend/: React app (fetch-based) with Login, Register, Feed, Create Post

## Quick start (development)
1. Install Node.js (16+).
2. Backend:
   - cd backend
   - cp .env.example .env  (fill MONGO_URI and JWT_SECRET)
   - npm install
   - npm run dev
3. Frontend:
   - cd frontend
   - npm install
   - npm start
4. Open http://localhost:3000

## Notes
- This is a starter; add validation, file uploads, real production configs, and secure secrets before deploying.
