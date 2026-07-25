# Nexsite Build Configuration

## Quick Start

```bash
# Install dependencies
npm install

# Development
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Build Setup Details

This branch includes:

1. **BUILD.md** - Complete build and deployment guide
2. **.github/workflows/** - CI/CD pipeline configurations
3. **.gitignore** - Proper file exclusions

## Build Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production (Vite + esbuild) |
| `npm start` | Run production server |
| `npm run lint` | TypeScript type checking |
| `npm run preview` | Preview production build |
| `npm run clean` | Remove build artifacts |

## Tech Stack

- **Frontend**: React 19 + TypeScript + Vite + Tailwind CSS
- **Backend**: Express.js
- **Build Tools**: Vite, esbuild
- **AI**: Google GenAI
- **Database**: Firebase

## CI/CD Pipelines

Automated workflows run on push and pull requests:
- Type checking and linting
- Full production build
- Artifact storage

## Next Steps

1. Review the BUILD.md file for detailed instructions
2. Merge this branch to main when ready
3. Workflows will automatically run on all future pushes

For questions, refer to BUILD.md or the workflow files in `.github/workflows/`.
