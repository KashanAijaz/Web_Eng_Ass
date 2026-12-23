# ATK Karahi & Handi — User Ordering Portal

Web Engineering Assignment 1 (KIET) — Full-stack food ordering portal built with React (Context API), Node.js, Express, and MySQL.

## Group Members
- **Kashan Aijaz** (66082) — Database schema, seed data & project integration
- **Taha Pasha** (66077) — Node.js + Express REST API backend
- **Abdul Ahad Ahmed** (66128) — React frontend, Context API cart & UI theme

## How to Run

### 1. Database Setup (MySQL)
```bash
mysql -u root -p < database/setup.sql
```
This creates the `foodhub` database with `dishes`, `orders`, and `order_items` tables and seeds 12 dishes across 5 categories.

### 2. Backend Server (Express)
```bash
cd server
cp .env.example .env
# Update DB_PASSWORD in .env if your MySQL root user has a password
npm install
npm start
```
Endpoints on `http://localhost:4000`:
- `GET /api/health` — Server status check
- `GET /api/menu` — All dishes from MySQL
- `GET /api/menu/:id` — Single dish (`404` if not found)
- `GET /api/orders` — Saved orders with items
- `POST /api/orders` — Save a new order transactionally

### 3. Frontend Portal (React + Vite)
```bash
cd client
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.
