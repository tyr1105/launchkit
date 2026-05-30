# LaunchKit - Ship your SaaS in days, not months

<p align="center">
  <strong>The production-ready Next.js SaaS boilerplate</strong><br>
  Auth + Payments + Database + Beautiful UI — Everything you need to launch.
</p>

---

## What is LaunchKit?

LaunchKit is a production-ready Next.js boilerplate that saves you weeks of setup time. It comes with authentication, payments, database, and a beautiful UI out of the box.

## Features

- **Authentication** — Google & GitHub OAuth via NextAuth.js v5
- **Payments** — Stripe subscriptions with webhooks
- **Database** — Prisma ORM with SQLite (dev) / PostgreSQL (prod)
- **Beautiful UI** — Tailwind CSS with modern design system
- **TypeScript** — Full type safety from database to UI
- **Dark Mode** — Built-in dark mode support
- **Dashboard** — Protected dashboard with settings and billing
- **Landing Page** — Convert visitors to customers

## Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Auth | NextAuth.js v5 |
| Database | Prisma + SQLite/PostgreSQL |
| Payments | Stripe |
| Icons | Lucide React |

## Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/launchkit.git
   cd launchkit
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Fill in your API keys in .env
   ```

4. **Set up the database**
   ```bash
   pnpm db:push
   ```

5. **Start developing**
   ```bash
   pnpm dev
   ```

6. **Open your browser**
   Navigate to http://localhost:3000

## Project Structure

```
launchkit/
├── prisma/
│   └── schema.prisma        # Database schema
├── src/
│   ├── app/
│   │   ├── (auth)/          # Auth pages (login, register)
│   │   ├── (dashboard)/     # Protected dashboard pages
│   │   ├── (marketing)/     # Landing page, pricing
│   │   └── api/             # API routes (auth, stripe)
│   ├── components/
│   │   ├── ui/              # Reusable UI components
│   │   ├── landing/         # Landing page sections
│   │   └── dashboard/       # Dashboard components
│   └── lib/
│       ├── auth.ts          # NextAuth configuration
│       ├── db.ts            # Prisma client singleton
│       ├── stripe.ts        # Stripe configuration
│       └── utils.ts         # Utility functions
├── .env.example
└── README.md
```

## Deployment

LaunchKit is optimized for deployment on Vercel:

1. Push your code to GitHub
2. Import the repository on Vercel
3. Add environment variables
4. Deploy!

## License

MIT License — use it for any project, personal or commercial.
