# IRON THEORY

A minimalist e-commerce storefront for men's and women's apparel built with a clean editorial aesthetic, structured product showcases, and a responsive web interface.

## Overview

**IRON THEORY** focuses on clear product presentation, curated lookbook visuals, catalog browsing, product details, and shopping bag interactions tailored for modern apparel retail.

## Tech Stack

- **Frontend:** React, TypeScript
- **Build Tool:** Vite
- **Styling & UI:** CSS / Tailwind (as configured in the project)
- **Deployment:** Vercel (`vercel.json`)

## Project Structure

```text
├── src/              # Application components, views, catalog/config data, and styles
├── public/           # Static assets (if present)
├── .env.example      # Example environment variables
├── index.html        # Entry HTML document
├── package.json      # Project dependencies and scripts
├── tsconfig.json     # TypeScript configuration
├── vercel.json       # Vercel build/install configuration
└── vite.config.ts    # Vite configuration
```
## Getting Started Locally
 # Clone the repository:
    git clone [https://github.com/Moncefnl/IRON-THEORY-.git](https://github.com/Moncefnl/IRON-THEORY-.git)
    cd IRON-THEORY-
# Install dependencies:
    npm install
(If you encounter peer dependency conflicts during installation, use npm install --legacy-peer-deps.)

# Set up environment variables:
   # Copy .env.example to .env (or .env.local) and fill in any required values:
    cp .env.example .env
# Start the development server:
     npm run dev
# Build for production:
    npm run build
## Deployment
The project is configured for deployment on Vercel using vercel.json to control the install step when needed. Any push to the main branch can trigger a new deployment once connected to the repository.
