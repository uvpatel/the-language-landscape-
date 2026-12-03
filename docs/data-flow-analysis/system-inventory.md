# System Inventory

This document catalogs every verified route, API endpoint, data store, module, environment variable reference, and external integration found in the codebase.

---

## 1. Technology Stack (`package.json`)

| Category | Package | Version | Role in Codebase |
| :--- | :--- | :--- | :--- |
| Framework | `next` | `16.4.6` | App Router, Server/Client Components, API Route Handlers, `next/image`, `next/font/google` |
| UI Library | `react`, `react-dom` | `19.3.0` | Component rendering & state management |
| Styling | `tailwindcss`, `@tailwindcss/turbopack` | `4.3.3` | Utility CSS styling (`src/app/globals.css`) |
| Animation | `motion` | `^14.14.0` | Client-side UI animations (`motion/react`) |
| Icons | `@tabler/icons-react` | `^3.52.0` | UI iconography |
| Database ODM | `mongoose` | `^9.12.2` | MongoDB connection pooling and schema/model definitions |
| Validation | `zod` | `^4.6.7` | Request payload validation for Blog and Category APIs |
| Media SDK | `cloudinary` | `^2.11.0` | Server-side image upload stream (`v2`) |
| Markdown / MDX | `react-markdown`, `remark-gfm` | `^10.1.0`, `^4.0.1` | Renders blog Markdown content on `/blog/[slug]` |
| Markdown Editor | `@uiw/react-md-editor` | `^4.2.4` | Rich Markdown editor in `/admin` (`BlogEditor.tsx`, `ssr: false`) |
| Frontmatter / Stats | `gray-matter`, `reading-time` | `^4.0.3`, `^1.5.0` | Parses seed MDX frontmatter; computes article reading time |
| Unused MDX Compiler | `next-mdx-remote` | `^6.0.0` | Imported in `src/lib/blog/mdx.tsx` (`renderMdxContent`), not called anywhere |

---

## 2. Next.js Configuration & Redirects (`next.config.ts`)

- `experimental.agentFeedback`: `true`
- `cacheComponents`: `true`
- `partialPrefetching`: `true`
- `images.remotePatterns`: Only allows `https://res.cloudinary.com`
- `redirects()`:
  - `/blogs` → `/blog` (permanent `308`)
  - `/blogs/:slug*` → `/blog/:slug*` (permanent `308`)

---

## 3. Application Routes (`src/app/`)

### 3.1 Public Pages

| Route | File | Rendering / Data Source | Status |
| :--- | :--- | :--- | :--- |
| `/` | `src/app/page.tsx` | Server Component composing static Home sections | `IMPLEMENTED` |
| `/about` | `src/app/about/page.tsx` | Server Component composing static About sections | `IMPLEMENTED` |
| `/programs` | `src/app/programs/page.tsx` | Server Component rendering static `programs` from `src/data/programs.ts` | `IMPLEMENTED` |
| `/contact` | `src/app/contact/page.tsx` | Client Component (`"use client"`) rendering contact cards, static FAQs, and `InquiryForm` | `PARTIALLY IMPLEMENTED` (form has no backend) |
| `/legal` | `src/app/legal/page.tsx` | Server Component rendering `LegalBook` with static `src/lib/legal/data.ts` | `IMPLEMENTED` |
| `/blog` | `src/app/blog/page.tsx` | Server Component querying MongoDB (`Blog`) + static `BLOG_CATEGORIES` | `IMPLEMENTED` |
| `/blog/[slug]` | `src/app/blog/[slug]/page.tsx` | Server Component querying MongoDB (`Blog`), checks `isAuthenticatedAdmin()` for draft preview | `IMPLEMENTED` |
| `/blog/category/[category]` | `src/app/blog/category/[category]/page.tsx` | Server Component using `generateStaticParams()` from static `BLOG_CATEGORIES` + MongoDB `Blog` query | `PARTIALLY IMPLEMENTED` (uses static categories, not MongoDB `Category`) |
| 404 Fallback | `src/app/not-found.tsx` | Custom 404 page | `IMPLEMENTED` |

### 3.2 Admin CMS Pages

| Route | File | Protection | Purpose |
| :--- | :--- | :--- | :--- |
| `/admin/login` | `src/app/admin/login/page.tsx` | Public | Admin username/password login form |
| `/admin` | `src/app/admin/(dashboard)/page.tsx` | `AdminDashboardLayout` (`isAuthenticatedAdmin()`) | Server Component dashboard showing MongoDB counts & 6 recent blogs |
| `/admin/blogs` | `src/app/admin/(dashboard)/blogs/page.tsx` | `AdminDashboardLayout` | Client Component for searching, filtering, pagination, status toggle, and deletion |
| `/admin/blogs/create` | `src/app/admin/(dashboard)/blogs/create/page.tsx` | `AdminDashboardLayout` | Renders `BlogEditor` in create mode |
| `/admin/blogs/[id]/edit` | `src/app/admin/(dashboard)/blogs/[id]/edit/page.tsx` | `AdminDashboardLayout` | Server Component fetching `Blog` by `_id` or `slug` into `BlogEditor` |
| `/admin/categories` | `src/app/admin/(dashboard)/categories/page.tsx` | `AdminDashboardLayout` | Client Component for Category CRUD via `/api/categories` |
| `/admin/media` | `src/app/admin/(dashboard)/media/page.tsx` | `AdminDashboardLayout` | Client Component for uploading images to Cloudinary and copying URLs/Markdown |

---

## 4. API Route Handlers (`src/app/api/`)

| Endpoint | Methods | Auth Required | Purpose | File |
| :--- | :--- | :--- | :--- | :--- |
| `/api/admin/auth/login` | `POST` | No | Validates credentials against env vars; sets `tll_admin_session` cookie | `src/app/api/admin/auth/login/route.ts` |
| `/api/admin/auth/logout` | `POST` | No | Deletes `tll_admin_session` cookie | `src/app/api/admin/auth/logout/route.ts` |
| `/api/admin/auth/me` | `GET` | Yes (`isAuthenticatedAdmin()`) | Returns `{ authenticated: true, user: { username, role } }` (unused by UI) | `src/app/api/admin/auth/me/route.ts` |
| `/api/blogs` | `GET` | Optional (drafts require auth) | Paginated, filtered blog list from MongoDB | `src/app/api/blogs/route.ts` |
| `/api/blogs` | `POST` | Yes | Validates with `CreateBlogSchema`, generates unique slug, creates `Blog` | `src/app/api/blogs/route.ts` |
| `/api/blogs/[id]` | `GET` | Optional (drafts require auth) | Fetches single `Blog` by MongoDB `_id` or `slug` | `src/app/api/blogs/[id]/route.ts` |
| `/api/blogs/[id]` | `PATCH` | Yes | Validates with `UpdateBlogSchema`, updates `Blog` document | `src/app/api/blogs/[id]/route.ts` |
| `/api/blogs/[id]` | `DELETE` | Yes | Deletes `Blog` document by `_id` | `src/app/api/blogs/[id]/route.ts` |
| `/api/categories` | `GET` | No | Calls `ensureDefaultCategories()`, returns categories with `Blog` counts | `src/app/api/categories/route.ts` |
| `/api/categories` | `POST` | Yes | Validates with `CreateCategorySchema`, creates `Category` | `src/app/api/categories/route.ts` |
| `/api/categories/[id]` | `PATCH` | Yes | Validates with `UpdateCategorySchema`, updates `Category` | `src/app/api/categories/[id]/route.ts` |
| `/api/categories/[id]` | `DELETE` | Yes | Deletes `Category` if `Blog.countDocuments({ category }) === 0` | `src/app/api/categories/[id]/route.ts` |
| `/api/upload` | `POST` | Yes | Validates MIME & size, uploads buffer to Cloudinary | `src/app/api/upload/route.ts` |

---

## 5. Environment Variable References

> Values are never inspected or exposed. Only variable names referenced in source code are listed.

| Variable Name | Referenced In | Purpose |
| :--- | :--- | :--- |
| `MONGODB_URI` | `src/lib/mongodb.ts` | MongoDB connection string |
| `ADMIN_USERNAME` | `src/lib/admin/auth.ts`, `src/app/api/admin/auth/me/route.ts` | Admin login username |
| `ADMIN_PASSWORD` | `src/lib/admin/auth.ts` | Admin login password |
| `ADMIN_SESSION_SECRET` | `src/lib/admin/auth.ts` | HMAC-SHA256 signing secret (falls back to hardcoded dev string if unset) |
| `CLOUDINARY_CLOUD_NAME` | `src/lib/cloudinary.ts` | Cloudinary account cloud name |
| `CLOUDINARY_API_KEY` | `src/lib/cloudinary.ts` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | `src/lib/cloudinary.ts` | Cloudinary API secret |
| `NODE_ENV` | `src/app/api/admin/auth/login/route.ts` | Controls `secure` flag on `tll_admin_session` cookie |

---

## 6. External Systems & Integrations

| External System / Service | Evidence in Codebase | Classification |
| :--- | :--- | :--- |
| **MongoDB** | `src/lib/mongodb.ts`, `src/models/Blog.ts`, `src/models/Category.ts` | `IMPLEMENTED` |
| **Cloudinary** | `src/lib/cloudinary.ts`, `src/lib/cloudinary-upload.ts`, `src/app/api/upload/route.ts`, `next.config.ts` | `IMPLEMENTED` |
| **WhatsApp (`wa.me` / `api.whatsapp.com`)** | `src/components/layout/Footer.tsx`, `src/components/Saybonjur/contact-information.tsx`, `src/lib/blog/utils.ts` | `IMPLEMENTED` (outbound links only) |
| **Email (`mailto:`) & Phone (`tel:`)** | `src/components/layout/Footer.tsx`, `src/components/Saybonjur/contact-information.tsx`, `src/components/legal/legal-book.tsx`, `src/components/legal/legal-cta.tsx` | `IMPLEMENTED` (outbound client protocol links only; no SMTP/email API) |
| **Social Sharing (LinkedIn, X/Twitter)** | `src/lib/blog/utils.ts`, `src/components/blog/article-share.tsx` | `IMPLEMENTED` (outbound share URLs + `navigator.share`) |
| **Unsplash (`images.unsplash.com`)** | `src/components/Programs/ProgramCard.tsx` | `IMPLEMENTED` (hardcoded image URLs) |
| **Google Fonts (`Playfair_Display`, `Manrope`)** | `src/app/layout.tsx` | `IMPLEMENTED` |
| **Email Service / Inquiry Backend** | `src/components/Saybonjur/inquiry-form.tsx` (comment: *"Connect this handler to your enquiry API before production"*) | `NOT IMPLEMENTED` |
| **Analytics Service** | No analytics SDK or tracking script found in `src/` or `package.json` | `NOT IMPLEMENTED` |
