# Freight Co-Pilot Dashboard

## Overview

Freight Co-Pilot is a logistics dashboard application that aggregates freight loads from multiple load boards into a unified interface. The application provides real-time load data with advanced filtering capabilities, allowing users to search, filter, and manage freight loads from various sources including DAT, Truckstop.com, 123Loadboard, Amazon Relay, and others.

The system is designed as a data-intensive utility application prioritizing efficient information scanning, clear visual hierarchy, and professional credibility for the freight industry. It features automated hourly load refresh capabilities and a comprehensive filtering system for equipment types, rates, weights, and load board sources.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing

**UI Component System:**
- Shadcn UI (New York style) with Radix UI primitives for accessible, composable components
- Tailwind CSS for utility-first styling with custom design tokens
- CVA (Class Variance Authority) for component variant management
- Dark mode support with theme toggle functionality

**Design System:**
- Material Design + Linear-inspired aesthetics
- Custom color palette with dark mode as primary (deep charcoal backgrounds)
- Typography using Inter font for UI and JetBrains Mono for monospaced data
- Specialized status badge system for load availability states
- Hover and active elevation effects for interactive elements

**State Management:**
- TanStack React Query for server state management and data fetching
- Local component state for UI interactions
- Query-based filtering system with URL parameter support

**Key Features:**
- Real-time load dashboard with card-based layout
- Multi-criteria filtering panel (load boards, equipment types, rates, weights)
- Search functionality across loads, brokers, and locations
- Load metrics display (total loads, average rate per mile, last update time)
- Responsive design with mobile considerations

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript for type-safe API development
- ESM (ES Modules) for modern JavaScript module system
- Middleware-based request/response pipeline

**API Design:**
- RESTful endpoints for load management
- GET `/api/loads` - Fetch loads with optional filtering via query parameters
- POST `/api/loads/refresh` - Manual load refresh trigger
- Query parameter-based filtering for boards, equipment, rates, weights, and search

**Data Layer:**
- Drizzle ORM for type-safe database operations
- PostgreSQL as the primary database (via Neon serverless driver)
- Schema-first approach with Drizzle-Zod integration for runtime validation
- In-memory storage implementation for development/testing

**Data Models:**
- Users table: Authentication and user management
- Loads table: Freight load information including board source, broker, origin/destination, equipment type, weight, rate, distance, status, and timestamps

**Scheduled Tasks:**
- Node-schedule for cron-based job scheduling
- Hourly automated load refresh from all configured load boards
- Load aggregation service simulating web scraping (placeholder for production API integration)

**Development Tools:**
- Vite integration for HMR (Hot Module Replacement) in development
- Custom logging middleware for API request/response tracking
- Error handling middleware with status code management

### External Dependencies

**Database:**
- Neon Serverless PostgreSQL for cloud-based database hosting
- Drizzle Kit for schema migrations and database management
- Connect-pg-simple for session storage (infrastructure present)

**UI Libraries:**
- Radix UI primitives (20+ component primitives for dialogs, dropdowns, tooltips, etc.)
- Lucide React for icon system
- date-fns for date manipulation
- cmdk for command palette functionality

**Development & Build:**
- esbuild for server-side bundling
- tsx for TypeScript execution in development
- Replit-specific plugins for development environment integration

**API Integration Notes:**
- Current implementation uses simulated load board data
- Production deployment requires integration with actual load board APIs:
  - DAT Load Board API
  - Truckstop.com API
  - 123Loadboard API
  - Amazon Relay API
  - Direct Freight Services
  - C.H. Robinson API
  - Uber Freight API
- Most load boards require authentication, API keys, and paid subscriptions

**Validation & Type Safety:**
- Zod for runtime schema validation
- Drizzle-Zod for automatic schema-to-validator generation
- TypeScript path aliases for clean imports (@/, @shared/, @assets/)