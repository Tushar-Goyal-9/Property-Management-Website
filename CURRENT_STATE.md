# Property Dunia — Current Project State

> Living reference for the current implementation, architecture, product scope, and interview preparation.
>
> Source of truth: current source code and verified project audits.
>
> This document describes the current state. It should be updated when major architectural, product, or structural decisions change.

---

# 1. Project Overview

## What is Property Dunia?

Property Dunia is a MERN-based real-estate platform designed to connect users looking to buy or rent properties with property agents.

Users can:

- Browse properties
- Search and filter properties
- View detailed property information
- Add properties to a wishlist
- Contact/inquire with agents
- Contact agents through WhatsApp

Agents can:

- Manage property listings
- Add properties
- Edit properties
- View/manage their listings
- Receive inquiries

The project also contains an administrative area for platform administration.

Property Dunia is currently being developed primarily as a strong portfolio/CV project while maintaining realistic production-style architecture.

## Current Geography

The product direction is focused on Punjab, India.

The homepage/product messaging currently uses Punjab rather than creating artificial location-specific SEO pages.

## Current Inventory

The available property inventory is demonstration/sample data.

It must not be presented as genuine marketplace scale, real transaction volume, or a large established property marketplace.

---

# 2. Technology Stack

## Frontend

- React 19
- Vite
- React Router
- Zustand
- Axios
- Tailwind CSS
- Framer Motion
- React Toastify
- lucide-react

## Backend

- Node.js
- Express
- MongoDB
- Mongoose
- JWT authentication
- bcrypt
- express-validator
- Multer
- Cloudinary
- Resend
- Groq AI

## Database

MongoDB Atlas is used for the database.

## Deployment

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

---

# 3. Repository Structure

Current high-level structure:

```text
property-dunia/
│
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vercel.json
│   ├── vite.config.js
│   │
│   ├── hooks/
│   │
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── index.css
│       │
│       ├── assets/
│       │
│       ├── components/
│       │   ├── Chatbot.jsx
│       │   │
│       │   ├── common/
│       │   │   ├── Button.jsx
│       │   │   ├── ImageUpload.jsx
│       │   │   ├── Input.jsx
│       │   │   ├── PageWrapper.jsx
│       │   │   ├── ProtectedRoute.jsx
│       │   │   └── Spinner.jsx
│       │   │
│       │   ├── layout/
│       │   │   ├── Navbar.jsx
│       │   │   ├── Footer.jsx
│       │   │   └── Sidebar.jsx
│       │   │
│       │   └── property/
│       │       ├── ImageGallery.jsx
│       │       ├── PropertyCard.jsx
│       │       ├── PropertyFilter.jsx
│       │       └── SharePropertyModal.jsx
│       │
│       ├── pages/
│       │   ├── Home.jsx
│       │   ├── Properties.jsx
│       │   ├── PropertyDetails.jsx
│       │   ├── Login.jsx
│       │   ├── Register.jsx
│       │   ├── ForgotPassword.jsx
│       │   ├── ResetPassword.jsx
│       │   ├── Wishlist.jsx
│       │   ├── NotFound.jsx
│       │   │
│       │   └── Dashboard/
│       │       ├── AdminDashboard.jsx
│       │       ├── AgentDashboard.jsx
│       │       ├── UserDashboard.jsx
│       │       ├── AddProperty.jsx
│       │       ├── EditProperty.jsx
│       │       └── MyListings.jsx
│       │
│       ├── routes/
│       │   ├── AdminRoute.jsx
│       │   └── ProtectedRoute.jsx
│       │
│       ├── services/
│       │   └── api.js
│       │
│       ├── store/
│       │   └── authStore.js
│       │
│       └── utils/
│           ├── formatters.js
│           └── whatsapp.js
│
└── backend/
    ├── server.js
    │
    ├── config/
    │   └── db.js
    │
    ├── models/
    │   ├── Property.js
    │   ├── User.js
    │   └── Inquiry.js
    │
    ├── routes/
    │   ├── authRoutes.js
    │   ├── propertyRoutes.js
    │   ├── userRoutes.js
    │   ├── inquiryRoutes.js
    │   ├── uploadRoutes.js
    │   ├── aiRoutes.js
    │   └── testRoutes.js
    │
    ├── controllers/
    │   ├── authController.js
    │   ├── propertyController.js
    │   ├── userController.js
    │   ├── inquiryController.js
    │   └── uploadController.js
    │
    ├── middleware/
    │   ├── authMiddleware.js
    │   ├── errorMiddleware.js
    │   ├── rateLimitMiddleware.js
    │   ├── uploadMiddleware.js
    │   └── validationMiddleware.js
    │
    └── utils/
        └── sendEmail.js
4. Frontend Architecture
Entry Point

frontend/src/main.jsx

This initializes the React application and the router.

Main Application

frontend/src/App.jsx

The main application:

Provides the global layout
Renders the Navbar
Handles application routes
Wraps route transitions with Framer Motion
Renders the Footer
Renders Toast notifications

The Chatbot component is currently disabled in App.jsx.

It should remain treated as dormant functionality until its authentication/API mismatch is deliberately addressed.

5. Routing

React Router is used for frontend navigation.

Public Routes
/
 /properties
 /property/:id
 *
Authentication Routes
/login
/register
/forgot-password
/reset-password/:token
User Routes
/dashboard
/wishlist
Agent Routes
/dashboard/agent
/dashboard/add-property
/dashboard/edit-property/:id
/dashboard/my-listings
Admin Route
/dashboard/admin

Route protection is handled through:

ProtectedRoute
AdminRoute
6. State Management

Zustand is used for global authentication state.

Main store:

frontend/src/store/authStore.js

The authentication store manages:

Current user
Loading state
Authentication errors
Login
Registration
Authentication checking
Logout
Error clearing

Most page-specific state remains local React state rather than being placed into a global store.

This keeps the application relatively simple and avoids unnecessary global state.

7. Authentication Flow

The current authentication flow is approximately:

User
  ↓
Login/Register page
  ↓
Zustand authStore
  ↓
Axios API service
  ↓
Express authentication route
  ↓
Authentication controller
  ↓
MongoDB
  ↓
JWT returned
  ↓
JWT stored in localStorage
  ↓
Authenticated frontend state

On application startup, the auth store checks whether a token exists.

If there is no token:

No token
  ↓
User treated as guest
  ↓
Loading state ends immediately

If a token exists:

Token
  ↓
GET /auth/me
  ↓
Valid token → authenticated user
Invalid/expired token → token removed

Protected frontend routes use the authentication state to control access.

8. API Communication

Frontend API communication is centralized through:

frontend/src/services/api.js

Axios is used.

The API layer handles:

Base API configuration
Credentials
JWT authorization
Response handling
Authentication-related errors

The frontend therefore does not need to manually construct HTTP requests throughout every component.

9. Backend Architecture

The backend follows a relatively standard Express architecture:

Request
  ↓
Route
  ↓
Middleware
  ↓
Controller
  ↓
Model / Database
  ↓
Response

Main backend layers:

Routes

Define API endpoints.

Middleware

Handles cross-cutting concerns such as:

Authentication
Validation
Rate limiting
Upload handling
Error handling
Controllers

Contain request/response logic and application operations.

Models

Define MongoDB/Mongoose data structures.

10. Backend Models

Current primary models:

User
Property
Inquiry
User

Represents platform users and their roles.

Roles include:

User
Agent
Admin

The user model also supports agent-related information such as agency details and contact information.

Property

Represents real-estate listings.

Important fields include:

title
description
price
address
city
state
zipCode
bedrooms
bathrooms
area
propertyType
listingType
status
visibility
listingStatus
featured
hot
images
owner
views
inquiries
timestamps
Inquiry

Represents inquiries made by users regarding properties/agents.

11. Property System

The property system is one of the central parts of Property Dunia.

The frontend can request properties using filters such as:

keyword
city
price range
bedrooms
property type
listing type
featured
hot
sorting
pagination

Supported backend property types currently include:

Apartment
House
Villa
Office
Land
Condo

Listing types include:

Sale
Rent

Public property results are filtered by backend rules so that the public API returns appropriate active/approved/public listings.

12. Property Data Flow

A simplified property listing flow:

Home / Properties page
        ↓
Axios API request
        ↓
Property API route
        ↓
Property controller
        ↓
MongoDB / Mongoose
        ↓
Property response
        ↓
React state
        ↓
PropertyCard / property UI

The reusable property card is:

frontend/src/components/property/PropertyCard.jsx

It is used to present property information consistently throughout the frontend.

13. Homepage — Current State

The homepage currently contains several property/content sections.

Current major structure:

Hero
Featured Collection
Latest Listings
Luxury Collection / Exclusive Villas
Recommended / Trending Now
Platform Core Features
Partner CTA

The current homepage makes multiple property API requests for different collections, including:

featured properties
newest listings
villa properties
hot/trending properties

The current implementation works, but the visual structure has become repetitive because several consecutive sections use similar property-card grids.

14. Homepage Redesign Direction

The approved redesign direction is:

Editorial Luxury / Visual-First

Approved hero concept:

Find a place worth calling home.

Supporting concept:

Discover apartments, houses, flats and offices for sale and rent across Punjab. Explore detailed listings and connect directly with agents.

Primary CTA:

Explore Properties

The redesign should focus on:

Strong real-estate imagery
Editorial visual rhythm
Better typography
More varied section layouts
Better whitespace
Clear storytelling
Professional/premium presentation
Real-estate-focused visual identity

Premium visual design does not mean representing the entire inventory as luxury inventory.

The redesign should be incremental and should preserve existing backend/API contracts.

15. Design System — Current
Typography

The project currently uses:

Inter
Outfit

Body text uses Inter.

Headings use Outfit.

Main Colors

Primary accent:

Teal

Main dark background:

Slate 950

Supporting UI colors include:

Amber
Rose
Blue
Emerald
WhatsApp green
Layout

Common container:

max-w-7xl mx-auto px-4 sm:px-6 lg:px-8

Common section spacing includes:

py-20
py-24
pt-28 pb-32

Property grids commonly use:

grid-cols-1
sm:grid-cols-2
lg:grid-cols-4
Visual Style

Current visual language includes:

Rounded cards
Rounded buttons/inputs
Subtle shadows
Hover states
Glass/blur effects in selected areas
Dark/light section contrast
Framer Motion page transitions
16. Animation

Framer Motion is currently used for page transitions.

The application uses:

AnimatePresence
PageWrapper

Property cards also use CSS-based hover interactions.

Current animation philosophy is relatively restrained.

The homepage redesign should not introduce unnecessary animation or heavy scroll effects unless there is a clear UX reason.

17. Image Handling

Property images are handled through the existing upload/property architecture.

Cloudinary is used for image storage.

Frontend components involved include:

ImageUpload.jsx
ImageGallery.jsx
PropertyCard.jsx

The backend contains upload-related routes/controllers/middleware.

18. WhatsApp Contact

The frontend includes:

frontend/src/utils/whatsapp.js

which generates WhatsApp contact URLs.

The current behavior opens the generated WhatsApp URL in the current browser tab.

19. Email

The backend uses Resend for email-related functionality.

It is used as part of the authentication/password-reset and email workflow.

The backend email utility is:

backend/utils/sendEmail.js
20. AI Integration

The backend contains an AI route:

backend/routes/aiRoutes.js

and uses Groq AI.

AI functionality exists as part of the current backend architecture.

The existing AI implementation should be treated according to the current backend source rather than redesigned during frontend homepage work.

21. Security / Backend Infrastructure

The backend currently includes infrastructure for:

JWT authentication
Password hashing with bcrypt
Request validation
Rate limiting
Helmet/security middleware
CORS
Error handling
Protected routes
Upload handling

Environment variables are used for sensitive configuration.

Actual secret values must never be stored in this documentation.

22. Deployment Architecture

Current deployment direction:

User
  ↓
Vercel
Frontend
  ↓
Render
Node / Express Backend
  ↓
MongoDB Atlas
Database

Cloudinary handles property image storage.

Resend handles email delivery.

Groq provides AI functionality.

23. Important Frontend Files
File	Purpose
App.jsx	Main application/layout/routing
main.jsx	React entry point
Home.jsx	Homepage
Properties.jsx	Property browsing/filtering
PropertyDetails.jsx	Individual property page
PropertyCard.jsx	Reusable property presentation
PropertyFilter.jsx	Property filtering
authStore.js	Global authentication state
api.js	Central Axios/API configuration
ProtectedRoute.jsx	User route protection
AdminRoute.jsx	Admin route protection
Navbar.jsx	Main navigation
Footer.jsx	Site footer
formatters.js	Formatting helpers
whatsapp.js	WhatsApp contact helper
24. Important Backend Files
Area	Purpose
server.js	Express application/server
config/db.js	Database connection
models/User.js	User schema
models/Property.js	Property schema
models/Inquiry.js	Inquiry schema
routes/authRoutes.js	Authentication endpoints
routes/propertyRoutes.js	Property endpoints
routes/userRoutes.js	User endpoints
routes/inquiryRoutes.js	Inquiry endpoints
routes/uploadRoutes.js	Upload endpoints
routes/aiRoutes.js	AI endpoints
controllers/authController.js	Authentication logic
controllers/propertyController.js	Property logic
controllers/userController.js	User logic
controllers/inquiryController.js	Inquiry logic
middleware/authMiddleware.js	Authentication middleware
middleware/errorMiddleware.js	Error handling
middleware/rateLimitMiddleware.js	Rate limiting
middleware/uploadMiddleware.js	Upload processing
middleware/validationMiddleware.js	Request validation
utils/sendEmail.js	Email utility
25. Current Known Issues / Technical Debt

These are documented observations from the current project audit.

They are not automatically current tasks.

Chatbot authentication mismatch

The Chatbot frontend calls an API route without the authentication expected by the backend.

The chatbot is currently commented out in App.jsx.

Therefore it should remain dormant until deliberately addressed.

AI location field mismatch

The existing AI implementation was identified as querying a location field while the Property model uses fields such as city and address.

This should be verified against the current backend source before changing it.

Tailwind font utility

The audit identified a potential mismatch between the Tailwind configuration and font utility usage.

This is not part of the current homepage redesign unless specifically approved.

SEO foundations

The current frontend has limited production SEO infrastructure.

Known areas include:

Basic document title
Missing/limited metadata
No established sitemap
No established robots configuration
No established structured data
Limited dynamic property-page metadata

SEO/GEO work should be handled separately and carefully.

Legacy/orphaned frontend hooks

There is an older:

frontend/hooks/

directory outside src.

Its current usage should be verified before removal.

Property filter mapping

The audit identified a frontend "Plots" concept mapping to House even though the backend supports Land.

This is a future cleanup item, not part of the current homepage redesign.

26. Protected Areas During Homepage Redesign

Unless explicitly approved, homepage work should not modify:

backend/
frontend/src/store/authStore.js
frontend/src/services/api.js
frontend/src/routes/
frontend/src/pages/Dashboard/
frontend/src/utils/

Backend/API/auth/database behavior should remain unchanged during the homepage redesign.

Existing property API contracts should be preserved.

27. Development Workflow

Before changing code:

Inspect the relevant files.
Understand the current implementation.
Identify the smallest safe change.
Make only the approved change.
Preserve unrelated functionality.
Test the change.
Review the diff.
Commit meaningful changes.

Large rewrites should be avoided when an incremental change is sufficient.

28. Git Workflow

main is the stable/production branch.

Feature development should happen on feature branches.

Current homepage work:

feature/homepage-redesign

Do not use main as an experimental branch.

Before implementation, verify:

git branch --show-current
git status

Expected development branch:

feature/homepage-redesign

Do not merge or push homepage experiments directly to main.

29. Antigravity Workflow

When using Antigravity:

Inspect the code first.
Give it a narrow task.
Specify the exact approved files/areas.
Do not allow unrelated refactoring.
Do not add dependencies unless necessary.
Do not modify backend during frontend work.
Preserve existing API contracts.
Preserve existing behavior.
Stop after the requested task.
30. Interview Study Guide

This section is intended to help explain Property Dunia during technical interviews.

30.1 Explain the project in 30 seconds

Property Dunia is a MERN-based real-estate platform where users can browse and filter properties for sale or rent, view detailed listings, save properties to a wishlist, and contact agents. Agents can manage property listings and inquiries, while the application includes authentication, role-based access, image uploads, email functionality, and an AI integration.

30.2 Explain the overall architecture
React Frontend
      ↓
Axios API Layer
      ↓
Express REST API
      ↓
Controllers
      ↓
Mongoose Models
      ↓
MongoDB Atlas

Additional services:

Cloudinary → Property images
Resend     → Email
Groq       → AI
Vercel     → Frontend deployment
Render     → Backend deployment
30.3 Why use MERN?

Property Dunia uses:

MongoDB for document-oriented property/user data
Express for the REST API
React for the frontend
Node.js for the backend runtime

This allows the project to use JavaScript throughout the main application stack.

30.4 How does authentication work?

A user logs in through the React frontend.

The request goes through Axios to the Express authentication route.

The backend validates the credentials and returns a JWT.

The frontend stores the token and uses it for authenticated API requests.

On startup, the frontend checks the authentication state.

Protected routes prevent unauthorized users from accessing protected areas.

30.5 How does a property reach the UI?
MongoDB
 ↓
Mongoose
 ↓
Property controller
 ↓
Property route
 ↓
Axios
 ↓
React state
 ↓
PropertyCard
 ↓
User
30.6 Why Zustand?

Zustand is used for global authentication state.

Instead of passing authentication data through many component levels, components can access the shared auth store directly.

The project intentionally keeps most other state local to avoid unnecessary global state.

30.7 Why Axios?

Axios provides a centralized API client.

This allows the project to configure:

API base configuration
Authentication headers
Credentials
Response/error handling

in one place.

30.8 How are property images handled?

The application uses Cloudinary for property image storage.

The frontend handles image selection/upload through its upload components, while the backend contains upload routes and middleware.

30.9 How are users separated by role?

The application supports:

User
Agent
Admin

Frontend route guards and backend authentication/authorization logic are used to protect role-specific functionality.

30.10 How is the application deployed?
React/Vite
   ↓
Vercel

Node/Express
   ↓
Render

MongoDB
   ↓
MongoDB Atlas

External services provide image storage, email, and AI functionality.

31. Current Development Focus

The immediate development focus is the homepage redesign.

The goal is not to rebuild the application architecture.

The goal is to improve:

Visual hierarchy
Homepage storytelling
Editorial layout
Typography
Spacing
Image presentation
Section variety
Real-estate brand perception

while preserving:

Existing backend
Existing APIs
Authentication
Property data flow
Wishlist behavior
Routing
Existing reusable components where appropriate
32. Current Design Principle

The homepage should feel:

Premium
Modern
Trustworthy
Professional
Editorial
Real-estate focused

The design should communicate quality through visual design and presentation rather than through fabricated claims about marketplace size, inventory, users, or transactions.

33. Document Maintenance

Update this document when there is a meaningful change to:

Architecture
Folder structure
Technology stack
Authentication flow
API structure
Database models
Deployment architecture
Product scope
Major design decisions
Major project decisions

Do not turn this file into a complete development history.

Detailed historical discussions can remain in the relevant project chats.

Source References

This document was initially consolidated from:

Current frontend/project inspection
Frontend Design & Architecture Audit
Current Project Audit
Existing backend architecture/reference discussions

The source code remains the final authority when this document becomes outdated.


### One change I intentionally made

I would **not** put every audit finding into the "current architecture" as if it were a confirmed bug. I separated them into **Current Known Issues / Technical Debt** and explicitly marked them as things to verify or future work.

That's important because this file should stay trustworthy.

Also, the **Interview Study Guide is deliberate**. This isn't just documentation for me—it becomes your own revision sheet for Property Dunia.

### What to do now

Since you're already on the feature branch, create:

```text
