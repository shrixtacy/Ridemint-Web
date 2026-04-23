# RIDEMINT

**Premium Helmet Sanitization for Modern Riders**

RIDEMINT is a medical-grade UV and ozone sanitization service designed to elevate helmet hygiene, extend gear life, and protect rider skin health. This repository contains the marketing website built with Next.js 15, React 19, and Tailwind CSS.

## About RIDEMINT

RIDEMINT transforms helmet maintenance from an arduous chore into a swift, satisfying routine. Using dual-action UV-C and ozone technology, we destroy 99.9% of bacteria, eliminate odors, and restore helmets to pristine condition in under 10 minutes.

### Key Features

- **UV-C Sanitization**: Short-wave ultraviolet light destroys micro-organism DNA on contact
- **Ozone Integration**: Reaches deep into padding to neutralize odors completely
- **Fast Process**: Complete sanitization cycle in under 10 minutes
- **Safe & Effective**: Medical-grade technology that's safe for all helmet types
- **Skin Health**: Reduces irritation, acne, and scalp issues caused by dirty helmets

## Technology Stack

- **Framework**: Next.js 15.4.9
- **React**: 19.2.1
- **Styling**: Tailwind CSS 4.1.11
- **Animations**: Motion (Framer Motion) 12.23.24
- **Icons**: Lucide React
- **TypeScript**: 5.9.3

## Getting Started

### Prerequisites

- Node.js (v20 or higher recommended)
- npm or yarn package manager

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd ridemint
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file (if needed):
   ```bash
   cp .env.example .env.local
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run clean` - Clean Next.js cache

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── page.tsx           # Homepage
│   ├── layout.tsx         # Root layout
│   ├── globals.css        # Global styles
│   ├── cancellation/      # Cancellation policy page
│   ├── privacy/           # Privacy policy page
│   ├── refund/            # Refund policy page
│   ├── shipping/          # Shipping policy page
│   └── terms/             # Terms of service page
├── components/            # React components
│   ├── animated-section.tsx
│   └── layout/            # Layout components
├── hooks/                 # Custom React hooks
│   └── use-mobile.ts
├── lib/                   # Utility functions
│   └── utils.ts
└── public/                # Static assets
```

## Website Sections

1. **Hero Section**: Premium introduction with CTA buttons
2. **About**: Mission and vision of RIDEMINT
3. **Marquee**: Animated feature highlights
4. **Technology**: UV-C and ozone sanitization explained
5. **Process**: 5-step RIDEMINT method
6. **Benefits**: Core advantages for riders
7. **Testimonials**: Real rider feedback
8. **FAQ**: Common questions answered
9. **Contact**: Inquiry form for partnerships

## Design Philosophy

The website follows a premium, minimalist aesthetic with:
- Clean typography and generous whitespace
- Grayscale imagery for sophistication
- Subtle animations for engagement
- Mobile-first responsive design
- Accessibility-focused components

## Deployment

The site can be deployed to any platform that supports Next.js:

- **Vercel** (recommended): `vercel deploy`
- **Netlify**: Connect repository and deploy
- **Firebase**: Use `firebase deploy`
- **Custom server**: `npm run build && npm start`

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is private and proprietary. All rights reserved.

## Contact

For inquiries about RIDEMINT services or partnerships, visit the contact section on the website or reach out through the inquiry form.
