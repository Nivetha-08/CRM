# CRM Software (Month 3 Project)

A frontend-focused **CRM (Customer Relationship Management)** application built to demonstrate real-world startup and enterprise frontend patterns such as **authentication, authorization (RBAC), permission checks, ownership-based access (own vs all), analytics, server-state handling, tables, forms, and CRUD workflows**.

This project is designed for **interview readiness and startup-level expectations**, not e-commerce or cart-based use cases.

---

## Project Overview

This CRM system focuses on **sales workflows, customer ownership, controlled access, and analytics dashboards**.

The application simulates how real CRM systems work in startups, where **sales users manage only their own customers**, while **admins control the entire system**.

---

## Roles Implemented

### Admin

-   Full system access
-   Manage users
-   View and manage all customers
-   Access dashboard and reports

### Sales

-   View only assigned customers
-   Update only own customers
-   No delete access
-   Access dashboard and reports

Each role is controlled using **RBAC + permissions + ownership rules**.

---

## Authentication & Authorization

### Authentication

-   Implemented using **mock authentication (JSON Server)**
-   Logged-in user data is stored in Redux
-   User session persists across page refresh

> This setup is intentionally frontend-focused and can be easily replaced with real authentication (JWT / Clerk) in future.

---

### Authorization (RBAC)

-   Role-Based Access Control is implemented at:  
      - Route level  
      - Feature level  
      - UI action level
    
-   Authorization checks are based on:  
      - User role  
      - Assigned permissions  
      - Resource ownership
    

---

### Permissions

Permissions are defined per role (example):

customer:read  
customer:create  
customer:update  
customer:delete  
report:read  
user:manage

Permission checks are enforced before:

-   Rendering routes
-   Displaying buttons (Create / Edit / Delete)
-   Executing mutations

---

### Ownership Rules (CRM-Specific)

This CRM enforces **ownership-based access**, a core real-world CRM concept:

-   Sales users can:  
      - Read customers where   
        `customer.assignedTo === loggedInUser.id`  
      - Update only their own customers  
      - Cannot delete customers
    
-   Admin users can:  
      - Read, update, and delete all customers
    

Ownership checks are implemented using reusable helpers:

-   `can(user, permission)`
-   `own(user, resource)`

---

## Tech Stack

### Core

-   React.js (v18)
-   TypeScript
-   Vite

### State Management

-   Redux Toolkit – client/global state
-   React Query (TanStack Query) – server state, caching, mutations

### Tables

-   TanStack Table (React Table)

Features:

-   Pagination
-   Search
-   Sorting

### Forms & Validation

-   React Hook Form
-   Zod for schema validation

### UI & Styling

-   Bootstrap 5
-   React Icons
-   Recharts (charts and analytics)

### Routing

-   React Router DOM

### Backend (Mock)

-   JSON Server
-   REST-based CRUD using fetch

---

## Features Implemented

-   Role-based authentication
-   Permission-based authorization
-   Ownership-based access control (own vs all)
-   Customer CRUD workflows
-   User management (Admin only)
-   Dashboard with business metrics
-   Reports page with analytics
-   Server-driven pagination, search, and sorting
-   Reusable table and form patterns
-   Responsive, production-style UI

---

## Dashboard Features

-   Total customers
-   Total users
-   Monthly revenue overview
-   Status-based deal summary:  
      - WON  
      - LOST  
      - NEGOTIATION

Charts are implemented using **Recharts**.

---

## Reports Page (Analytics)

The Reports page provides:

-   Monthly performance reports
-   Status-wise deal analytics
-   Revenue calculations

### Revenue Calculation Rule

Revenue = WON + NEGOTIATION  
LOST is NOT included

This rule matches real CRM business logic.

---

## Data Handling Strategy

-   Logged-in user → Redux
-   Business data → JSON Server (`db.json`)
-   Server state → React Query

### Data Relationship Example

```ts
User {    id: number    role: "ADMIN" | "SALES"  }Customer {    id: number    assignedTo: User.id    status: "WON" | "LOST" | "NEGOTIATION"  }
```

## Environment Variables

Environment variables are required for Clerk authentication.

Example:

```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxxx
```

> `Note: .env` files are excluded from GitHub using `.gitignore` for security.

---

## How to Run Locally

> **Note Important:** Since this project uses Clerk authentication, some **manual setup is required** before running the project.

### 1️⃣ Clerk Setup (Required)

-   Create a Clerk account
    
-   Create a new Clerk application
    
-   Copy the **Publishable Key (`pk_`)**
    

Create a `.env` file in the project root and paste the key inside .env:

```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxxx
```

> `.env` is intentionally excluded from GitHub for security reasons.

### 2️⃣ Create Users in Clerk Dashboard

Manually create the following users in **Clerk Dashboard → Users **→ Create User****:

-   ADMIN
    
-   MANAGER
    
-   SALES
    

For eg, email: [admin@crm.com](mailto:admin@erp.com) and password: 8 strong characters.

For each user, copy:

-   `Clerk User ID`
    
-   `Email`
    

### 3️⃣ Map Users to Roles (JSON Server)

Open `db.json` and map each Clerk user to the corresponding role:

```json
{  "clerkUserId": "user_xxx",  "email": "admin@example.com",  "role": "ADMIN"}
```

This simulates how real CRM systems map **external auth providers** to **internal role-based users**.

### 4️⃣ Run the Application

```bash
# Install dependenciesnpm install# Start JSON Servernpx json-server --watch db.json --port 3001# Start frontendnpm run dev
```

---

## Project Purpose

This project is **not an e-commerce app and does not focus on cart or payment flows**.

The main goals are:

-   Demonstrate **real-world CRM frontend architecture**
    
-   Implement **authentication, RBAC, permissions, and ownership-based access (own vs all)**
    
-   Simulate **real CRM workflows** such as sales ownership, customer management, and reporting
    
-   Build **analytics-driven pages** like dashboard and reports
    
-   Practice **production-ready React patterns** commonly used in startups
    
-   Create scalable UI patterns using **tables, forms, state management, and server-state handling**
    

---

## Security Notes

-   Clerk **Secret Keys are never exposed**
    
-   Only **publishable keys** are used on the frontend
    
-   Environment variables are not committed to GitHub
    

---

## Status

Month 3 CRM-Software Project – Completed

---

## Author

**Nivetha M**  
Frontend Developer (React .js)

---

If you are reviewing this project:

> This application is intentionally built with **frontend-heavy responsibilities** to reflect real startup workflows and interview expectations.