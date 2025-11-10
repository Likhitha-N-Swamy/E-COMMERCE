## ecommerce-site

A clean, responsive full‑stack e-commerce web application.

- **Frontend**: React (Vite), React Router, Axios, TailwindCSS
- **Backend**: Node.js, Express.js, Mongoose
- **Database**: MongoDB Atlas

### Features
- Browse products and view product details
- Add items to a cart and view/update the cart
- Simple mock authentication (login/logout)
- Responsive UI with TailwindCSS

---

## Project Structure

```
D:\e-commerce
├─ backend
│  ├─ package.json
│  └─ src
│     ├─ server.js
│     ├─ seed.js
│     ├─ utils
│     │  ├─ db.js
│     │  └─ seedData.js
│     ├─ models
│     │  └─ Product.js
│     └─ routes
│        ├─ products.js
│        └─ auth.js
└─ frontend
   ├─ package.json
   ├─ index.html
   ├─ vite.config.js
   ├─ postcss.config.js
   ├─ tailwind.config.js
   └─ src
      ├─ main.jsx
      ├─ index.css
      ├─ App.jsx
      ├─ lib
      │  └─ api.js
      ├─ context
      │  ├─ AuthContext.jsx
      │  └─ CartContext.jsx
      ├─ components
      │  └─ ProductCard.jsx
      └─ pages
         ├─ Home.jsx
         ├─ ProductDetail.jsx
         ├─ Cart.jsx
         └─ Login.jsx
```

---

## Prerequisites
- Node.js 18+
- A MongoDB Atlas cluster (optional for demo mode)

---

## Backend Setup (Express + MongoDB)

1) Create environment variables

Create a `.env` file in `backend` (same directory as `package.json`) with:

```
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
CLIENT_ORIGIN=http://localhost:5173
```

Notes:
- If `MONGODB_URI` is omitted or invalid, the API runs in demo mode using in-memory product data.
- Adjust `CLIENT_ORIGIN` if your frontend runs elsewhere.

2) Install dependencies

```bash
cd D:\e-commerce\backend
npm install
```

3) (Optional) Seed products into MongoDB Atlas

```bash
npm run seed
```

4) Start the backend (dev)

```bash
npm run dev
```

The API will start at `http://localhost:5000` with endpoints:
- `GET /api/health`
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/auth/login` (mock)
- `POST /api/auth/logout` (mock)

---

## Frontend Setup (Vite React + Tailwind)

1) Environment (optional)

Create `frontend/.env` if you want to override the default API base:

```
VITE_API_BASE=http://localhost:5000/api
```

2) Install dependencies

```bash
cd D:\e-commerce\frontend
npm install
```

3) Run the frontend (dev)

```bash
npm run dev
```

The app will start at `http://localhost:5173`.

---

## How It Works

- Product browsing and details come from the backend products API. If MongoDB is configured and seeded, the API serves database products; otherwise it serves demo products.
- The cart is managed client-side with React Context and `localStorage` for persistence.
- Authentication is mocked: any email/password pair will "log in" and store a simple token in `localStorage`. This token is attached to Axios requests via an Authorization header.

---

## Scripts Reference

Backend:
- `npm run dev`: Start API with Nodemon
- `npm start`: Start API (production mode)
- `npm run seed`: Seed demo products into MongoDB

Frontend:
- `npm run dev`: Start Vite dev server
- `npm run build`: Build for production
- `npm run preview`: Preview production build

---

## Production Notes
- Configure proper CORS origins for production in `backend/src/server.js` via `CLIENT_ORIGIN`.
- Use a real authentication solution (JWT with user accounts) if moving beyond demo.
- Consider server-side cart persistence and checkout integrations.

---

## License
MIT


