# Project DeepStack - Setup Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL 14+
- Redis 6+ (optional, for collaboration)

### Installation

1. **Clone and Install**
```bash
cd "c:\Users\Hp\Downloads\Curriculum app\project-deepstack"
npm install
```

2. **Environment Setup**
```bash
cp .env.example .env.local
```

3. **Database Setup**
```bash
# Install Prisma CLI
npm install -g prisma

# Generate Prisma client
npm run db:generate

# Push database schema (creates tables)
npm run db:push

# Seed database with sample data
npm run db:seed
```

4. **Start Development Server**
```bash
npm run dev
```

Visit `http://localhost:3000` to see the application.

## 🛠️ Development Commands

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server

# Database
npm run db:studio    # Open Prisma Studio
npm run db:generate  # Regenerate Prisma client
npm run db:push      # Push schema changes
npm run db:seed      # Seed database

# Code Quality
npm run lint         # Run ESLint
npm run type-check   # Type checking
npm run test         # Run tests

# Analysis
npm run analyze      # Bundle analysis
```

## 📁 Project Structure

```
project-deepstack/
├── app/                    # Next.js 15 App Router
│   ├── page.tsx           # Homepage
│   ├── learn/[path]/      # Learning paths
│   └── challenge/[id]/    # Challenge IDE
├── components/
│   ├── browser-ide/       # Monaco sandbox
│   ├── collaboration/     # Real-time editing
│   └── ui/               # Reusable components
├── lib/
│   ├── types.ts          # TypeScript definitions
│   ├── utils.ts          # Utility functions
│   └── prisma.ts         # Prisma client
├── prisma/
│   └── schema.prisma     # Database schema
└── scripts/
    └── seed.ts           # Database seeding
```

## 🔧 Configuration

### Environment Variables
Copy `.env.example` to `.env.local` and configure:

```env
# Database
DATABASE_URL="postgresql://postgres:password@localhost:5432/deepstack"

# Next.js
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_WS_URL="ws://localhost:1234"

# Redis (optional)
REDIS_URL="redis://localhost:6379"
```

### Database Setup
1. Install PostgreSQL
2. Create database: `createdb deepstack`
3. Update `DATABASE_URL` in `.env.local`
4. Run `npm run db:push`

## 🚀 Features Available

### ✅ Working Features
- **Homepage** with hero, features, and stats
- **Navigation** with mobile responsiveness
- **Learning Paths** overview
- **Challenge IDE** with Monaco Editor
- **Performance Tracker** with budget monitoring
- **Security Linter** with issue detection
- **Real-time Collaboration** framework
- **Donation Transparency** dashboard

### 🔧 Core Components
- **Browser-based IDE** with Monaco Editor
- **Sandbox Environment** with iframe isolation
- **Performance Budgeting** with real-time tracking
- **Security Analysis** with anti-pattern detection
- **Database Schema** with comprehensive tracking
- **API Routes** for submissions and data

## 🎯 Learning Paths

1. **Security & Identity** 🔐
   - Fort Knox Authentication
   - JWT rotation and security patterns

2. **Database Optimization** ⚡
   - Sub-second search engine
   - Indexing and query optimization

3. **Concurrency & Infrastructure** 👷
   - Self-healing background workers
   - Message queue architecture

4. **Frontend Performance** 🚀
   - Zero-bundle dashboard
   - Core Web Vitals optimization

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Ensure PostgreSQL is running
   - Check `DATABASE_URL` in `.env.local`
   - Run `npm run db:push` to create tables

2. **Module Not Found Errors**
   - Run `npm install` to install dependencies
   - Check `tsconfig.json` paths configuration

3. **Tailwind CSS Issues**
   - Ensure `tailwind.config.js` is properly configured
   - Check `postcss.config.js` exists

4. **Prisma Issues**
   - Run `npm run db:generate` to regenerate client
   - Check schema for syntax errors

### Development Tips

- Use `npm run db:studio` to inspect database
- Check browser console for errors
- Use React DevTools for component debugging
- Monitor Network tab for API calls

## 📊 Performance Targets

- **Lighthouse Score**: 100/100
- **First Contentful Paint**: <1.0s
- **Bundle Size**: <15KB (core)
- **Query Response**: <100ms

## 🚀 Deployment

### Vercel (Recommended)
1. Connect GitHub repository
2. Configure environment variables
3. Deploy automatically

### Manual Deployment
```bash
npm run build
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Make changes
4. Test thoroughly
5. Submit pull request

## 📞 Support

- Check this guide first
- Review error messages
- Check browser console
- Create GitHub issue if needed

---

**Happy Coding! 🚀**
