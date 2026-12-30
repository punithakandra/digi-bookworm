# 📚 BookWorm – Digital Library Hub

BookWorm is a single-page web app for browsing libraries and their catalogs of books, manga, and comics. Readers can search the catalog, borrow or buy titles, track due dates and fines, and find nearby libraries. Librarians get a separate dashboard for inventory, borrowed items, and overdue returns.

> **Status: front-end prototype.** All data lives in memory and resets on page reload, login accepts any password, and payments are simulated. There is no backend or database yet. See [Current limitations](#current-limitations).

## Features

**Readers (User dashboard)**
- Browse and search books, manga, and comics across categories and genres
- Borrow or buy titles, with per-copy availability
- View active loans, due dates, and any fines
- Pay outstanding fines
- Discover nearby libraries with addresses and ratings
- Show a QR code for each library's catalog
- Upload photos of damaged books

**Librarians (Librarian dashboard)**
- View all current loans across the library
- See overdue books and the reader and contact details for each
- Manage inventory, including total and available copies

**General**
- Separate User and Librarian login tabs, each routed to its own dashboard
- Responsive layout built with Tailwind CSS and shadcn/ui components
- Client-side routing with a 404 page

## Tech stack

- [React 18](https://react.dev/) with [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) with the SWC React plugin
- [Tailwind CSS](https://tailwindcss.com/) and [shadcn/ui](https://ui.shadcn.com/) (Radix UI primitives)
- [React Router](https://reactrouter.com/) for routing
- [Sonner](https://sonner.emilkowal.ski/) for toasts and [Lucide](https://lucide.dev/) for icons
- [qrcode.react](https://github.com/zpao/qrcode.react) for library QR codes
- Also bundled for future use: [TanStack Query](https://tanstack.com/query), [React Hook Form](https://react-hook-form.com/) with [Zod](https://zod.dev/), and [Recharts](https://recharts.org/)

## Getting started

### Prerequisites

- Node.js 18 or newer (required by Vite 5)
- npm (the repo includes `package-lock.json`; `bun.lockb` is also present if you prefer Bun)

### Install and run

```bash
git clone https://github.com/punithakandra/digi-bookworm.git
cd digi-bookworm
npm install
npm run dev
```

The dev server runs at `http://localhost:8080`.

### Available scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Create a production build in `dist/` |
| `npm run build:dev` | Create a development-mode build |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint across the project |

## Demo logins

Use the **User** or **Librarian** tab on the login page. Any email and any password will work, but the placeholder addresses are:

| Role | Email |
| --- | --- |
| Reader | `user@bookworm.com` |
| Librarian | `librarian@bookworm.com` |

The role you pick must match the account's role, or you'll see an error asking you to use the other tab.

## Project structure

```
src/
├── App.tsx              # Router and app-wide providers
├── main.tsx             # Entry point
├── pages/
│   ├── Index.tsx        # Landing page
│   ├── Auth.tsx         # User / librarian login
│   ├── UserDashboard.tsx
│   ├── LibrarianDashboard.tsx
│   └── NotFound.tsx
├── components/
│   ├── BookCard.tsx     # Book tile used in catalog views
│   ├── NavLink.tsx
│   └── ui/              # shadcn/ui components
├── lib/
│   ├── api.ts           # Mock API backed by in-memory Maps and seed data
│   ├── auth.ts          # Current-user session helpers (localStorage)
│   └── utils.ts
├── hooks/               # use-mobile, use-toast
├── types/index.ts       # Shared domain types (User, Book, Library, ...)
└── assets/books/        # Cover images for the seed catalog
```

The `api` object in `src/lib/api.ts` is the boundary between the UI and data. To connect a real backend, replace its methods with HTTP calls and keep the same return types from `src/types/index.ts`.

## Current limitations

- **No persistence.** Books, loans, and fines are seeded in memory and reset on reload.
- **No real authentication.** The login check doesn't verify passwords. Don't use it to protect real data.
- **Simulated payments.** Fine payments and purchases update local state only.
- **Library QR codes** encode placeholder values (for example, `lib1-qr-code`).

## Roadmap ideas

- Back-end API and database for users, books, loans, and fines
- Real authentication and role-based access control
- Payment provider integration for purchases and fines
- Due-date reminders by email or push notification
- Live availability updates across devices

## Live demo

[Explore BookWorm Digital Library](https://khavila678-hash-bookworm-hub.vercel.app/)

## Credits

Created by K. Havila.

---

**BookWorm – Dream, Read, Achieve! 📚**
