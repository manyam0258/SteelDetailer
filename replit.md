# Arteras Inc. - Steel Detailing Services Website

## Overview

This is a professional website for Arteras Inc., a steel detailing services company. The application is built as a modern full-stack web application featuring a company portfolio, service offerings, project showcases, client testimonials, and a contact form system. The site serves as both a marketing platform and lead generation tool for the business.

The application showcases steel detailing services including structural steel drawings, connection design, BIM modeling, and pre-engineered metal building (PEMB) services. It includes sections for company information, software capabilities, industry affiliations, project portfolio, and client feedback.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript for type safety and modern component development
- **Styling**: Tailwind CSS with custom design system using CSS variables for theming
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent, accessible design
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management and API data fetching
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js server framework
- **Language**: TypeScript throughout the stack for consistency
- **API Design**: RESTful endpoints for contact form submissions and data retrieval
- **Data Storage**: In-memory storage implementation with interface abstraction for future database integration
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Development**: Hot module replacement and development tooling integration

### Database Schema Design
- **ORM**: Drizzle ORM configured for PostgreSQL with type-safe database operations
- **Schema**: Defined contact submissions table with proper field validation
- **Migrations**: Drizzle Kit for database schema management and migrations
- **Validation**: Zod schemas for runtime type validation integrated with database models

### Component Architecture
- **Design System**: Modular component structure with reusable UI components
- **Layout**: Section-based layout with smooth scrolling navigation
- **Responsive Design**: Mobile-first approach with breakpoint-specific styling
- **Accessibility**: Focus on semantic HTML and ARIA compliance through Radix UI
- **Performance**: Optimized images and lazy loading considerations

### Development Workflow
- **Monorepo Structure**: Shared schema and types between client and server
- **Type Safety**: End-to-end TypeScript with shared validation schemas
- **Development Server**: Integrated Vite dev server with Express backend
- **Build Process**: Separate client and server build processes with proper bundling

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18+ with modern hooks, React DOM, React Query for data fetching
- **TypeScript**: Full TypeScript support across client and server
- **Express.js**: Web server framework with middleware support

### Database & ORM
- **Drizzle ORM**: Type-safe ORM with PostgreSQL support
- **Neon Database**: Serverless PostgreSQL database provider (@neondatabase/serverless)
- **Connection Pooling**: PostgreSQL session management (connect-pg-simple)

### UI & Styling
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **Radix UI**: Comprehensive primitive component library for accessibility
- **Lucide React**: Icon library for consistent iconography
- **shadcn/ui**: Pre-built component system built on Radix UI

### Form Handling & Validation
- **React Hook Form**: Performant form library with validation
- **Zod**: Runtime type validation and schema definition
- **@hookform/resolvers**: Integration between React Hook Form and Zod

### Development Tools
- **Vite**: Build tool and development server
- **PostCSS**: CSS processing with Autoprefixer
- **ESBuild**: Fast JavaScript bundler for production builds
- **Replit Integration**: Development environment plugins and error handling

### Utilities & Helpers
- **class-variance-authority**: Utility for building variant-based component APIs
- **clsx**: Conditional CSS class utility
- **date-fns**: Date manipulation and formatting
- **nanoid**: Unique ID generation
- **cmdk**: Command palette component library

### External Services Integration
- **Contact Form Processing**: Server-side handling of contact form submissions
- **Image Hosting**: Unsplash integration for high-quality stock photography
- **Font Loading**: Google Fonts integration (Inter font family)