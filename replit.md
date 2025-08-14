# Overview

Nova Cruz Segura is a community safety platform designed for the city of Nova Cruz. The application provides risk monitoring, incident reporting, and a wanted persons gallery to enhance public security awareness. It features a mobile-first Progressive Web Application (PWA) architecture with offline capabilities, built as a full-stack TypeScript application using React for the frontend and Express.js for the backend.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client is built with **React** using **Vite** as the build tool and bundler. The UI framework is **shadcn/ui** with **Tailwind CSS** for styling, providing a modern, responsive design system. The application uses **Wouter** for client-side routing instead of React Router, keeping the bundle size minimal. State management is handled through **TanStack Query** (formerly React Query) for server state and local React state for UI interactions.

The application follows a mobile-first design approach with a bottom navigation pattern suitable for mobile devices. It implements PWA capabilities through service workers, enabling offline functionality and app-like experiences on mobile devices.

## Backend Architecture
The server is built with **Express.js** and follows a RESTful API architecture. The application uses **TypeScript** throughout for type safety. The server implements a simple middleware-based architecture with centralized error handling and request logging.

Currently, the application uses an in-memory storage implementation for development, but is structured to easily switch to a database backend through the IStorage interface pattern. The storage layer is abstracted to support future database integration.

## Data Storage Design
The application uses **Drizzle ORM** with **PostgreSQL** for database operations, though the current implementation includes a memory storage fallback for development. The database schema defines three main entities:
- **Neighborhoods**: Track different areas with associated risk levels
- **Reports**: Store incident reports with categories and locations
- **Wanted Persons**: Manage information about wanted individuals

The schema uses PostgreSQL enums for risk levels (low, medium, high) and report categories (transito, comunidade, procurado), ensuring data consistency.

## API Structure
The REST API provides endpoints for:
- **Neighborhoods**: GET /api/neighborhoods, PATCH /api/neighborhoods/:name/risk
- **Reports**: GET /api/reports, POST /api/reports
- **Wanted Persons**: GET /api/wanted, PATCH /api/wanted/:id/captured, PATCH /api/wanted/:id/last-seen

All endpoints follow REST conventions with proper HTTP status codes and JSON responses.

## Development and Deployment
The application uses a monorepo structure with shared TypeScript types between client and server through a `shared` directory. The build process separates client and server builds, with the client building to static files and the server bundling with **esbuild**. The development setup includes hot module replacement and error overlays for efficient development.

# External Dependencies

## UI and Styling
- **@radix-ui/***: Comprehensive set of unstyled, accessible UI primitives
- **shadcn/ui**: Pre-built components built on top of Radix UI
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Utility for handling conditional CSS classes
- **lucide-react**: Modern icon library

## State Management and Data Fetching
- **@tanstack/react-query**: Powerful data synchronization for React
- **wouter**: Minimalist routing library for React

## Database and ORM
- **drizzle-orm**: TypeScript ORM for SQL databases
- **drizzle-zod**: Integration between Drizzle and Zod for validation
- **@neondatabase/serverless**: Neon database connector for serverless environments

## Forms and Validation
- **@hookform/resolvers**: Validation resolvers for React Hook Form
- **zod**: Schema validation library

## Development Tools
- **vite**: Fast build tool and development server
- **typescript**: Type-safe JavaScript development
- **esbuild**: Fast JavaScript bundler for production builds

## PWA and Service Workers
- Custom service worker implementation for offline functionality
- Web App Manifest for native app-like installation experience