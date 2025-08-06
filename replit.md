# Overview

This is a B2B wine distribution system called "GRAND CRU B2B" built as a full-stack web application. The system provides a comprehensive platform for managing wine inventory, processing orders, handling customer relationships, and generating business analytics for wine distributors. It features a modern React frontend with a robust Express backend, PostgreSQL database integration, and professional authentication through Replit Auth.

# User Preferences

Preferred communication style: Simple, everyday language.
Language preference: Portuguese (Português).

# System Architecture

## Frontend Architecture
The client-side is built with React 18 using TypeScript and modern development practices. The architecture follows a component-based design pattern with:

- **UI Framework**: Built on shadcn/ui components with Radix UI primitives for accessibility and consistent design
- **Styling**: Tailwind CSS with custom wine-themed color palette and responsive design
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation schemas
- **Build Tool**: Vite for fast development and optimized production builds

The frontend is organized into logical modules:
- Pages for different business functions (dashboard, products, orders, customers, reports, settings)
- Reusable UI components following atomic design principles
- Custom hooks for authentication and mobile responsiveness
- Centralized API client with error handling and authentication

## Backend Architecture
The server follows a RESTful API design pattern built with Express.js and TypeScript:

- **Framework**: Express.js with middleware for JSON parsing, CORS, and request logging
- **Authentication**: Integrated Replit Auth with OpenID Connect for secure user sessions
- **Database Layer**: Drizzle ORM with type-safe database operations and schema definitions
- **Session Management**: PostgreSQL-backed sessions with connect-pg-simple
- **API Structure**: Route-based organization with authentication middleware protection
- **Error Handling**: Centralized error handling with proper HTTP status codes

The backend implements a storage abstraction layer that provides:
- User management (required for Replit Auth integration)
- Product catalog management with filtering and search
- Customer relationship management
- Order processing and tracking
- Shopping cart functionality
- Dashboard metrics and analytics

## Data Storage
The system uses PostgreSQL as the primary database with Drizzle ORM for type-safe database interactions:

- **Database Provider**: Neon serverless PostgreSQL with connection pooling
- **Schema Management**: Drizzle Kit for migrations and schema evolution
- **Data Models**: Comprehensive schemas for users, products, customers, orders, cart items, and sessions
- **Relationships**: Proper foreign key relationships between entities
- **Indexing**: Optimized for query performance on frequently accessed data

Key data entities include:
- Products with detailed wine information (type, region, vintage, pricing)
- Customers with business classification and contact details
- Orders with item tracking and status management
- Users with role-based access control
- Sessions for secure authentication state

## Authentication and Authorization
The system implements enterprise-grade authentication through Replit Auth:

- **Identity Provider**: Replit OpenID Connect integration
- **Session Management**: Secure server-side sessions with PostgreSQL storage
- **Middleware Protection**: Route-level authentication guards
- **User Profiles**: Integration with Replit user profiles and metadata
- **Security**: HTTPS-only cookies and CSRF protection

# External Dependencies

## Core Infrastructure
- **Neon Database**: Serverless PostgreSQL hosting for scalable data storage
- **Replit Auth**: Enterprise authentication service with OpenID Connect
- **Drizzle ORM**: Type-safe database toolkit for PostgreSQL interactions

## Frontend Libraries
- **React Ecosystem**: React 18, TypeScript, Vite for modern development experience
- **UI Components**: shadcn/ui built on Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom design system
- **State Management**: TanStack Query for server state and caching
- **Routing**: Wouter for lightweight client-side navigation
- **Forms**: React Hook Form with Zod schema validation
- **Date Handling**: date-fns for date manipulation and formatting

## Backend Libraries
- **Express.js**: Web framework with middleware ecosystem
- **Database**: Drizzle ORM, Neon serverless PostgreSQL driver
- **Authentication**: Passport.js with OpenID Connect strategy
- **Session Storage**: express-session with PostgreSQL store
- **Utilities**: Lodash, memoizee for caching, nanoid for ID generation

## Development Tools
- **Build System**: Vite with React plugin and error overlay
- **TypeScript**: Strict type checking across the entire codebase
- **CSS Processing**: PostCSS with Tailwind CSS and Autoprefixer
- **Development**: tsx for TypeScript execution, esbuild for production builds