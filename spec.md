# Vineet Kumar Seth Portfolio

## Current State
New project. Empty Motoko backend scaffold + empty React frontend.

## Requested Changes (Diff)

### Add
- Full single-page portfolio website in React/TypeScript
- Dark futuristic theme with neon blue accents and glassmorphism UI
- Hero section: name, title, tagline, animated typing effect, CTA buttons
- About section: professional summary focused on AI/ML and web dev
- Skills section: animated progress bars for Python, ML, Web Dev, DSA, Cybersecurity
- Projects section: 3 cards (Jarvis AI Assistant, ML Models, Web Apps) with hover glow effects and GitHub/live link placeholders
- Experience section: timeline layout with AI Internship entry
- Education section: B.Tech in CS (AI/ML)
- Contact section: contact info + contact form (UI only)
- Footer: GitHub/LinkedIn social links
- Dark/Light theme toggle
- Scroll-reveal animations via Intersection Observer
- Smooth scrolling navigation
- Micro-interactions on buttons, cards, hover states

### Modify
- App.tsx: replace default content with full portfolio
- index.css: dark theme base styles, CSS variables for neon blue palette

### Remove
- Default scaffold content

## Implementation Plan
1. Set up CSS variables for dark theme + neon blue in index.css
2. Build portfolio as a single App.tsx with all sections as inline components
3. Implement typing animation in hero using useEffect/useState
4. Implement scroll-reveal with Intersection Observer custom hook
5. Implement dark/light theme toggle with CSS class switching
6. All glassmorphism effects via backdrop-filter + rgba backgrounds
7. Minimal backend (empty actor - no backend features needed)
