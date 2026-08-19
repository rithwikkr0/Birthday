# APPA - A 41st Birthday Celebration Website

This is a premium, cinematic Kannada birthday website dedicated to Manjunath on his 41st birthday.

## Tech Stack
- React 18
- Vite
- TypeScript
- Tailwind CSS v4
- Framer Motion for animations
- Lucide React for icons

## Project Structure
- `src/components/`: Core UI components (Hero, Countdown, Timeline, MemoryGallery, etc.)
- `src/data/`: Data structures containing family details, photos, timeline, and messages.
- `src/hooks/`: Custom React hooks for functionality like countdown and scroll reveal.
- `public/photos/`: Static assets for photos.

## Local Development
1. Clone the repository
2. Install dependencies: `npm install`
3. Run the development server: `npm run dev`
4. Build the project: `npm run build`

## Photo Organization System
- Photos are stored in `public/photos/`.
- Original high-res and optimized photos can be found in `family-photos/`.
- The `src/data/photos.ts` file acts as the database, categorizing and mapping each photo ID to its file, category, and related sections.

## Family Label System
Labels represent family members in photos:
- `F`: Father (Manjunatha)
- `W`: Mother (Shobharani)
- `ELD`: First Daughter (Hemashree)
- `TD1`: Twin Daughter (Dharani)
- `TD2`: Twin Daughter (Dharshini)

## How to replace placeholder messages
1. Open `src/data/messages.ts`.
2. Locate the messages with `isPlaceholder: true`.
3. Replace the `messageKannada` content with real, heartfelt messages.
4. Set `isPlaceholder: false`.

## Build Commands
- `npm run dev` — Start the local development server.
- `npm run build` — Build the production application.
- `npm run preview` — Preview the built production application.

## Vercel Deployment Instructions
1. Push this repository to GitHub.
2. Sign in to Vercel and create a new project.
3. Import the GitHub repository.
4. Set the Framework Preset to `Vite`.
5. Deploy.

## Privacy Note
The repository contains private family photographs. Do not share publicly without proper consent.
