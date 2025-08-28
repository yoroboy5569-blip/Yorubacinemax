# Replit.md

## Overview

Yoruba Cinemax is a full-stack movie streaming platform built for showcasing Yoruba Nigerian cinema. The application features a modern React frontend with a Node.js/Express backend, designed to provide users with an intuitive interface for browsing, searching, and discovering Yoruba movies. The platform includes an admin panel for content management, user comments system, and comprehensive website settings.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The frontend uses **React 18** with **TypeScript** in a single-page application (SPA) architecture. Key design decisions:

- **Component Library**: Utilizes shadcn/ui components built on Radix UI primitives for consistent, accessible UI components
- **Styling**: Tailwind CSS with a custom Nigerian-inspired design system featuring green and gold color schemes
- **State Management**: React Query (TanStack Query) for server state management and data fetching
- **Routing**: React Router for client-side navigation
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
The backend follows a **RESTful API** pattern using Express.js:

- **Server Framework**: Express.js with TypeScript for type safety
- **Database ORM**: Drizzle ORM for type-safe database operations
- **API Structure**: RESTful endpoints for movies, comments, and settings management
- **File Organization**: Clean separation between routes, storage layer, and database configuration

### Data Storage Solutions
The application uses **PostgreSQL** as the primary database:

- **Database**: PostgreSQL via Neon serverless for scalability
- **Schema**: Drizzle schema with three main tables: movies, comments, and website_settings
- **Migrations**: Drizzle Kit for database schema management
- **Connection**: Connection pooling for optimal performance

### Authentication and Authorization
Simple password-based admin authentication:

- **Admin Access**: Single admin password stored in website settings
- **Session Management**: Client-side session storage for admin state
- **Authorization**: Route-based protection for admin dashboard access

### External Dependencies

**Database Services:**
- Neon Database (PostgreSQL serverless)
- Drizzle ORM for database operations

**Frontend Libraries:**
- React 18 with TypeScript
- Radix UI for accessible component primitives
- Tailwind CSS for styling
- React Query for data fetching
- React Router for navigation

**Backend Dependencies:**
- Express.js for server framework
- Drizzle ORM for database operations
- Zod for schema validation

**Development Tools:**
- Vite for frontend building
- TypeScript for type safety
- ESBuild for backend bundling
- Replit-specific plugins for development environment

The architecture prioritizes type safety, performance, and maintainability while keeping the codebase simple and focused on the core movie streaming functionality.