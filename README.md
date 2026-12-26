# Hardcade Elite Conglomerate RPG v4.0

## Vision
1. Premium stack for visuals and audio that feels enterprise grade with a cyberpunk aesthetic.
2. Five main destinations: Main, About, Gallery, Dashboard, Contact.
3. A playable over the shoulder or isometric RPG scene that lets the user walk to neon markers and press E to route into those pages.
4. Authentication with Supabase magic link on the Dashboard.
5. Visual system with Tailwind, Shadcn UI, MUI, theme toggle, social hover bar, global footer.
6. Audio Lab with waveform preview.
7. Netlify deploy primer.

## Tech Stack

- **Framework**: Next.js 15+ with App Router
- **Styling**: Tailwind CSS, Shadcn UI, MUI
- **3D/Game**: Three.js, React Three Fiber, Drei
- **Auth**: Supabase (Magic Link)
- **Notifications**: Novu
- **Media**: Cloudinary
- **Audio**: WaveSurfer.js
- **State**: Zustand
- **Theme**: next-themes

## Getting Started

### 1. Install Dependencies

All dependencies are already installed. If you need to reinstall:

```bash
npm install
```

### 2. Environment Setup

Update the `.env.local` file with your credentials:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_key

# Optional Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:5000](http://localhost:5000) in your browser.

### 4. Build for Production

```bash
npm run build
npm start
```

## Features

### Pages
- **Main** (`/`) - Hero section with audio lab demo
- **About** (`/about`) - Company information
- **Gallery** (`/gallery`) - Image gallery with demo photos
- **Dashboard** (`/dashboard`) - Protected route requiring authentication
- **Contact** (`/contact`) - Contact form with API endpoint
- **Login** (`/login`) - Supabase magic link authentication
- **Game** (`/game`) - 3D RPG scene with navigation

### RPG Game Controls
- **WASD** - Move character
- **Mouse Drag** - Rotate camera
- **E** - Interact with neon markers to navigate to pages
- **T** - Toggle between third-person and isometric camera

### Components
- Theme toggle (light/dark/system)
- Social media sidebar
- Responsive navigation
- Audio waveform visualization
- 3D character with cyberpunk aesthetic

## API Routes

- `GET /api/health` - Health check endpoint
- `POST /api/contact` - Contact form submission

## Deployment

### Netlify

The project is configured for Netlify deployment with the included `netlify.toml` file.

1. Connect your repository to Netlify
2. Add environment variables in Netlify dashboard
3. Deploy

## Verification Checklist

1. ✅ Start with `npm run dev` then open http://localhost:5000
2. ✅ Verify Main renders the Hero and Audio Lab
3. ✅ Visit About, Gallery, Contact
4. ✅ Visit Dashboard to confirm redirect to Login when no session exists
5. ✅ Visit Game, walk to a neon marker, press E, confirm routing works
6. ✅ Submit Contact and confirm a JSON response with received flag

## Brand Fit Checklist

1. Replace demo images with Cloudinary assets and transforms
2. Replace demo audio with branded samples
3. Add Novu provider and mount Inbox when keys exist
4. Confirm light and dark theme states across all components

## Troubleshooting

1. **Styles not applied**: Confirm PostCSS config and Tailwind content globs
2. **Node version issue**: Use Node 20.9 or newer
3. **Supabase magic link fails**: Set Site URL to the local host address in the Supabase dashboard and verify public keys
4. **Canvas stutter**: Disable Stars or shadows on low-end devices
5. **Netlify preview fails**: Run `netlify build` locally and verify the Next plugin is present

## License

© 2025 Who Visions LLC, all rights reserved
