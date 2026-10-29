# ADORNE BY HEEBA — MERN Stack Jewelry E-Commerce

A premium, minimalist jewelry storefront built with React (frontend) and Express + MongoDB (backend). Single-seller model with offline bank transfer payments only.

---

## Project Structure

```
ABH/
├── backend/          # Express + MongoDB API
│   ├── config/       # Database connection
│   ├── controllers/  # Route handlers
│   ├── middleware/   # Auth, error handling, rate limiting
│   ├── models/       # Mongoose schemas
│   ├── routes/       # API routes
│   ├── scripts/      # Seed and seller provisioning scripts
│   ├── .env          # Environment variables (not committed)
│   └── server.js     # Express app entry point
│
└── frontend/         # React + Vite + Tailwind CSS
    ├── public/       # Static assets (favicon)
    ├── src/
    │   ├── components/
    │   │   ├── common/   # Navbar, Footer, Icons, LotusLogo
    │   │   ├── home/     # Hero, Categories, FeaturedSection, etc.
    │   │   ├── product/  # ProductCard
    │   │   └── seller/   # SellerLayout (auth guard)
    │   ├── context/      # AuthContext, CartContext, WishlistContext
    │   ├── pages/        # All route pages
    │   │   └── seller/   # Seller dashboard pages
    │   ├── services/     # API client (Axios)
    │   ├── App.jsx       # Route definitions
    │   ├── main.jsx      # React entry point
    │   └── index.css     # Tailwind + custom styles
    └── vite.config.js    # Vite + proxy config
```

---

## Prerequisites

- **Node.js** v18 or higher
- **MongoDB Atlas** account (free tier works)
- **Cloudinary** account for image storage (optional — local uploads work without it)

---

## Backend Setup

### 1. Install dependencies

```bash
cd backend
npm install
```

> If you get ECONNRESET errors, use the mirror registry:
> ```bash
> npm install --registry=https://registry.npmmirror.com
> ```

### 2. Configure environment variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

Edit `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/adornebyheeba
JWT_SECRET=your_very_long_random_secret_here
JWT_EXPIRES_IN=7d
NODE_ENV=development

# Cloudinary (optional — skip for local uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# CORS
CLIENT_URL=http://localhost:5173

# Sole seller provisioning (used by npm run provision:seller / npm run seed)
SELLER_NAME=Heeba (Store Owner)
SELLER_EMAIL=heeba@adornebyheeba.com
SELLER_PASSWORD=change_this_to_a_strong_password
SELLER_PHONE=+2348123456789
```

> ℹ️ **MONGODB_URI is required** for seeding, seller provisioning, and persistent data. If it is omitted (or the connection fails) in development, the API starts an ephemeral in-memory MongoDB instance; that data is lost when the process stops. Always configure a real MongoDB Atlas (or local) URI.

### 3. Seed the database

```bash
cd backend
npm run seed
```

This creates:
- 16 sample jewelry products across all categories
- A demo customer account
- Approved sample reviews
- Default store settings with offline payment info

### 4. Provision the seller account

The seller account is **never created through public registration**. Create it using the CLI script:

```bash
npm run provision:seller
```

The script reads `SELLER_NAME`, `SELLER_EMAIL`, `SELLER_PASSWORD`, and `SELLER_PHONE` from `backend/.env`, then creates or updates that account. Store these credentials securely — they are the only way to access the seller dashboard.

### 5. Start the backend

```bash
npm run dev       # Development (node --watch)
npm start         # Production
```

The API will be available at `http://localhost:5000`.

---

## Database

The backend uses MongoDB through Mongoose.

- **Persistent (recommended):** set `MONGODB_URI` in `backend/.env` to a MongoDB Atlas connection string or a local instance (`mongodb://127.0.0.1:27017/adorne_by_heeba`).
- **Ephemeral fallback (development only):** if `MONGODB_URI` is missing or unreachable, the API starts an in-memory MongoDB using `mongodb-memory-server`.

> ⚠️ **Important:** every Node process starts its **own** in-memory database. Running `npm run seed` in another terminal therefore does **not** populate the database used by an already-running API, and all data is lost when the process stops. The fallback is refused entirely when `NODE_ENV=production`.

Correct local workflow (with a real `MONGODB_URI` configured):

```bash
cd backend
npm run seed      # populate the configured database
npm run dev       # start the API against the same database
```

> 🛑 `npm run seed` and `npm run provision:seller` **refuse to run** against the ephemeral fallback, so they can never report success while writing to a throwaway database.

> ℹ️ `mongodb-memory-server` is a **devDependency**. Run `npm install` (not `npm install --omit=dev`) if you want the fallback, and never rely on it for production data.

---

## Frontend Setup

### 1. Install dependencies

```bash
cd frontend
npm install
```

> If you get network errors:
> ```bash
> npm install --registry=https://registry.npmmirror.com
> ```

### 2. Start the development server

```bash
npx vite
```

The storefront will be available at `http://localhost:5173`.

The Vite dev server proxies `/api/*` requests to `http://localhost:5000` automatically.

### 3. Production build

```bash
npx vite build
```

---

## Running the Full Application

Open two terminals:

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npx vite
```

Visit `http://localhost:5173` in your browser.

---

## Accounts

| Role | How to Create | Notes |
|------|--------------|-------|
| Customer | Public registration at `/register` | Always `customer` role |
| Seller | `npm run provision:seller` in `/backend` | Only one seller account |

### Demo Customer (after seeding)
- **Email:** customer@example.com
- **Password:** CustomerPass123!

### Seller Account
Created by you via `npm run provision:seller`. Access the seller dashboard at `/seller`.

---

## API Endpoints

### Public
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/products` | List products (search, filter, sort, paginate) |
| GET | `/api/products/:id` | Product detail |
| GET | `/api/reviews/featured` | Approved reviews for homepage |
| GET | `/api/store/settings` | Store info and payment instructions |

### Customer (requires login)
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/auth/register` | Register (always customer) |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/me` | Get current user |
| PUT | `/api/auth/profile` | Update profile |
| POST | `/api/auth/wishlist/:productId` | Toggle wishlist item |
| GET | `/api/orders/my-orders` | Customer's orders |
| GET | `/api/orders/:idOrNumber` | Single order |
| POST | `/api/orders` | Create order |
| POST | `/api/reviews` | Submit review |

### Seller Only
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/products/seller/all` | All products (including drafts) |
| POST | `/api/products` | Create product |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |
| PATCH | `/api/products/:id/status` | Publish / draft / archive product |
| GET | `/api/orders/seller/all` | All orders |
| PATCH | `/api/orders/:id/verify-payment` | Verify bank transfer |
| PATCH | `/api/orders/:id/fulfillment` | Update fulfillment status |
| GET | `/api/reviews/seller/all` | All reviews for moderation |
| PATCH | `/api/reviews/:id/status` | Approve or reject review |
| PUT | `/api/store/settings` | Update store settings |
| POST | `/api/upload` | Upload product image (multipart field: `image`) |

---

## Payment Flow

1. Customer adds items → proceeds to checkout
2. Order created with `paymentStatus: "pending"`
3. Bank account details shown from store settings
4. Customer transfers money externally
5. Seller sees order in dashboard → clicks **Verify Payment**
6. `paymentStatus` updates to `"verified"` on the backend
7. Seller processes and ships the order

> ⚠️ No automated payment processing. No card payments. No payment gateways.

---

## Security Notes

- Passwords are hashed with bcrypt (10 salt rounds)
- Authentication uses HTTP-only JWT cookies
- Role is always enforced on the backend — UI role hiding alone is not security
- All seller-only endpoints check `isSeller` middleware
- Order totals are calculated server-side only
- Stock is decremented atomically to prevent overselling
- Rate limiting applied to auth and order endpoints
- CORS restricted to configured `CLIENT_URL`

---

## What Requires Backend Integration

The frontend is built to connect to the backend out of the box. The following require valid backend + MongoDB to function:

- Product listings (homepage featured, new arrivals, shop page)
- Product search and filters
- User registration, login, and profile
- Cart persistence across sessions (currently localStorage-backed)
- Wishlist sync
- Order creation and history
- Review submission and display
- Seller dashboard (all features)
- Store settings (payment instructions at checkout)

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS, React Router v6 |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Auth | JWT (HTTP-only cookies) |
| Image Storage | Cloudinary (with local fallback) |
| Security | Helmet, bcryptjs, express-rate-limit |
| Typography | Playfair Display, Cormorant Garamond, Plus Jakarta Sans |

---

## Environment Variables Reference

### Backend `.env`
```
PORT                    Server port (default: 5000)
MONGODB_URI             MongoDB Atlas/local URI (required in production; dev fallback is ephemeral)
JWT_SECRET              Long random string for JWT signing (required)
JWT_EXPIRES_IN          Token expiry (default: 7d)
NODE_ENV                development or production
CLOUDINARY_CLOUD_NAME   Cloudinary cloud name (optional)
CLOUDINARY_API_KEY      Cloudinary API key (optional)
CLOUDINARY_API_SECRET   Cloudinary API secret (optional)
CLIENT_URL              React dev URL for CORS (default: http://localhost:5173)
FRONTEND_URL            Optional alias for CLIENT_URL (legacy compatibility)
SELLER_NAME             Seller display name (provisioning scripts)
SELLER_EMAIL            Seller login email (provisioning scripts)
SELLER_PASSWORD         Seller login password (provisioning scripts)
SELLER_PHONE            Seller phone number (provisioning scripts)
```

---

*Built for Adorne By Heeba — Elegant Accessories for Every You*

