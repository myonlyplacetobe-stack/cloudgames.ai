# Cloud Games Intelligence

This is a Next.js project initialized with App Router and Tailwind CSS.

## Getting Started

Since the environment lacked Node.js, the dependencies were not installed automatically. Please follow these steps to start the development server:

1.  Install dependencies:
    ```bash
    npm install
    ```

2.  Run the development server:
    ```bash
    npm run dev
    ```

3.  Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

-   `app/`: Contains the application routes and pages.
    -   `page.tsx`: The main landing page with Hero, Comparison Table, and Sidebar.
    -   `mexico/page.tsx`: The specialized Mexico Latency & Availability Tracker page.
    -   `layout.tsx`: Root layout with global styles and SEO metadata.
    -   `sitemap.ts`: Automated sitemap generation.
    -   `robots.ts`: Robots.txt configuration.
-   `components/`: Reusable UI components.
    -   `Hero.tsx`: The hero section component.
    -   `IntelligenceTable.tsx`: The interactive comparison table for cloud gaming services.
    -   `SquireSidebar.tsx`: The AI assistant placeholder UI.
    -   `MexicoLatencyTracker.tsx`: The latency tracker component for the Mexico page.

## Features Implemented

-   **SEO Architecture**:
    -   Dynamic Metadata API implemented in `layout.tsx` and `mexico/page.tsx`.
    -   Semantic HTML5 structure.
    -   `sitemap.xml` and `robots.txt` generation.
    -   Structured Data (JSON-LD) for `SoftwareApplication` included in the landing page.
-   **Mexico High-Value Layer**:
    -   Specialized `/mexico` route.
    -   "Mexico Latency & Availability Tracker" component with simulated real-time data.
    -   Green badge highlighting availability.
-   **Core Components**:
    -   **Hero Section**: High-impact design targeting "The Future of Hardware-Agnostic Gaming."
    -   **Intelligence Table**: Filterable comparison table (Price, FPS, Resolution, Latency).
    -   **The Squire Sidebar**: UI placeholder for the AI assistant.
-   **Performance**:
    -   Built with Next.js App Router for SSG/ISR capabilities.
    -   Tailwind CSS for efficient styling.
    -   Lucide React for lightweight icons.
