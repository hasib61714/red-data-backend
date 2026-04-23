# Red Data Website — Backend

Node.js + Express + Sequelize + MariaDB REST API

## Folder Structure

```
red-data-backend/
├── server.js                  ← Express app entry point
├── .env                       ← Environment variables (not in git)
├── .env.example               ← Template for .env
├── database/
│   ├── connection.js          ← Sequelize instance
│   ├── seed.js                ← Create tables + default admin
│   ├── sync.js                ← Sync tables only
│   └── models/
│       ├── index.js           ← Model registry + associations
│       ├── User.js
│       ├── ActivityLog.js
│       ├── Blog.js
│       ├── Client.js
│       ├── HeroSlide.js
│       ├── Plan.js
│       ├── Testimonial.js
│       ├── SiteSetting.js
│       ├── HowItWorks.js
│       ├── WhyUs.js
│       └── Tariff.js
├── middleware/
│   ├── auth.js                ← JWT Bearer token verifier
│   └── internalKey.js         ← x-internal-secret header check
├── routes/                    ← Express routers
├── controllers/               ← Business logic
├── utils/
│   ├── upload.js              ← Multer config (images + files)
│   └── jwt.js                 ← Sign/verify JWT helpers
└── uploads/
    ├── images/                ← Uploaded images (blogs, hero, clients)
    └── files/                 ← Uploaded files (tariffs)
```

## ER Diagram

```
┌──────────────┐         ┌──────────────────┐
│    users     │ 1     * │  activity_logs   │
│──────────────│─────────│──────────────────│
│ id (PK)      │         │ id (PK)          │
│ name         │         │ user_id (FK)     │
│ email        │         │ user_name        │
│ password_hash│         │ user_email       │
│ role         │         │ event            │
│ created_at   │         │ ip               │
│ updated_at   │         │ user_agent       │
└──────────────┘         │ created_at       │
                         └──────────────────┘

┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│    blogs     │   │   clients    │   │ hero_slides  │
│──────────────│   │──────────────│   │──────────────│
│ id           │   │ id           │   │ id           │
│ title        │   │ name         │   │ title        │
│ slug (UNIQUE)│   │ logo_url     │   │ subtitle     │
│ excerpt      │   │ website      │   │ badge        │
│ content      │   │ sort_order   │   │ bg_image_url │
│ image_url    │   │ created_at   │   │ cta_text     │
│ category     │   └──────────────┘   │ cta_link     │
│ published    │                      │ sort_order   │
│ author       │   ┌──────────────┐   │ active       │
│ created_at   │   │    plans     │   │ created_at   │
│ updated_at   │   │──────────────│   │ updated_at   │
└──────────────┘   │ id           │   └──────────────┘
                   │ name         │
┌──────────────┐   │ type         │   ┌──────────────────┐
│ testimonials │   │ price        │   │  site_settings   │
│──────────────│   │ bandwidth    │   │──────────────────│
│ id           │   │ features(JSON│   │ id               │
│ name         │   │ popular      │   │ grp              │
│ company      │   │ active       │   │ key (UNIQUE)     │
│ position     │   │ sort_order   │   │ value            │
│ review       │   │ created_at   │   │ updated_at       │
│ avatar_url   │   │ updated_at   │   └──────────────────┘
│ rating       │   └──────────────┘
│ active       │
│ created_at   │   ┌──────────────┐   ┌──────────────┐
│ updated_at   │   │ how_it_works │   │   why_us     │
└──────────────┘   │──────────────│   │──────────────│
                   │ id           │   │ id           │
┌──────────────┐   │ title        │   │ title        │
│   tariffs    │   │ description  │   │ description  │
│──────────────│   │ icon         │   │ icon         │
│ id           │   │ sort_order   │   │ sort_order   │
│ name         │   │ created_at   │   │ created_at   │
│ file_url     │   │ updated_at   │   │ updated_at   │
│ category     │   └──────────────┘   └──────────────┘
│ created_at   │
└──────────────┘
```

## API Endpoints Summary

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET    | /health  | No   | Server health check |
| POST   | /api/auth/login | No | Login → JWT tokens |
| POST   | /api/auth/logout | Yes | Logout + log activity |
| POST   | /api/auth/refresh | No | Refresh access token |
| GET    | /api/users | Admin | List all users |
| POST   | /api/users | Admin | Create user |
| PUT    | /api/users/:id | Admin | Update user |
| DELETE | /api/users/:id | Admin | Delete user |
| GET    | /api/blogs | No | Published blogs only |
| GET    | /api/blogs/:id | No | Single published blog |
| GET    | /api/admin/blogs | Admin | All blogs |
| POST   | /api/admin/blogs | Admin | Create blog (multipart) |
| PUT    | /api/admin/blogs/:id | Admin | Update blog (multipart) |
| DELETE | /api/admin/blogs/:id | Admin | Delete blog |
| GET    | /api/clients | No | All clients |
| POST   | /api/admin/clients | Admin | Upload client logo |
| DELETE | /api/admin/clients/:id | Admin | Delete client |
| GET    | /api/hero-slides | No | Active slides |
| GET    | /api/admin/hero-slides | Admin | All slides |
| POST   | /api/admin/hero-slides | Admin | Create slide (multipart) |
| PUT    | /api/admin/hero-slides/:id | Admin | Update slide |
| DELETE | /api/admin/hero-slides/:id | Admin | Delete slide |
| GET    | /api/plans | No | Active plans (filter: ?type=home) |
| GET    | /api/plans/all | Admin | All plans |
| POST   | /api/plans | Admin | Create plan |
| PUT    | /api/plans/:id | Admin | Update plan |
| DELETE | /api/plans/:id | Admin | Delete plan |
| GET    | /api/testimonials | No | Active testimonials |
| GET    | /api/admin/testimonials | Admin | All testimonials |
| POST   | /api/admin/testimonials | Admin | Create testimonial |
| PUT    | /api/admin/testimonials/:id | Admin | Update testimonial |
| DELETE | /api/admin/testimonials/:id | Admin | Delete testimonial |
| GET    | /api/site-settings | No | All settings (public) |
| GET    | /api/admin/site-settings | Admin | All settings (?group=xxx) |
| POST   | /api/admin/site-settings | Admin | Create single setting |
| PUT    | /api/admin/site-settings | Admin | Bulk upsert settings |
| DELETE | /api/admin/site-settings/:key | Admin | Delete setting |
| GET    | /api/how-it-works | No | All how-it-works items |
| POST   | /api/how-it-works | Admin | Create item |
| PUT    | /api/how-it-works/:id | Admin | Update item |
| DELETE | /api/how-it-works/:id | Admin | Delete item |
| GET    | /api/why-us | No | All why-us items |
| POST   | /api/why-us | Admin | Create item |
| PUT    | /api/why-us/:id | Admin | Update item |
| DELETE | /api/why-us/:id | Admin | Delete item |
| GET    | /api/admin/tariffs | Admin | All tariff files |
| POST   | /api/admin/tariffs | Admin | Upload tariff file |
| DELETE | /api/admin/tariffs/:id | Admin | Delete tariff |
| GET    | /api/activity-logs | Admin | Login/logout history |

## Authentication

All **Admin** routes require:
1. `Authorization: Bearer <accessToken>` header
2. `x-internal-secret: red_data_internal_2024` header (from Next.js → Express calls)

## Quick Start

```bash
# 1. Copy env
cp .env.example .env
# Edit .env with your MariaDB password

# 2. Install
npm install

# 3. Create DB + tables + admin user
node database/seed.js

# 4. Start
npm run dev     # development (nodemon)
npm start       # production
```

Default admin credentials after seed:
- **Email:** admin@reddata.com.bd
- **Password:** Admin@1234
- ⚠️ Change password after first login!

## Postman

Import `Red-Data-API.postman_collection.json` into Postman.
The Login request auto-saves the token to collection variables.
