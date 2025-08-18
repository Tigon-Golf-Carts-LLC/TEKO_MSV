# TEKO Medium Speed Vehicles Website

## Overview

This is a comprehensive React-based corporate website for TEKO Medium Speed Vehicles (tekomsv.com), featuring 23 complete pages with professional branding, SEO optimization, and comprehensive policy documentation. The site is built with modern web technologies and follows SEO best practices to rank for "teko medium speed vehicles" and related terms. The application features a clean, professional design with mobile-first responsive layouts, complete business pages, and extensive policy framework covering all aspects of professional medium speed vehicle operations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The application uses a React-based single-page application (SPA) architecture with:
- **React 18** with TypeScript for type safety and modern component patterns
- **Wouter** for lightweight client-side routing instead of React Router
- **Vite** as the build tool and development server for fast builds and hot module replacement
- **Tailwind CSS** with shadcn/ui components for consistent, professional styling
- **Radix UI** primitives for accessible, headless UI components

### Component Structure
- **Layout System**: Centralized layout with Navigation, main content area, and Footer
- **UI Components**: Reusable shadcn/ui components (Button, Card, Dialog, etc.) following design system patterns
- **Page Components**: Individual pages for home and policy sections with SEO optimization
- **Utility Components**: Breadcrumb navigation, SEO hooks, and responsive helpers

### State Management and Data Fetching
- **TanStack Query (React Query)** for server state management and caching
- **React Hook Form** with Hookform Resolvers for form validation
- **Custom hooks** for SEO management and mobile detection
- **Local state management** using React hooks for UI state

### Styling and Design System
- **Tailwind CSS** with custom configuration and CSS variables for theming
- **Custom brand colors** defined for TEKO (blue, orange, navy, gray)
- **shadcn/ui design system** with New York style variant
- **Responsive design** with mobile-first approach
- **CSS custom properties** for consistent theming and dark mode support

### Backend Architecture
- **Express.js** server with TypeScript for API endpoints
- **In-memory storage** implementation with interface for future database integration
- **Middleware setup** for request logging, JSON parsing, and error handling
- **Vite integration** for development server and static file serving

### Database Schema
- **Drizzle ORM** with PostgreSQL dialect for database operations
- **User schema** with basic authentication fields (id, username, password)
- **Migration system** using Drizzle Kit for schema management
- **Prepared for Neon Database** or other PostgreSQL providers

### SEO and Performance Optimizations
- **Dynamic SEO management** with custom useSEO hook for meta tags
- **Structured data** with JSON-LD for organization information
- **Optimized meta tags** for search engines and social media
- **Clean URL structure** with meaningful paths for all policy pages
- **Performance optimizations** with Vite bundling and code splitting

### Error Handling and Development Tools
- **Runtime error overlay** for development debugging
- **Comprehensive error boundaries** for production error handling
- **TypeScript strict mode** for compile-time error catching
- **Toast notifications** for user feedback and success messages

## External Dependencies

### Core Framework Dependencies
- **@vitejs/plugin-react**: Vite React plugin for JSX transformation and fast refresh
- **react** and **react-dom**: Core React library and DOM renderer
- **typescript**: Static type checking and enhanced developer experience

### UI and Styling
- **@radix-ui/react-***: Complete set of accessible UI primitives (accordion, dialog, dropdown-menu, etc.)
- **tailwindcss**: Utility-first CSS framework for rapid styling
- **class-variance-authority**: Type-safe variant API for component styling
- **tailwind-merge**: Utility for merging Tailwind CSS classes efficiently

### Routing and State Management
- **wouter**: Minimalist routing library for React applications
- **@tanstack/react-query**: Server state management and caching solution
- **react-hook-form**: Performant forms library with minimal re-renders

### Database and ORM
- **drizzle-orm**: TypeScript ORM for SQL databases
- **@neondatabase/serverless**: Serverless PostgreSQL database driver
- **drizzle-kit**: CLI companion for schema management and migrations

### Development and Build Tools
- **vite**: Fast build tool and development server
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay for Replit
- **esbuild**: Fast JavaScript bundler for server-side code
- **tsx**: TypeScript execution environment for development

### Utility Libraries
- **date-fns**: Modern JavaScript date utility library
- **clsx**: Utility for constructing className strings conditionally
- **nanoid**: Secure URL-friendly unique string ID generator
- **zod**: TypeScript-first schema validation library