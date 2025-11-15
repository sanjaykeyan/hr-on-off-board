# 🚀 HR Agentic Employee Onboarding System

An intelligent, AI-powered employee onboarding platform that automates HR processes using advanced AI agents and conversational interfaces.

## 📋 Phase 1 Completed Features

### ✅ Project Foundation
- ✨ Next.js 14+ with TypeScript
- 🎨 Tailwind CSS v4 configured
- 🧩 shadcn/ui component library integrated
- 📝 Prettier and ESLint configured
- 🔄 GitHub Actions CI/CD pipeline

### ✅ Authentication & Authorization
- 🔐 Clerk authentication integrated
- 👥 Role-Based Access Control (RBAC)
  - Super Admin
  - HR Manager
  - Department Manager
  - New Employee
- 🔒 Protected routes with middleware
- 📄 Custom sign-in/sign-up pages

### ✅ Database Architecture
- 🐘 Prisma ORM configured for NeonDB (PostgreSQL)
- 📊 Comprehensive schema design:
  - Users (synced with Clerk)
  - Employees
  - Departments
  - Workflows & Workflow Stages
  - Tasks & Task Dependencies
  - Documents
  - Equipment & Equipment Assignments
  - Agent Logs
  - Conversations & Messages (AI chat)
  - Voice Interactions

### ✅ UI Components & Layout
- 🎯 Core layout components:
  - Responsive Header with notifications
  - Collapsible Sidebar with navigation
  - Professional Footer
- 🎨 shadcn/ui components installed:
  - Button, Card, Input, Label
  - Select, Textarea, Skeleton
  - Dialog, Dropdown Menu, Avatar
  - Badge, Separator, Tabs
- ⏳ Loading states and skeleton screens
- 📱 Fully responsive design

### ✅ Dashboard
- 📊 Statistics overview
- 📈 Recent activities feed
- ✅ Upcoming tasks list
- ⚡ Quick action buttons

## 🛠 Tech Stack

### Frontend
- **Framework:** Next.js 14+ (App Router, Server Components)
- **Styling:** Tailwind CSS v4
- **UI Components:** shadcn/ui
- **Icons:** Lucide React
- **TypeScript:** Full type safety

### Backend
- **API:** Next.js API Routes
- **Database:** NeonDB (Serverless PostgreSQL)
- **ORM:** Prisma
- **Authentication:** Clerk

### DevOps
- **Hosting:** Vercel (ready)
- **CI/CD:** GitHub Actions
- **Version Control:** Git

## 📦 Installation

### Prerequisites
- Node.js 20+
- npm or yarn
- Git

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd hr-on-off-board
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Copy `.env.example` to `.env.local`
   - Fill in your credentials:
     - Clerk API keys (from https://clerk.com)
     - NeonDB connection strings (from https://neon.tech)

4. **Set up the database**
   ```bash
   # Generate Prisma Client
   npx prisma generate
   
   # Push schema to database (development)
   npx prisma db push
   
   # OR create migration (production)
   npx prisma migrate dev --name init
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔑 Environment Variables

Required environment variables in `.env.local`:

```env
# Application
NODE_ENV=development
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Database (NeonDB)
DATABASE_URL=postgresql://...
DIRECT_URL=postgresql://...

# Authentication (Clerk)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/onboarding
```

## 🎯 Getting Started with Clerk

1. **Create a Clerk account**
   - Visit https://clerk.com
   - Sign up for a free account

2. **Create a new application**
   - In Clerk dashboard, create a new application
   - Choose "Next.js" as your framework

3. **Configure authentication**
   - Enable Email + Password authentication
   - Optionally enable social providers (Google, GitHub, etc.)

4. **Set up user metadata**
   - Go to "User & Authentication" → "Metadata"
   - Add custom field: `role` (string)
   - Use this for RBAC

5. **Copy API keys**
   - Get your publishable key and secret key
   - Add them to `.env.local`

## 🗄 Database Setup with NeonDB

1. **Create a NeonDB account**
   - Visit https://neon.tech
   - Sign up for a free account

2. **Create a new project**
   - Create a new project/database
   - Choose your region

3. **Get connection strings**
   - Copy the connection string (pooled)
   - Copy the direct connection string
   - Add both to `.env.local`

4. **Initialize database**
   ```bash
   npx prisma db push
   ```

## 📁 Project Structure

```
hr-on-off-board/
├── app/
│   ├── (dashboard)/          # Dashboard routes (protected)
│   │   ├── dashboard/        # Main dashboard
│   │   └── layout.tsx        # Dashboard layout with sidebar
│   ├── sign-in/              # Sign in page
│   ├── sign-up/              # Sign up page
│   ├── layout.tsx            # Root layout with Clerk provider
│   ├── page.tsx              # Landing page
│   └── globals.css           # Global styles with design tokens
├── components/
│   ├── layout/               # Layout components
│   │   ├── header.tsx        # App header
│   │   ├── sidebar.tsx       # Navigation sidebar
│   │   └── footer.tsx        # App footer
│   └── ui/                   # shadcn/ui components
│       ├── button.tsx
│       ├── card.tsx
│       ├── loading.tsx       # Loading states
│       └── ...
├── lib/
│   ├── auth.ts               # RBAC utilities
│   ├── prisma.ts             # Prisma client
│   └── utils.ts              # Helper utilities
├── prisma/
│   └── schema.prisma         # Database schema
├── .github/
│   └── workflows/
│       └── ci-cd.yml         # CI/CD pipeline
├── .env.local                # Environment variables (create this)
├── .env.example              # Example environment variables
├── middleware.ts             # Clerk auth middleware
└── package.json              # Dependencies
```

## 🚀 Available Scripts

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run start            # Start production server

# Code Quality
npm run lint             # Run ESLint
npm run format           # Format code with Prettier
npm run format:check     # Check code formatting
npm run type-check       # TypeScript type checking

# Database
npx prisma studio        # Open Prisma Studio (DB GUI)
npx prisma generate      # Generate Prisma Client
npx prisma db push       # Push schema to DB (dev)
npx prisma migrate dev   # Create migration
```

## 🎨 Design System

### Brand Colors
- **Primary:** Blue (#3B82F6)
- **Secondary:** Purple (#A855F7)
- **Accent:** Pink (#EC4899)

### Design Tokens
All design tokens are configured in `app/globals.css` using CSS variables:
- Colors (light and dark mode)
- Border radius
- Spacing
- Typography

### Components
All UI components are from shadcn/ui and can be customized via `components/ui/`.

## 🔐 Role-Based Access Control

### Roles
1. **Super Admin** - Full system access
2. **HR Manager** - Manage employees, workflows, documents
3. **Department Manager** - Manage department employees and tasks
4. **New Employee** - Access own onboarding dashboard

### Usage Example
```typescript
import { requireRole, UserRole } from "@/lib/auth";

// In a Server Component or API Route
await requireRole([UserRole.HR_MANAGER, UserRole.SUPER_ADMIN]);
```

## 📊 Database Models

Key models in the database:
- **User** - Authentication and user profiles
- **Employee** - Employee records with onboarding status
- **Department** - Organizational departments
- **Workflow** - Onboarding workflow templates
- **Task** - Individual tasks with dependencies
- **Document** - Document management with approval flow
- **Conversation** - AI chat conversations
- **Message** - Chat messages
- **VoiceInteraction** - Voice AI interaction logs

## 🔄 Next Steps (Phase 2)

- [ ] Employee management dashboard
- [ ] Onboarding workflow builder
- [ ] Task management system
- [ ] Document upload and management
- [ ] AI agent integration (Anthropic Claude)
- [ ] Voice AI (Eleven Labs)

## 📝 Development Roadmap

See [DEVELOPMENT_ROADMAP.md](./DEVELOPMENT_ROADMAP.md) for the complete development plan.

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Run tests and linting
4. Submit a pull request

## 📄 License

This project is private and proprietary.

## 🆘 Support

For issues and questions:
- Check the documentation
- Review the [DEVELOPMENT_ROADMAP.md](./DEVELOPMENT_ROADMAP.md)
- Contact the development team

---

Built with ❤️ using Next.js, TypeScript, and AI
