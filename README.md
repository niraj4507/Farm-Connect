# FarmConnect

A Nepal-focused farm-to-home marketplace built with React, TypeScript, Vite, Tailwind CSS, Express and MongoDB. The storefront includes a responsive 3D-inspired visual design, product discovery, farmer profiles, harvest-rescue listings, shopping cart and role-based demo dashboards.

## Run locally

Requirements: Node.js 20.19+ (or 22.12+) and npm.

### Storefront

From the project directory:

```powershell
npm ci
npm run dev
```

The Vite development server starts at `http://localhost:5173`. When the API is offline, the storefront uses bundled marketplace fixtures so browsing, cart flows and demo sign-in remain available.

### API and database

1. Install backend packages: `Set-Location backend; npm ci`
2. Copy `backend/.env.example` to `backend/.env` and set your MongoDB URI and a long random `JWT_SECRET`.
3. Start the API: `npm run dev`
4. To load the sample catalog into MongoDB: `npm run seed`

The API listens on port `5000` by default. `JWT_EXPIRES_IN` controls token lifetime. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` before seeding if you need custom admin credentials. The seeder includes password `password123` for the customer, farmer and delivery demo accounts; use a private local database only.

## Demo fixtures

The frontend includes 53 sample products (approved products appear in public browsing), 9 farmer profiles, 10 sample orders, 6 harvest-rescue listings, reviews and notifications. Values, people and listings are fictional demonstration data, not live inventory or verified commercial claims. Product and farm photographs are bundled under `public/images` for reliable offline previews. The photographs are from Pexels and are included as part of this demo marketplace, not as a standalone stock-photo collection.

Offline demo sign-in accounts:

| Role | Email |
| --- | --- |
| Customer | `anjali@example.com` |
| Farmer | `farmer@farmconnect.com` |
| Admin | `admin@farmconnect.com` |
| Delivery partner | `delivery@farmconnect.com` |

When the API is unreachable, use any password with at least six characters. With a seeded MongoDB, use the configured admin password and `password123` for the other seeded accounts.

## Checks

```powershell
npm run typecheck
npm run lint
npm run build
```

## Before deployment

- Never put database URIs, JWT secrets, payment credentials, email passwords or Cloudinary secrets in frontend variables or a public ZIP.
- Replace all demo credentials and use a strong JWT secret stored in the deployment platform's secret manager.
- Configure production payment merchant details, CORS origin, email and image-storage services before accepting real orders.
- The catalog fixtures, account profiles, reviews and order history are sample data; connect and verify the production data sources before launch.
