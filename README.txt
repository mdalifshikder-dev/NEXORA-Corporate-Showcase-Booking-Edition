NEXORA — CORPORATE WEBSITE DEMO
================================

QUICK START
1. Extract the ZIP file.
2. Open the "NEXORA-Corporate-Showcase" folder in VS Code.
3. Open index.html with Live Server (or double-click index.html).
4. Open admin.html to view the demo admin dashboard.

PROJECT STRUCTURE
- index.html   Main corporate website
- admin.html   Demo admin dashboard with booking queue and automatic insights
- styles.css   All styles and responsive layouts
- script.js    Interactions, chatbot demo, local form storage and dashboard

IMPORTANT DEMO LIMITATIONS
- Booking requests are timestamped and shown in first-submitted-first-listed order in the admin dashboard. A request does not guarantee availability or collect payment.
- Dashboard intelligence uses local rule-based summaries, NOT a real generative AI model.
- The assistant is a scripted FAQ-style demo, NOT a real AI model. To connect a real AI, build a backend endpoint and call an LLM provider from the server. Never put secret API keys in script.js or any public GitHub repository.
- The booking form, contact form and dashboard use browser localStorage. Bookings and inquiries stay in the same browser/device and are not sent to you or stored in a database. This is not secure multi-user admin functionality.
- The admin page is not password protected. Do not use it for real customer data until you add server-side authentication and authorization.
- The video backgrounds and some images are loaded from external URLs. Internet access is needed for these assets. If a video source becomes unavailable, the poster/background styling remains as a visual fallback. Replace external media with optimized, licensed local assets for production.
- Google Fonts are external. System font fallbacks are provided.
- The displayed company, statistics, projects and testimonials are fictional demo content. Replace them with accurate client-approved information before presenting it as a real operating business.

GITHUB PUBLISHING
1. Keep all four files in the same project folder.
2. Create a new GitHub repository.
3. Upload the files (or push the folder contents with Git).
4. In GitHub: Settings > Pages > Deploy from a branch > main > /(root) > Save.
5. Your site will be published from index.html. admin.html is a separate demo page.

BEFORE CLIENT/PRODUCTION USE
- Replace Nexora name, brand assets, project examples, stats and contact details.
- Use your own licensed/compressed video and image assets; aim for small MP4/WebM files and provide poster images.
- Configure a real contact form backend (for example, a serverless function or a form service).
- Add secure admin login, server-side authorization, database storage and audit logging.
- Connect a real AI provider through a backend with rate limits, abuse protection and a curated knowledge base.
- Add privacy policy, cookie notice if applicable, accessibility testing, analytics consent where required, sitemap.xml and robots.txt.
- Test on mobile, keyboard navigation, slow networks and multiple browsers.

This is a front-end showcase starter, not a finished secure SaaS platform.
