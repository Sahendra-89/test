# UserHub — User Management Dashboard

A **production-ready**, full-featured **CRUD application** built with **React 19 + Vite**. Manage users seamlessly with a stunning dark-themed dashboard powered by the [JSONPlaceholder API](https://jsonplaceholder.typicode.com).

![UserHub Preview](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?style=for-the-badge&logo=react-router)

---

## ✨ Features

| Feature | Description |
|---|---|
| 📋 **User Listing** | Responsive card grid with name, email, and phone |
| 🔍 **Live Search** | Filter users by name in real-time |
| ➕ **Create User** | Modal form with validation and POST request |
| ✏️ **Edit User** | Pre-filled modal form with PUT request |
| 🗑️ **Delete User** | Confirmation dialog and DELETE request |
| 👤 **User Details** | Full profile page at `/users/:id` |
| 🔔 **Toast Notifications** | Success/error feedback on every action |
| ⏳ **Loading States** | Animated spinner during API calls |
| ❌ **Error Handling** | Network error messages with retry option |
| 📱 **Responsive** | Mobile-first design for all screen sizes |

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/userhub.git
cd userhub

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build for production (outputs to `dist/`) |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint checks |

---

## 🗂️ Project Structure

```
src/
├── components/              # Reusable UI components
│   ├── Navbar.jsx           # Top navigation bar
│   ├── Navbar.module.css
│   ├── UserCard.jsx         # Single user card with actions
│   ├── UserCard.module.css
│   ├── UserList.jsx         # Responsive grid of UserCards
│   ├── UserList.module.css
│   ├── UserForm.jsx         # Create/Edit modal form
│   ├── UserForm.module.css
│   ├── SearchBar.jsx        # Controlled search input
│   ├── SearchBar.module.css
│   ├── Loader.jsx           # Animated loading spinner
│   ├── Loader.module.css
│   ├── ConfirmDialog.jsx    # Delete confirmation modal
│   ├── ConfirmDialog.module.css
│   ├── Toast.jsx            # Auto-dismissing notifications
│   └── Toast.module.css
│
├── pages/                   # Route-level page components
│   ├── Home.jsx             # / — Dashboard with user list
│   ├── Home.module.css
│   ├── UserDetails.jsx      # /users/:id — Full profile view
│   └── UserDetails.module.css
│
├── services/
│   └── api.js               # Axios instance + API functions
│
├── hooks/
│   └── useUsers.js          # Custom hook for CRUD operations
│
├── utils/
│   └── validators.js        # Form validation logic
│
├── App.jsx                  # Router configuration
├── main.jsx                 # React DOM entry point
└── index.css                # Global styles + CSS reset
```

---

## 🌐 API Reference

This application uses [JSONPlaceholder](https://jsonplaceholder.typicode.com) as a free REST API.

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/users` | Fetch all users |
| `GET` | `/users/:id` | Fetch a single user |
| `POST` | `/users` | Create a new user |
| `PUT` | `/users/:id` | Update an existing user |
| `DELETE` | `/users/:id` | Delete a user |

> **Note:** JSONPlaceholder is a mock API. POST, PUT, and DELETE operations return fake responses and do not actually persist data. The UI is updated optimistically to simulate real-world behavior.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | UI library |
| **Vite 6** | Build tool & dev server |
| **React Router DOM 7** | Client-side routing |
| **Axios** | HTTP requests |
| **React Icons** | Icon library |
| **CSS Modules** | Scoped component styles |

---

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and sign in.
3. Click **"New Project"** → Import your GitHub repository.
4. Vercel auto-detects Vite — no configuration needed.
5. Click **Deploy**. ✅

### Deploy to Netlify

1. Push your code to GitHub.
2. Go to [netlify.com](https://netlify.com) and sign in.
3. Click **"Add new site"** → **"Import an existing project"**.
4. Connect GitHub and select your repository.
5. Set build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
6. Click **Deploy site**. ✅

### Manual Build

```bash
# Build production bundle
npm run build

# Preview the build locally
npm run preview
```

The `dist/` directory contains the production-ready files.

---

## 🎨 Design Highlights

- **Dark Mode First** — Deep navy/slate color palette (`#0a0f1e` base)
- **Glassmorphism** — Blurred backdrops on modals and navbar
- **Gradient Avatars** — Deterministic color gradients per user
- **Micro-animations** — Cards lift on hover, modals slide in
- **Inter Font** — Clean, modern sans-serif from Google Fonts
- **Dot Grid Background** — Subtle CSS background pattern for depth

---

## 📄 License

MIT License © 2024 UserHub
