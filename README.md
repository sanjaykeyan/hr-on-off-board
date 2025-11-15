# 🚀 HR Agentic Employee Onboarding System

An intelligent, AI-powered employee onboarding platform that automates HR processes using advanced AI agents and conversational interfaces.

## 🎯 Project Status

**Phase 1: Foundation & Core Setup - ✅ COMPLETE**

All foundational components are built and ready. See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for quick start instructions.

## ✨ Current Features (Phase 1)

- ✅ Next.js 14+ with TypeScript & App Router
- ✅ Tailwind CSS v4 + shadcn/ui component library
- ✅ Clerk authentication with RBAC (4 user roles)
- ✅ Prisma ORM + NeonDB PostgreSQL database
- ✅ Comprehensive database schema (14+ models)
- ✅ Responsive dashboard with sidebar navigation
- ✅ Beautiful landing page with animations
- ✅ GitHub Actions CI/CD pipeline
- ✅ ESLint + Prettier code quality tools
- ✅ Loading states and skeleton screens

## 🏗 Architecture

### Tech Stack
- **Frontend:** Next.js 14+, TypeScript, Tailwind CSS, shadcn/ui
- **Backend:** Next.js API Routes, Prisma ORM
- **Database:** NeonDB (Serverless PostgreSQL)
- **Auth:** Clerk (with RBAC)
- **AI (Coming):** Anthropic Claude, LangChain, Eleven Labs
- **Hosting:** Vercel

### User Roles
1. **Super Admin** - Full system access
2. **HR Manager** - Manage employees, workflows, documents
3. **Department Manager** - Manage department employees and tasks
4. **New Employee** - Access own onboarding dashboard

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- npm or yarn
- Clerk account (free)
- NeonDB account (free)

### Installation

1. **Clone and install**
   ```bash
   git clone <your-repo>
   cd hr-on-off-board
   npm install
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your Clerk and NeonDB credentials
   ```

3. **Initialize database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

📖 **Detailed setup instructions:** See [SETUP_GUIDE.md](./SETUP_GUIDE.md)

## 📁 Project Structure

```
hr-on-off-board/
├── app/
│   ├── (dashboard)/          # Protected dashboard routes
│   ├── sign-in/              # Authentication pages
│   ├── sign-up/
│   └── page.tsx              # Landing page
├── components/
│   ├── layout/               # Header, Sidebar, Footer
│   └── ui/                   # shadcn/ui components
├── lib/
│   ├── auth.ts               # RBAC utilities
│   ├── prisma.ts             # Database client
│   └── utils.ts              # Helpers
├── prisma/
│   └── schema.prisma         # Database schema
└── middleware.ts             # Auth middleware
```

## 📊 Database Schema

The system includes comprehensive models for:
- Users & Employees
- Departments & Teams
- Workflows & Stages
- Tasks & Dependencies
- Documents & Approvals
- Equipment Assignments
- AI Agent Logs
- Conversations & Messages
- Voice Interactions

## 🎨 Design System

### Brand Colors
- Primary: Blue (#3B82F6)
- Secondary: Purple (#A855F7)  
- Accent: Pink (#EC4899)

All components follow a consistent design system with:
- Light/dark mode support
- Responsive layouts
- Accessible UI patterns
- Loading states
- Error handling

## 🔐 Authentication & Authorization

Powered by Clerk with:
- Email/password authentication
- Social OAuth (ready to enable)
- Role-based access control
- Protected routes
- Session management
- User metadata for roles

## 🗺 Development Roadmap

### ✅ Phase 1: Foundation (Weeks 1-2) - COMPLETE
- Project setup and configuration
- Authentication and RBAC
- Database schema design
- UI framework and components
- Dashboard layout

### 🔄 Phase 2: Core Features (Weeks 3-5) - NEXT
- Employee management dashboard
- Onboarding workflow builder
- Task management system
- Document upload and management
- Analytics and reporting

### 🤖 Phase 3: AI Agents (Weeks 6-8)
- Anthropic Claude integration
- LangChain/LangGraph framework
- 5 specialized AI agents
- Conversational AI interface
- Voice AI (Eleven Labs)

See [DEVELOPMENT_ROADMAP.md](./DEVELOPMENT_ROADMAP.md) for complete details.

## 📝 Available Scripts

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run start            # Start production server

# Code Quality
npm run lint             # Run ESLint
npm run format           # Format with Prettier
npm run type-check       # TypeScript checking

# Database
npx prisma studio        # Visual DB browser
npx prisma generate      # Generate client
npx prisma db push       # Sync schema
```

## 📚 Documentation

- **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** - Quick start guide
- **[PHASE1_COMPLETE.md](./PHASE1_COMPLETE.md)** - Phase 1 details
- **[DEVELOPMENT_ROADMAP.md](./DEVELOPMENT_ROADMAP.md)** - Full roadmap

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Run linting and tests
4. Submit a pull request

## 📄 License

Private and proprietary.

---

Built with ❤️ using Next.js, TypeScript, Prisma, Clerk, and AI
