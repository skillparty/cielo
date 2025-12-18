# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Cielo is an e-commerce platform for a meat/butcher shop ("Cielo Carnes"). It's a monorepo with a Laravel backend API and a Next.js frontend.

## Commands

### Frontend (Next.js 15 with React 19)
```bash
cd frontend
npm run dev      # Development with Turbopack (http://localhost:3000)
npm run build    # Production build with Turbopack
npm run lint     # ESLint
```

### Backend (Laravel with PHP)
```bash
cd backend
php artisan serve              # Development server (http://127.0.0.1:8000)
php artisan migrate            # Run database migrations
php artisan queue:work --queue=emails  # Process email queue
php artisan notifications:test # Test notification system
```

### E2E Testing
```bash
# Root level - Playwright tests
npx playwright test
```

## Architecture

### Monorepo Structure
- **frontend/**: Next.js 15 App Router with TypeScript, Tailwind CSS v4
- **backend/**: Laravel PHP API with Sanctum authentication

### Frontend Architecture
- **App Router** at `frontend/src/app/` - pages use file-based routing
- **Components** at `frontend/src/components/` - organized by feature (about/, contact/, layout/, recipes/, sections/, shop/, ui/)
- **Services** at `frontend/src/services/` - API wrapper services (authService, cartService, productService, recipeService, etc.)
- **Hooks** at `frontend/src/hooks/` - React hooks for auth, cart, products, categories, recipes
- **Types** at `frontend/src/types/index.ts` - TypeScript interfaces (Product, Category, Cart, Order, Recipe)
- **API Client** at `frontend/src/lib/api.ts` - Axios instance with Bearer token auth and session management

### Backend Architecture
- **API versioned** at `/api/v1/` - defined in `backend/routes/api.php`
- **Controllers** organized by purpose:
  - `Api/` - REST API controllers (ProductController, CartController, AuthController, RecipeController)
  - `Admin/` - Admin panel controllers
  - `Auth/` - Authentication flow controllers
- **Models** at `backend/app/Models/` - Eloquent models (Product, Category, Cart, Order, Recipe, User)
- **Services** at `backend/app/Services/` - Business logic (NotificationService, PaymentService, WhatsAppService)
- **Events/Listeners** - Event-driven notifications (OrderCreated, OrderStatusChanged, PaymentConfirmed)

### API Endpoints
Base URL: `http://127.0.0.1:8000/api/v1`

Public endpoints:
- `GET /products`, `GET /products/{id}`, `GET /products/category/{id}`
- `GET /categories`
- `GET /recipes`, `GET /recipes/{id}`, `GET /recipes/featured`
- Cart operations: `GET/POST/PUT/DELETE /cart`
- `POST /contact`
- Auth: `POST /auth/login`, `POST /auth/register`, `POST /auth/google`

Protected endpoints (require Sanctum token):
- `GET /auth/user`, `POST /auth/logout`
- Admin CRUD for products and recipes

### Database
Uses Laravel migrations with these main tables: users, categories, products, recipes, recipe_products, orders, order_items, carts, cart_items, payments, contact_messages

## Design System

Brand colors defined in `frontend/tailwind.config.js`:
- **Primary (Rojo Carne)**: `primary-700` (#8B2635) - main brand color
- **Secondary (Dorado)**: `secondary-500` (#D4A574) - premium/gold accents
- **Neutral**: cream backgrounds (#FFF8F3), dark text (#2C3E50)

Typography:
- Headings: Playfair Display (serif)
- Body: Inter (sans-serif)

Icons: Lucide React
