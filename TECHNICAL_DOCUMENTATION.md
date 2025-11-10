## E‑Commerce Website – Technical Architecture Documentation

### Overview
This application provides a simple, modern e‑commerce experience:
- Users can browse a list of products, view product details, add items to a cart, and manage the cart.
- A lightweight mock authentication stores the user’s email in `localStorage` and uses it as the `x-user-email` header when communicating with the backend cart API.
- If the backend is unavailable, the frontend falls back to demo product data for a seamless browsing experience.

High‑level flow:
1) React UI renders pages and components with TailwindCSS.
2) Axios performs API requests to the Express backend.
3) The backend reads/writes data from MongoDB Atlas (or returns demo data for products if offline).
4) Cart endpoints require the `x-user-email` header to map actions to a specific user’s cart.

---

## Tech Stack
- **Frontend**: React.js (Vite), TailwindCSS, React Router, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas (via Mongoose)

---

## Folder Structure

```
e-commerce/
├─ backend/
│  ├─ package.json
│  └─ src/
│     ├─ server.js
│     ├─ seed.js
│     ├─ utils/
│     │  ├─ db.js
│     │  └─ seedData.js
│     ├─ models/
│     │  ├─ Product.js
│     │  ├─ User.js
│     │  └─ Cart.js
│     ├─ controllers/
│     │  ├─ productsController.js
│     │  └─ cartController.js
│     └─ routes/
│        ├─ products.js
│        ├─ cart.js
│        └─ auth.js
└─ frontend/
   ├─ package.json
   ├─ index.html
   ├─ vite.config.js
   ├─ postcss.config.js
   ├─ tailwind.config.js
   └─ src/
      ├─ main.jsx
      ├─ index.css
      ├─ App.jsx
      ├─ lib/
      │  └─ api.js
      ├─ data/
      │  └─ demoProducts.js
      ├─ context/
      │  └─ CartContext.jsx
      ├─ components/
      │  ├─ Navbar.jsx
      │  ├─ ProductCard.jsx
      │  └─ CartItem.jsx
      └─ pages/
         ├─ Home.jsx
         ├─ ProductDetails.jsx
         ├─ Cart.jsx
         └─ Login.jsx
```

---

## Data Flow

- **User actions** (e.g., clicking “Add to Cart” in React) trigger **Axios** requests to the backend.
- **Request path**: React (Axios) → Express API → MongoDB Atlas (via Mongoose).
- **Products**: If MongoDB is offline/unavailable, the backend responds with demo products; the frontend also includes a demo fallback for resilience.
- **Cart**:
  - Requires header: `x-user-email: <userEmailFromLocalStorage>`.
  - Server associates the cart with the corresponding user.
  - Frontend synchronizes cart state with backend JSON responses; if server is unreachable or demo products are used, local cart persists in `localStorage`.

---

## API Endpoints

| Method | Endpoint               | Description           |
|-------:|------------------------|-----------------------|
| GET    | `/api/products`        | Fetch all products    |
| GET    | `/api/products/:id`    | Get single product    |
| POST   | `/api/cart`            | Add to cart           |
| GET    | `/api/cart`            | View cart items       |
| DELETE | `/api/cart/:id`        | Remove cart item      |

Notes:
- Include header `x-user-email` for all cart endpoints.
- On product endpoints, demo data may be returned when DB is offline.

---

## Frontend Architecture

- **Routing**: `react-router-dom` defines routes `/`, `/product/:id`, `/cart`, `/login` in `src/App.jsx`.
- **State Management**: `CartContext.jsx` stores cart items, total price, and sync status. It:
  - Loads initial cart from server when `userEmail` is available.
  - Falls back to `localStorage` when server is unavailable or for demo products.
  - Calls `/api/cart` endpoints to add/remove/update.
- **UI Components**:
  - `Navbar.jsx`: Site nav, login/logout (clears `userEmail`).
  - `ProductCard.jsx`: Product preview with “View” and “Add to Cart” actions.
  - `CartItem.jsx`: One cart item row with quantity and remove actions.
- **API**: `src/lib/api.js` sets base URL to `http://localhost:5000/api`.
- **Styling**: TailwindCSS for utility‑first responsive styles.

---

## Backend Architecture

- **Server**: `src/server.js` initializes Express, CORS, JSON parsing, logging, and routes.
- **Database**: `src/utils/db.js` connects to MongoDB Atlas (Mongoose).
- **Models**: `Product`, `User`, `Cart` in `src/models`.
- **Controllers**:
  - `productsController.js`: list and detail with demo fallback.
  - `cartController.js`: get/add/remove items for a user’s cart (via `x-user-email`).
- **Routes**: `src/routes/products.js`, `src/routes/cart.js`, and a mock `auth.js` (login/logout).
- **Seed**: `src/seed.js` and `src/utils/seedData.js` to populate products.

---

## Setup Instructions

### Backend
1) Environment
   - Create `backend/.env`:
     ```
     PORT=5000
     MONGODB_URI=your_mongodb_atlas_connection_string
     CLIENT_ORIGIN=http://localhost:5173
     ```
2) Install and run
   - `cd backend`
   - `npm install`
   - Optional seed: `npm run seed`
   - Start: `npm start` (or `npm run dev` for nodemon)

### Frontend
1) Install and run
   - `cd frontend`
   - `npm install`
   - `npm run dev`

The app expects the backend at `http://localhost:5000/api`. If the backend is not running, product pages will use demo data and the cart will fall back to local storage.

---

## Deployment

- **Backend**: Deploy to a Node hosting platform such as Render or Railway. Set environment variables: `PORT`, `MONGODB_URI`, and `CLIENT_ORIGIN` to your frontend’s URL.
- **Frontend**: Deploy to Vercel. Set the API base to your deployed backend URL (e.g., via environment variable and `api.js`).
- **CORS**: Ensure `CLIENT_ORIGIN` matches the production frontend domain.

---

## Prompts Used

- **Prompt 1**: “Create a full‑stack e‑commerce web application project named ecommerce-site using React (Vite), React Router, Axios, TailwindCSS; backend with Express; MongoDB Atlas; features for browsing, details, cart, mock auth; initialize /frontend and /backend; add README with setup; keep it clean and responsive.”
- **Prompt 2**: “Generate backend code (/backend): Express + MongoDB Atlas; models Product, User, Cart; endpoints: GET /api/products, GET /api/products/:id, POST /api/cart, GET /api/cart, DELETE /api/cart/:id; use CORS and dotenv; seed data; include server.js, routes, controllers, and models; ready for npm start.”
- **Prompt 3**: “Create complete React.js frontend in /frontend: Vite, TailwindCSS, React Router, Axios; pages Home, ProductDetails, Cart, Login; components Navbar, ProductCard, CartItem; Context for cart; cart hits /api/cart with x-user-email; base URL http://localhost:5000/api; demo fallback; routes /, /product/:id, /cart, /login; update scripts; add frontend run instructions.”
- **Prompt 4**: “Write a full Technical Architecture Documentation (TECHNICAL_DOCUMENTATION.md) for this E‑Commerce Website project with overview, tech stack, folder structure, data flow, API endpoints, setup instructions, deployment guidance, and a Prompts Used section.”

---

## License
MIT


