# VPTechSolutionService — Enterprise Digital Headquarters

> Transforming Ideas Into Powerful Digital Solutions.

**VPTechSolutionService** is a world-class software engineering and AI consultancy website. Designed with an aesthetic inspired by Apple, Stripe, Linear, Arc Browser, and Vercel, the platform delivers a bright, glassmorphic UI/UX without dark backgrounds, incorporating responsive CSS 3D elements, interactive calculators, an AI assistant, and voice-enabled site search.

---

## 🌟 Key Features & Capabilities

### 🎨 1. Premium Glassmorphic Design System
- **Color Palette**: Bright premium aesthetic based on `#F8FAFC`, `#EEF4FF`, Soft Cyan, Light Lavender, and subtle Aurora animated mesh gradients.
- **Glassmorphism**: Glass cards featuring `rgba(255,255,255,0.72)` background, `backdrop-filter: blur(30px)`, soft borders, and large rounded corners.
- **Responsive 3D Workspace**: Pointer-parallax 3D device showcase (MacBook Pro, iPhone, iPad, Apple Watch) with project carousel rotation.

### 🤖 2. AI Guide & Voice Search
- **Floating AI Assistant (`AiAssistant.tsx`)**: Interactive guided assistant offering quick project estimates, case study links, and consultation booking.
- **Command Palette (`CommandBar.tsx`)**: `Ctrl+K` / `Cmd+K` global search indexing all pages, services, projects, and articles.
- **Voice Search**: Web Speech API (`webkitSpeechRecognition`) integration allowing users to speak queries directly.

### 📊 3. Project Planner & ROI Calculator
- **Cost Estimator**: Multi-step wizard computing timeline weeks, team sizes, and phase breakdowns.
- **3D Project Planner**: Generates technical flowcharts and sprint roadmaps based on industry goals.
- **ROI Calculator**: Computes annual manual hours saved, cost savings in INR, and ROI percentage with comparative flow analyses.

### 🌐 4. Interactive World Map & Document Center
- **Interactive SVG World Map (`WorldMap.tsx`)**: Visualizes global client hubs (Bengaluru, San Francisco, London, Dubai, Tokyo, Sydney) and tech stacks.
- **Resource Library (`/resources`)**: Downloadable blueprints, brochures, and checklists with simulated circular download progress loaders.

### 💼 5. Client Portal & Careers Workspace
- **Client Workspace (`/dashboard`)**: Active milestone progress roadmap, accounting ledger invoices, and direct Project Manager chat sync.
- **Careers Hub (`/careers`)**: Work culture highlights, open positions (React/Three.js, AI, Full-Stack, Mobile), and interactive resume upload forms.

### 📞 6. Live Communication Integrations
- **WhatsApp Integration**: Form submissions launch a pre-filled WhatsApp message directly to `+91 8446692426`.
- **Resend Email API**: Contact enquiries dispatch HTML notifications to `nprathamesh519@gmail.com` via Resend API (`VITE_RESEND_API_KEY`).

---

## 🗺️ Application Architecture & Routes

| Path | Description |
| :--- | :--- |
| `/` | Landing page featuring Hero, Aurora effects, and Featured Projects |
| `/about` | Story timeline, Mission/Vision, Core Values & Interactive SVG World Map |
| `/services` | 12 Enterprise Software Services Grid |
| `/services/$slug` | Dynamic Service Details (Web Dev, AI, Healthcare, Restaurant POS, ERP, etc.) |
| `/portfolio` | Real Case Studies Gallery (NaariCare, DukaanSathi, Warranty Reminder, Classy Castle, KW11 News) |
| `/projects/$slug` | Case Study Details with Data Flow Architecture Diagrams |
| `/estimate` | Triple-tab panel: Cost Estimator, 3D Project Planner & ROI Calculator |
| `/blog` | Tech Insights Index with Category and Search filters |
| `/blog/$slug` | Dynamic Article View with Reading Progress Bar & Table of Contents |
| `/careers` | Job Openings, Benefits, and CV Upload Application Form |
| `/resources` | Document Center for Downloading Brochures and Checklists |
| `/dashboard` | Client Portal Workspace with Milestone Trackers & Invoices |
| `/contact` | Free Consultation Booking Form with WhatsApp & Email Integration |
| `/sitemap.xml` | Dynamic XML Sitemap endpoint for Search Engine Optimization |

---

## 🛠️ Technology Stack

- **Core Framework**: React 19 + TypeScript
- **Routing & SSR**: TanStack Start & TanStack Router
- **Build Engine**: Vite 8 & Nitro
- **Styling**: Tailwind CSS v4 + Glassmorphism design tokens
- **Icons**: Lucide React
- **Email Service**: Resend API
- **Voice Recognition**: Web Speech API (`webkitSpeechRecognition`)

---

## 🚀 Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm run preview
```

---

## 🌐 Vercel Deployment

This project is pre-configured for Vercel via [`vercel.json`](./vercel.json).

1. Connect your repository to [Vercel](https://vercel.com).
2. Set Build Command: `npm run build`
3. Set Output Directory: `.output/public`
4. Click **Deploy**.

---

## 📞 Contact & Support

- **WhatsApp**: [+91 8446692426](https://wa.me/918446692426)
- **Phone**: +91 8446692426
- **Email**: [nprathamesh519@gmail.com](mailto:nprathamesh519@gmail.com)
- **Location**: Bengaluru, India — Serving clients globally.

© 2026 VPTechSolutionService. All rights reserved.
