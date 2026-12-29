# ATK Karahi & Handi

Web Engineering Assignment 1 + Assignment 2 (KIET) — User Ordering Portal + Admin CRUD Portal.

## Group Members
- Kashan Aijaz (66082) — Database & setup
- Taha Pasha (66077) — Backend (Node.js + Express + MySQL)
- Abdul Ahad Ahmed (66128) — Frontend (React + Context API)

## Setup

### 1. Database
```bash
mysql -u root -p < database.sql
```
Creates `foodhub` with `dishes`, `orders` (with `status` column for pending/delivered), and `order_items`.

### 2. Server (port 4000)
```bash
cd server
cp .env.example .env
npm install
npm start
```

Routes:
- `GET /api/menu` — all dishes
- `GET /api/menu/:id` — single dish (404 if missing)
- `POST /api/menu` — add dish
- `PUT /api/menu/:id` — edit dish / availability
- `DELETE /api/menu/:id` — delete dish
- `GET /api/orders` — all orders newest first
- `POST /api/orders` — place order
- `PUT /api/orders/:id/status` — toggle pending/delivered
- `GET /api/stats` — dashboard totals

### 3. Client (port 5173)
```bash
cd client
npm install
npm run dev
```
Use the **Admin View / User View** button in the top header to switch portals.
