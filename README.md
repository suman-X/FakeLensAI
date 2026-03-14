# Veritas AI Insights

Veritas AI Insights is a frontend web app for deepfake detection and media analysis. It supports image and video analysis workflows with a modern React UI and Supabase integration.

## Tech Stack

- Frontend: React 18 + TypeScript
- Build Tool: Vite 5
- Styling: Tailwind CSS + tailwindcss-animate
- UI Components: Radix UI primitives + shadcn-style component patterns
- Routing: React Router DOM
- State/Data: TanStack React Query
- Backend Integration: Supabase JavaScript SDK
- Forms/Validation: React Hook Form + Zod
- Charts/Visuals: Recharts
- PDF Reporting: jsPDF
- Testing: Vitest + Testing Library + jsdom
- Linting: ESLint + typescript-eslint

## Project Structure

- `src/pages`: Main route pages (`Index`, `ImageAnalysis`, `VideoAnalysis`)
- `src/components`: Reusable UI and feature components
- `src/lib`: Analysis helpers, API utilities, report generation
- `src/integrations/supabase`: Supabase client setup and generated types
- `supabase/functions`: Edge function source (`analyze-media`)
- `supabase/migrations`: SQL migration files

## Prerequisites

- Node.js 18 or later (Node.js 20 LTS recommended)
- npm 9 or later
- Git

## A To Z Setup and Usage

1. Clone the repository.

```bash
git clone <your-repo-url>
cd veritas-ai-insights-main
```

2. Install dependencies.

```bash
npm install
```

3. Create your environment file.

- Create a `.env` file in the project root.
- Add these variables:

```env
VITE_SUPABASE_URL="https://<your-project-ref>.supabase.co"
VITE_SUPABASE_PUBLISHABLE_KEY="<your-anon-publishable-key>"
VITE_SUPABASE_PROJECT_ID="<your-project-id>"
```

4. Start the development server.

```bash
npm run dev
```

5. Open the app in your browser.

- Vite shows a local URL in terminal, usually `http://localhost:5173`.

6. Use the app.

- Navigate to image or video analysis pages.
- Upload media files using the upload/dropzone UI.
- Wait for analysis to complete and review scores/timeline/details.
- Export reports if needed.

7. Run lint checks before commit.

```bash
npm run lint
```

8. Run tests.

```bash
npm run test
```

9. Build production assets.

```bash
npm run build
```

10. Preview production build locally.

```bash
npm run preview
```

## Available Scripts

- `npm run dev`: Start Vite dev server
- `npm run build`: Build for production
- `npm run build:dev`: Build with development mode
- `npm run preview`: Preview production build
- `npm run lint`: Run ESLint
- `npm run test`: Run tests once with Vitest
- `npm run test:watch`: Run tests in watch mode

## Troubleshooting

- App fails at startup: verify `.env` variable names and values.
- Supabase calls fail: confirm project URL/key and network access.
- Blank page after build: run `npm run preview` and check browser console errors.
- Test failures: run `npm run test` and verify `src/test/setup.ts` setup.

## Notes

- Keep secrets out of source control.
- Use `.env.local` for local-only overrides if needed.
