<div align="center">

# 🏡 Wanderlust

### A full-stack Airbnb-style marketplace for discovering, listing and reviewing stays

Users can browse property listings, post their own with photo uploads, leave star-rated reviews and see a live map, all behind secure authentication and owner-only permissions.

![Node.js](https://img.shields.io/badge/Node.js-20.x-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_8-47A248?logo=mongodb&logoColor=white)
![EJS](https://img.shields.io/badge/View_Engine-EJS-B4CA65)
![Passport](https://img.shields.io/badge/Auth-Passport.js-34E27A)
![Cloudinary](https://img.shields.io/badge/Images-Cloudinary-3448C5?logo=cloudinary&logoColor=white)
![Bootstrap](https://img.shields.io/badge/UI-Bootstrap_5-7952B3?logo=bootstrap&logoColor=white)

</div>

---

## 📌 Table of Contents

1. [Overview](#-overview)
2. [Key Features](#-key-features)
3. [Tech Stack](#-tech-stack)
4. [System Architecture](#-system-architecture)
5. [Authentication and Authorization](#-authentication-and-authorization)
6. [Database Design](#-database-design)
7. [Route Reference](#-route-reference)
8. [Project Structure](#-project-structure)
9. [Getting Started](#-getting-started)
10. [Environment Variables](#-environment-variables)
11. [Engineering Highlights](#-engineering-highlights)
12. [Roadmap](#-roadmap)
13. [What I Learned](#-what-i-learned)
14. [Author](#-author)

---

## 🌍 Overview

**Wanderlust** is a full-stack web application inspired by Airbnb. It is built as a classic **MVC** Node.js app with server-side rendered EJS views and MongoDB for persistence.

Any visitor can browse listings. Registered users can **create, edit and delete** their own listings (with image upload to the cloud), and **post or remove star-rated reviews**. Every write operation is validated on the server and protected by authentication and ownership checks, so users can only modify their own content.

## ✨ Key Features

| Area | What it does |
|---|---|
| 🏠 **Listings (full CRUD)** | Create, view, update and delete property listings with title, description, price, location and country |
| 🖼️ **Image uploads** | Photos are uploaded through Multer straight to **Cloudinary**; only PNG / JPG / JPEG are accepted, and edit pages show a resized thumbnail of the current photo |
| ⭐ **Reviews and ratings** | Logged-in users post comments with a 1 to 5 star rating (Starability widget); authors can delete their own reviews |
| 🔐 **Authentication** | Sign up, login and logout with Passport.js local strategy and `passport-local-mongoose` (salted and hashed passwords) |
| 🛡️ **Authorization** | Only a listing's owner can edit or delete it; only a review's author can delete it |
| ↩️ **Smart redirect** | After logging in, the user is sent back to the page they originally tried to open |
| 💬 **Flash messages** | Success and error feedback after every action |
| 🗺️ **Interactive map** | Listing page embeds a **MapLibre GL** map (OpenFreeMap tiles) that centres on the visitor's approximate location |
| 💰 **Tax toggle** | Switch on the listings page to show prices with **18% GST** included |
| ✅ **Validation** | Joi schemas validate listing and review payloads; invalid ObjectIds are caught before hitting the database |
| 🚨 **Error handling** | Central error middleware with a custom `ExpressError` class, an async wrapper, and a styled error page for 404s |
| 🧹 **Cascade delete** | Deleting a listing automatically deletes all its reviews through a Mongoose post-hook |
| 🧭 **Category filter bar** | Airbnb-style icon bar (trending, rooms, castles, beach, camping and more) in the listings UI |

## 🛠️ Tech Stack

**Backend:** Node.js 20, Express 4, Passport.js (`passport-local`, `passport-local-mongoose`), express-session, connect-mongo, connect-flash, method-override, Multer, Joi, dotenv

**Database:** MongoDB with Mongoose 8

**Cloud services:** Cloudinary (image storage and delivery)

**Frontend:** EJS with `ejs-mate` layouts, Bootstrap 5, Font Awesome, custom CSS, vanilla JavaScript, MapLibre GL JS

## 🏗️ System Architecture

```
┌────────────┐   HTTP    ┌───────────────────────────────────────────────────┐   Mongoose   ┌───────────┐
│  Browser   │ ────────► │  Express App                                      │ ───────────► │  MongoDB  │
│ (EJS pages │ ◄──────── │  Router ─► Middleware ─► Controller ─► Model       │ ◄─────────── │ Listings  │
│ + MapLibre)│   HTML    │       (auth, owner, Joi)   (business logic)       │              │ Reviews   │
└────────────┘           └───────────────┬───────────────────────────────────┘              │ Users     │
                                         │ Multer                                            │ Sessions  │
                                         ▼                                                   └───────────┘
                                   ┌────────────┐
                                   │ Cloudinary │
                                   └────────────┘
```

**Example request flow (creating a listing):**
1. `POST /listings` reaches the router
2. `isLoggedIn` confirms the session
3. Multer uploads the image to Cloudinary and attaches the file URL to the request
4. `validateListing` runs the Joi schema
5. The controller saves the `Listing` with the logged-in user as `owner`, flashes a success message and redirects to `/listings`

## 🔐 Authentication and Authorization

| Layer | Implementation |
|---|---|
| Identity | Passport.js local strategy backed by `passport-local-mongoose` (hashing and salting handled by the plugin) |
| Sessions | `express-session` with a **MongoDB session store** (`connect-mongo`), encrypted with a secret, 3-day `httpOnly` cookie |
| Route guards | `isLoggedIn`, `isOwner`, `isReviewAuthor` middleware |
| Input safety | Joi schemas plus ObjectId validation before queries |

## 🗄️ Database Design

| Collection | Key fields |
|---|---|
| **Listing** | `title`, `description`, `image{url, filename}`, `price`, `location`, `country`, `geometry{type, coordinates}`, `review[]` (refs), `owner` (ref to User) |
| **Review** | `comment`, `rating` (1 to 5), `author` (ref to User), `createdAt` |
| **User** | `email`, plus `username`, hash and salt added by `passport-local-mongoose` |
| **Sessions** | Managed by `connect-mongo` |

**Relationships:** User 1 → N Listing, Listing 1 → N Review, User 1 → N Review. Reads use nested `populate` to load a listing with its reviews, each review's author, and the owner in a single query chain.

## 🔌 Route Reference

| Method | Route | Auth | Description |
|---|---|---|---|
| GET | `/listings` | ❌ | All listings |
| POST | `/listings` | ✅ | Create listing (with image upload) |
| GET | `/listings/new` | ✅ | New listing form |
| GET | `/listings/:id` | ❌ | Listing details with reviews and map |
| PUT | `/listings/:id` | ✅ Owner | Update listing (optional new image) |
| DELETE | `/listings/:id` | ✅ Owner | Delete listing and its reviews |
| GET | `/listings/:id/edit` | ✅ Owner | Edit form |
| POST | `/listings/:id/review` | ✅ | Add a review |
| DELETE | `/listings/:id/review/:reviewId` | ✅ Author | Delete a review |
| GET / POST | `/signup` | ❌ | Registration |
| GET / POST | `/login` | ❌ | Login (redirects back to the original page) |
| GET | `/logout` | ✅ | Logout |

## 📁 Project Structure

```
Airbnb-/
├── app.js                 # Entry point: sessions, Passport, routers, error handling
├── cloudconfig.js         # Cloudinary + Multer storage setup
├── middleware.js          # isLoggedIn, isOwner, isReviewAuthor, Joi validators
├── schema.js              # Joi schemas (listing, review)
├── controller/            # Business logic
│   ├── listings.js
│   ├── reviews.js
│   └── users.js
├── models/                # Mongoose models
│   ├── listing.js
│   ├── review.js
│   └── user.js
├── routes/                # Express routers
│   ├── listing.js
│   ├── review.js
│   └── user.js
├── utils/
│   ├── wrapAsync.js       # Async error wrapper
│   └── ExpressError.js    # Custom error class
├── init/                  # Database seeding (sample listings)
│   ├── index.js
│   └── data.js
├── views/                 # EJS templates
│   ├── layout/boiler.ejs
│   ├── includes/          # navbar, footer, flash
│   ├── listings/          # index, show, new, edit
│   ├── users/             # login, signup
│   └── error.ejs
└── public/                # CSS, client JS (map, rating, scripts)
```

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) 20.x
- MongoDB running locally on `mongodb://127.0.0.1:27017`
- A free [Cloudinary](https://cloudinary.com/) account for image uploads

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/yogita369/Airbnb-.git
cd Airbnb-

# 2. Install dependencies
npm install

# 3. Add your .env file (see below)

# 4. (Optional) Load sample listings
node init/index.js

# 5. Start the app
node app.js
```

Open **http://localhost:8000/listings**, sign up and start exploring.

> **Seeding note:** `init/index.js` assigns every sample listing to a fixed `owner` id. Register a user first, then replace that id with your own user's `_id` so the sample listings have a valid owner.

## 🔑 Environment Variables

Create a `.env` file in the project root:

```env
SECRET=your_long_random_session_secret
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
```

## 🧠 Engineering Highlights

- **MVC separation:** routes only wire middleware, controllers hold logic, models define data
- **Reusable middleware chain:** auth, ownership and validation are composed per route (for example `isLoggedIn → isOwner → upload → validateListing → controller`)
- **Data integrity:** Mongoose `post("findOneAndDelete")` hook removes orphaned reviews
- **Nested population:** one query loads listing, owner, reviews and review authors
- **Centralised error handling:** one error middleware with a custom error class instead of try/catch scattered everywhere
- **Persistent sessions:** sessions live in MongoDB, so logins survive server restarts

## 🗺️ Roadmap

- [ ] Move the MongoDB connection string into `.env` (currently local) and deploy with MongoDB Atlas
- [ ] Geocode each listing's address and show its **own location** on the map
- [ ] Make the category filter bar functional by adding a `category` field to listings
- [ ] Search by location and price range, plus pagination
- [ ] Booking system with date availability
- [ ] Wishlist / favourites
- [ ] Remove the unused `@mapbox/mapbox-sdk` dependency, or use it for geocoding
- [ ] Tests for middleware and controllers
- [ ] Live demo link

## 💡 What I Learned

- Building a complete CRUD application with authentication and authorization from scratch
- Designing relational-style data (users, listings, reviews) in MongoDB with references and population
- Handling file uploads end to end with Multer and Cloudinary
- Structuring Express code with middleware, controllers and centralised error handling
- Keeping sessions persistent and secure with a database-backed store

## 👩‍💻 Author

**Yogita Yadav**
B.Tech Computer Engineering, Bajaj Institute of Technology, Wardha

[![GitHub](https://img.shields.io/badge/GitHub-yogita369-181717?logo=github)](https://github.com/yogita369)

> If you found this project useful, please consider giving it a ⭐

---

<div align="center">Made with ❤️ using Node.js, Express and MongoDB</div>
