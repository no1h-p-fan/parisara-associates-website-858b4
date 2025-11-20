# Parisara Associates Corporate Website

A modern, responsive corporate website for Parisara Associates, specializing in sourcing consultancy for iron and steel, copper, ceramics, and silicone-based equipment across rail, construction, and energy sectors.

## 🚀 Live Demo

[View Live Website](#) - *Add your deployed URL here after deployment*

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technologies](#technologies)
- [Getting Started](#getting-started)
- [Deployment](#deployment)
- [Project Structure](#project-structure)
- [Contact](#contact)

## 🎯 Overview

This corporate website showcases Parisara Associates' expertise in sourcing consultancy, providing a professional online presence with modern design and user experience. Built with Next.js 14 and optimized for performance and SEO.

## ✨ Features

- **Responsive Design**: Mobile-first approach ensuring perfect display on all devices
- **Modern UI**: Clean, professional design with smooth animations
- **SEO Optimized**: Proper meta tags, semantic HTML, and optimized performance
- **Fast Loading**: Optimized images and minimal JavaScript for quick load times
- **Accessible**: ARIA labels, proper heading structure, and keyboard navigation
- **Contact Form**: Functional contact form for business inquiries

## 🛠️ Technologies

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: React Server Components & Client Components
- **Testing**: Playwright for end-to-end testing
- **Deployment Ready**: Optimized for Netlify and Vercel

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/no1h-p-fan/parisara-associates-website.git
   cd parisara-associates-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🌐 Deployment

This website is ready for deployment on popular platforms:

### Deploy on Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/no1h-p-fan/parisara-associates-website)

1. Click the "Deploy with Vercel" button above
2. Connect your GitHub account
3. Deploy! Vercel will automatically detect Next.js and deploy your site

### Deploy on Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/no1h-p-fan/parisara-associates-website)

1. Click the "Deploy to Netlify" button above
2. Connect your GitHub account
3. Configure build settings (auto-detected for Next.js)
4. Deploy!

### Manual Deployment

#### Vercel CLI
```bash
npm i -g vercel
vercel
```

#### Netlify CLI
```bash
npm i -g netlify-cli
netlify deploy --prod
```

## 📁 Project Structure

```
website/
├── public/                 # Static assets
│   └── images/            # Website images
├── src/
│   ├── app/               # Next.js App Router
│   │   ├── about/         # About page
│   │   ├── contact/       # Contact page
│   │   ├── portfolio/     # Portfolio page
│   │   ├── services/      # Services page
│   │   ├── globals.css    # Global styles
│   │   ├── layout.tsx     # Root layout
│   │   └── page.tsx       # Home page
│   └── components/        # Reusable components
│       ├── Header.tsx     # Navigation header
│       └── Footer.tsx     # Site footer
├── tests/                 # Test files
├── package.json           # Dependencies
├── tailwind.config.js     # Tailwind configuration
├── next.config.ts         # Next.js configuration
└── tsconfig.json          # TypeScript configuration
```

## 🧪 Testing

Run the test suite:

```bash
# Run automated tests
npm run test

# Run manual tests
./tests/manual-tests.sh
```

## 📧 Contact

**Parisara Associates**

- **Email**: [managing.director@parisara.in](mailto:managing.director@parisara.in)
- **Address**: Malleshwaram, Bengaluru, Karnataka 560003, India

## 📄 License

This project is proprietary software owned by Parisara Associates.

## 🤝 Contributing

This is a corporate website. For any updates or modifications, please contact the development team.

---

**Built with ❤️ for Parisara Associates**
