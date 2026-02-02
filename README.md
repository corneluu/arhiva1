# Mission-Critical Archive Application

A "Zero Trust" digital archive for long-term preservation of images and videos.

## Architecture

- **Frontend**: Next.js (TypeScript, Tailwind) - `apps/web`
- **Backend**: NestJS (TypeScript) - `apps/api`
- **Database**: PostgreSQL
- **Storage**: Hybrid S3 (AWS + Backblaze B2)

## Development

### Prerequisites
- Node.js >= 18
- pnpm
- Docker & Docker Compose

### Getting Started

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Start infrastructure:
   ```bash
   docker-compose up -d
   ```

3. Run development server:
   ```bash
   turbo run dev
   ```

## Project Structure
- `apps/web`: Public facing application and Admin Dashboard.
- `apps/api`: Core business logic, upload handling, and review state machine.
