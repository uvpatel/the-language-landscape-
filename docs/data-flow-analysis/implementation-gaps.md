# Implementation Gaps & Architectural Findings

This document lists verified gaps, partial implementations, unused modules, and inconsistencies discovered during source-code inspection.

---

## 1. Contact / Enquiry Form Has No Backend (`PARTIALLY IMPLEMENTED`)

- **Evidence:** `src/components/Saybonjur/inquiry-form.tsx` (lines 24–30):
  ```tsx
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Connect this handler to your enquiry API before production.
    // Currently this only displays the frontend success state.
    setSubmitted(true);
  }
  ```
- **Impact:** Visitor enquiries submitted on `/contact` are never saved to MongoDB, never emailed, and never forwarded to any CRM or notification service. Visitors see a confirmation screen ("Thank you for reaching out") even though no data leaves the browser.

---

## 2. Public Blog Categories Are Disconnected From MongoDB (`PARTIALLY IMPLEMENTED`)

- **Evidence:**
  - Admin CMS manages categories in MongoDB `categories` collection via `/api/categories` and `Category` model (`src/models/Category.ts`).
  - Public blog pages (`src/components/blog/blog-categories.tsx`, `src/app/blog/category/[category]/page.tsx`, and `normalizeCategorySlug()` in `src/lib/blog/categories.ts`) read exclusively from the hardcoded `BLOG_CATEGORIES` array in `src/lib/blog/categories.ts`.
- **Impact:** Categories created, renamed, or deleted in `/admin/categories` do not appear on `/blog` or `/blog/category/[category]`, and `generateStaticParams()` only pre-generates the 5 hardcoded slugs.

---

## 3. Media Library Is Ephemeral & Image Deletion Is Unwired (`PARTIALLY IMPLEMENTED`)

- **Evidence:**
  - `src/app/admin/(dashboard)/media/page.tsx` stores uploaded assets in local React state (`const [mediaList, setMediaList] = useState<UploadedMedia[]>([])`). Reloading `/admin/media` clears the gallery because there is no `GET /api/upload` or MongoDB `Media` collection.
  - `deleteImage(publicId)` is implemented in `src/lib/cloudinary-upload.ts` (lines 68–82) but is never called by any API route or UI action (e.g., removing a cover image in `CoverImageUploader` or deleting a blog in `DELETE /api/blogs/[id]` leaves orphaned assets in Cloudinary).

---

## 4. Unused MDX Pipeline & Unused Auth Endpoint

- **Unused MDX Renderer:** `next-mdx-remote` (`renderMdxContent` in `src/lib/blog/mdx.tsx`) is defined but never imported or called. `src/app/blog/[slug]/page.tsx` renders article bodies using `MarkdownContent` (`react-markdown` + `remark-gfm`).
- **Unused Auth Endpoint:** `GET /api/admin/auth/me` (`src/app/api/admin/auth/me/route.ts`) is implemented but never fetched by any client component.

---

## 5. Minor Configuration & Validation Discrepancies

- **File Size Limit Error Message Mismatch:** `src/lib/cloudinary-upload.ts` sets `MAX_FILE_SIZE = 10 * 1024 * 1024` (10 MB), while `src/app/api/upload/route.ts` (line 36), `AdminMediaPage` (line 140), `CoverImageUploader` (line 144), and `InlineImageModal` (line 125) display `"5MB"` in their error/helper text.
- **Hardcoded `featured: true`:** `mapBlogToArticle()` in `src/lib/blog/posts.ts` (line 35) sets `featured: true` on every mapped article, so `getFeaturedArticle()` always selects the most recent published article (`articles[0]`).
- **Loose Category Foreign Key:** `Blog.category` stores the category `title` string rather than an `ObjectId` or `slug`. If an admin renames a category's title in `PATCH /api/categories/[id]`, existing `Blog` documents retain the old category string.
- **Unsplash Domain Not in `next.config.ts`:** `src/components/Programs/ProgramCard.tsx` references `https://images.unsplash.com/...` URLs (rendered via standard `<img>` or external URLs), whereas `next.config.ts` `images.remotePatterns` only whitelists `res.cloudinary.com`.
- **Fallback Session Secret:** `src/lib/admin/auth.ts` (line 9) falls back to `"fallback_dev_secret_change_in_production"` if `ADMIN_SESSION_SECRET` is unset.
- **Footer Social Links:** `src/components/layout/Footer.tsx` (line 106) renders Instagram and LinkedIn icons with `href="#"`.
- **No `middleware.ts`:** Route protection relies on `src/app/admin/(dashboard)/layout.tsx` and per-route `isAuthenticatedAdmin()` checks rather than Next.js Edge/Node middleware.
- **No Analytics or Email Service:** No analytics SDK (GA/Vercel/PostHog) or email transport (Resend/Nodemailer/SendGrid) is installed or configured.
