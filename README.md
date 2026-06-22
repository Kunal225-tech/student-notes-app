# Student Notes App

A full-stack Notes Management Application built with **Next.js 16 App Router**, **TypeScript**, **MongoDB**, **Mongoose**, **NextAuth v5**, and **Tailwind CSS**.

## Project Goal

I built this project primarily to learn and practice modern Next.js concepts through a real-world application instead of isolated examples.

The goal was to understand how different Next.js features work together in a complete full-stack project, including authentication, database integration, server actions, dynamic routing, caching, metadata, and error handling.

---

## Concepts Learned

### Next.js App Router

* App Router architecture
* Server Components
* Client Components
* Nested Routes
* Dynamic Routes
* Layouts
* Route Handlers

### Authentication

* NextAuth v5
* GitHub OAuth Login
* Credentials Authentication
* Session Management
* Protected Routes

### Database

* MongoDB
* Mongoose
* Schema Design
* Database Relationships

### CRUD Operations

* Create Notes
* Read Notes
* Update Notes
* Delete Notes

### Server Features

* Server Actions
* revalidatePath()
* Data Fetching
* Caching Concepts

### Advanced Next.js Features

* Dynamic Metadata (`generateMetadata`)
* `notFound()`
* Error Boundaries
* Global Error Handling
* Proxy Protection
* Image Optimization with `next/image`

---

## Features

### Authentication

* User Registration
* Email/Password Login
* GitHub Login
* Logout Functionality
* Protected Dashboard

### Notes Management

* Create Notes
* View All Notes
* View Individual Notes
* Edit Notes
* Delete Notes

### UI

* Responsive Design
* Dashboard Page
* Notes Listing Page
* Individual Note View
* Edit Note Page

---

## Tech Stack

### Frontend

* Next.js 16
* React
* TypeScript
* Tailwind CSS

### Backend

* Next.js Route Handlers
* Server Actions

### Authentication

* NextAuth v5

### Database

* MongoDB
* Mongoose

---

## Folder Structure

```text
app/
├── dashboard/
├── login/
├── register/
├── notes/
│   ├── page.tsx
│   └── [id]/
│       ├── page.tsx
│       └── edit/
│           └── page.tsx
├── error.tsx
├── global-error.tsx
├── not-found.tsx

actions/
└── noteActions.ts

components/
├── NoteForm.tsx
├── EditNoteForm.tsx
├── NoteCard.tsx
├── DeleteButton.tsx
├── LogoutButton.tsx
├── SessionProvider.tsx

models/
├── User.ts
└── Note.ts

lib/
└── mongodb.ts

auth.ts
proxy.ts
```

---

## What I Learned

This project helped me understand how a complete Next.js application is structured and how modern App Router features work in practice.

Some of the most important takeaways were:

* When to use Server Components vs Client Components
* How Server Actions simplify backend logic
* How authentication works with NextAuth
* How to connect and interact with MongoDB using Mongoose
* How dynamic routes and metadata work
* How caching and revalidation work in Next.js

---

## Future Improvements

* File Upload Support
* Rich Text Editor
* Search and Filtering
* Note Categories and Tags
* Dark Mode
* Deployment to Vercel
* Role-Based Access Control

---

##
