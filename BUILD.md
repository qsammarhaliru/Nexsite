# Nexsite Build Guide

## Project Overview
Nexsite is a construction technology platform built with React, TypeScript, Vite, and Express.js.

## Prerequisites
- Node.js 20.x or higher
- npm 10.x or higher

## Installation

```bash
# Install dependencies
npm install
```

## Development

```bash
# Start development server
npm run dev
```

This runs the development server with hot module reloading using Vite and starts the Express server with tsx.

## Building

### Full Production Build
```bash
npm run build
```

This command:
1. Builds the React app with Vite
2. Bundles the Express server with esbuild

### Output
- **Client**: `dist/` - Static assets and bundled client code
- **Server**: `dist/server.cjs` - Compiled Express server

## Production

```bash
# Start production server
npm start
```

This runs the built server from `dist/server.cjs`.

## Other Commands

```bash
# Type checking
npm run lint

# Preview production build locally
npm run preview

# Clean build artifacts
npm run clean
```

## Build Configuration Files

- **vite.config.ts** - Vite bundler configuration
- **tsconfig.json** - TypeScript compiler options
- **package.json** - Dependencies and scripts
- **.github/workflows** - CI/CD pipelines

## CI/CD

Automated builds run on:
- Push to `main` or `build-setup` branches
- Pull requests to `main` branch

See `.github/workflows/` for workflow definitions.

## Troubleshooting

### Build fails with module not found
```bash
# Clean and reinstall
npm run clean
rm -rf node_modules package-lock.json
npm install
npm run build
```

### TypeScript errors
```bash
# Run type check
npm run lint
```

### Port already in use
The development server uses port 5173 by default. Change it in `vite.config.ts` if needed.

## Technologies

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS
- **Backend**: Express.js, Node.js
- **Tooling**: esbuild, Tailwind CSS, Motion
- **AI Integration**: Google GenAI
- **Database**: Firebase
- **Icons**: Lucide React

## Additional Resources

- [Vite Documentation](https://vitejs.dev)
- [React Documentation](https://react.dev)
- [Express.js Documentation](https://expressjs.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
