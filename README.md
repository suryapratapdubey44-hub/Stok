# SB Stocks – Paper Trading Stock Simulator

## 1. Product Requirements Document (PRD)
### Product Overview
SB Stocks is a full-stack MERN paper-trading platform where beginners and students can simulate US stock trading with virtual money ($100,000 default balance) while using real market data from Alpha Vantage.

### Objectives
- Safe strategy learning without real-money risk.
- Fast portfolio feedback loops (P/L, performance charts, transaction journal).
- Role-based management with admin controls for stock catalog and platform overview.

### Core User Stories
- As a user, I can register/login securely and manage a paper trading account.
- As a user, I can search and view stocks, then place buy/sell paper orders.
- As a user, I can track holdings, watchlist items, and complete transaction history.
- As an admin, I can manage listed stocks and observe platform-level stats.

## 2. System Architecture
- **Frontend (React + Tailwind + Redux Toolkit)**: UI, route protection, global state, charts.
- **Backend (Node + Express + Mongoose)**: Auth, trading logic, portfolio calculation, admin APIs.
- **Database (MongoDB Atlas free tier)**: Users, stocks, portfolios, transactions, watchlists.
- **Market Data Integration (Alpha Vantage free API)**: Quote + daily history endpoints.
- **Caching Layer**: Node-cache to reduce API calls and free-tier throttling risks.

Request flow:
1. React app sends requests through Axios client.
2. JWT middleware validates identity.
3. Controllers perform trade/account logic.
4. Mongoose persists state in MongoDB Atlas.
5. Stock utility fetches/caches external market data.

## 3. Database Schema
Collections:
- `users`: name, email, password (hashed), role, balance.
- `stocks`: symbol, companyName, currentPrice, changePercent, marketCap, sector.
- `portfolios`: userId + stockSymbol, quantity, avgPrice.
- `transactions`: BUY/SELL ledger entries with quantity, price, total, timestamp.
- `watchlists`: userId + stockSymbol favorites.

Indexes:
- `users.email` unique.
- `stocks.symbol` unique/indexed.
- `portfolios (userId, stockSymbol)` unique compound.
- `watchlists (userId, stockSymbol)` unique compound.

## 4. API Design
### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Stocks
- `GET /api/stocks?page=1&limit=20`
- `GET /api/stocks/search?q=AAPL`
- `GET /api/stocks/:symbol`

### Trading
- `POST /api/trade/buy` `{ stockSymbol, quantity }`
- `POST /api/trade/sell` `{ stockSymbol, quantity }`

### Portfolio + Transactions
- `GET /api/portfolio`
- `GET /api/portfolio/value`
- `GET /api/portfolio/transactions`

### Watchlist
- `GET /api/watchlist`
- `POST /api/watchlist/add`
- `DELETE /api/watchlist/remove/:symbol`

### Admin
- `GET /api/admin/stats`
- `POST /api/admin/stock`
- `PUT /api/admin/stock/:symbol`
- `DELETE /api/admin/stock/:symbol`

## 5. Backend Code Structure
```text
backend/
├── config/db.js
├── controllers/
│   ├── adminController.js
│   ├── authController.js
│   ├── portfolioController.js
│   ├── stockController.js
│   ├── tradeController.js
│   └── watchlistController.js
├── middleware/
│   ├── authMiddleware.js
│   └── errorMiddleware.js
├── models/
│   ├── Portfolio.js
│   ├── Stock.js
│   ├── Transaction.js
│   ├── User.js
│   └── Watchlist.js
├── routes/
│   ├── adminRoutes.js
│   ├── authRoutes.js
│   ├── portfolioRoutes.js
│   ├── stockRoutes.js
│   ├── tradeRoutes.js
│   └── watchlistRoutes.js
├── utils/stockAPI.js
└── server.js
```

## 6. Frontend Code Structure
```text
frontend/
├── src/
│   ├── charts/PortfolioChart.jsx
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── StockCard.jsx
│   │   └── TradeModal.jsx
│   ├── pages/
│   │   ├── AdminPanel.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Landing.jsx
│   │   ├── Login.jsx
│   │   ├── Portfolio.jsx
│   │   ├── Register.jsx
│   │   ├── StockDetails.jsx
│   │   ├── Stocks.jsx
│   │   └── Watchlist.jsx
│   ├── redux/
│   │   ├── slices/
│   │   │   ├── authSlice.js
│   │   │   ├── portfolioSlice.js
│   │   │   └── stockSlice.js
│   │   └── store.js
│   ├── services/api.js
│   ├── App.jsx
│   └── main.jsx
└── index.html
```

## 7. UI Pages
- Landing page with CTA to register/login.
- Authentication pages (register/login).
- User dashboard with holdings metrics and chart.
- Stock market page with cards and trade modal.
- Stock details page with quote snapshot.
- Portfolio holdings page with per-position P/L.
- Watchlist manager page.
- Admin panel with top-level platform stats.

## 8. Security Implementation
- JWT auth via `Authorization: Bearer <token>`.
- Password hashing via `bcryptjs` pre-save hook.
- Role-based admin middleware (`adminOnly`).
- `helmet` for secure headers.
- Global `express-rate-limit` on `/api` namespace.
- Input checks + email validation.
- `express-mongo-sanitize` against operator injection.

## 9. Deployment Guide (FREE)
### MongoDB Atlas (Database)
1. Create free M0 cluster.
2. Add DB user and allow network access.
3. Copy connection string into backend env.

### Render (Backend)
1. Create web service from `/backend`.
2. Build command: `npm install`.
3. Start command: `npm start`.
4. Set env vars: `MONGODB_URI`, `JWT_SECRET`, `STOCK_API_KEY`, `FRONTEND_URL`.

### Vercel (Frontend)
1. Import repo and set root to `/frontend`.
2. Build command: `npm run build`.
3. Output dir: `dist`.
4. Set `VITE_API_BASE_URL` to deployed Render backend URL + `/api`.

## 10. Future Enhancements
- Public leaderboard for top-performing virtual traders.
- AI insight cards (risk, concentration, trend scoring).
- WebSocket real-time quotes and order feed.
- Social follow/copy-paper portfolios.
- Native mobile app via React Native.

---

## JWT Authentication Flow
1. User registers/logs in; backend returns JWT.
2. Frontend stores token in localStorage.
3. Axios interceptor appends token to outbound requests.
4. Protected backend routes decode JWT and attach `req.user`.
5. Invalid/expired tokens return HTTP 401.

## API Integration Example (Alpha Vantage)
- Quote: `GLOBAL_QUOTE`
- History: `TIME_SERIES_DAILY`
- Caching TTL: 60s in `node-cache`.

## Local Development
### Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## Postman Test Checklist
- Auth register/login/me.
- Buy order reduces cash + creates transaction.
- Sell order increases cash + updates holding quantity.
- Portfolio returns enriched positions with P/L.
- Stock search returns symbol matches.
- Watchlist add/remove/get lifecycle.
