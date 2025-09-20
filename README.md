
# Lakefront Global — Tech Blog Starter

What you get:
- Next.js + TailwindCSS starter
- Pages: Home, Blog (list + dynamic post), Portfolio, Advertise, About, Contact
- Components: Nav, Footer, PostCard, AdSlot, Newsletter
- Tailwind configured with Lakefront Global color palette (blue / teal / amber accents)
- Sample posts in `posts/` (Markdown)
- Simple static admin-like page stub at `/admin` (UI only)

How to run:
1. Extract the zip into a folder and open in VS Code.
2. In terminal:
   ```bash
   npm install
   npm run dev
   ```
3. Open http://localhost:3000

Next steps to make it production-ready:
- Connect a CMS (Sanity / Strapi / Supabase) or use Markdown -> fetching for posts
- Add authentication and an admin dashboard for creating posts
- Register for Google AdSense and add scripts in `_document.js` or insert ad components
- Configure payments (Stripe / Paystack / Flutterwave) for sponsored posts & memberships
- Add analytics (Google Analytics / Plausible) and configure SEO meta tags

