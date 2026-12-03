# The Language Foundation (TLF) — Existing Codebase Data Flow Analysis

## Executive Summary

This directory contains an evidence-based architectural and data flow analysis of **The Language Foundation / The Language Landscapes (TLF / TLL)** web application (`the-language-landscape` repository). Every finding, data entity, process, and Data Flow Diagram (DFD) is derived directly from inspecting the implemented source code—without assuming unimplemented features or conventional patterns that do not exist in the repository.

### Actual System Architecture

The application is built on **Next.js 16.4.6** (App Router with `cacheComponents: true` and `partialPrefetching: true` in `next.config.ts`), **React 19.3.0**, and **TypeScript**, styled with **Tailwind CSS v4**. It operates as a hybrid **static/marketing website + database-backed editorial blog CMS**:

1. **Public Marketing & Informational Pages (Static / Client-Rendered Data)**
   - Routes `/`, `/about`, `/programs`, `/contact`, and `/legal` render static content and TypeScript data modules (`src/data/programs.ts`, `src/data/say-bonjur/data.ts`, `src/lib/legal/data.ts`).
   - External communication on these pages is handled via direct browser links (`https://wa.me/...`, `tel:...`, `mailto:...`).
   - **Important Finding:** The enquiry form on `/contact` (`src/components/Saybonjur/inquiry-form.tsx`) is **UI-only** (`PARTIALLY IMPLEMENTED` / frontend stub); submitting the form only toggles local React state (`setSubmitted(true)`) and does not persist data or send emails.

2. **Public Editorial Blog (`/blog`, `/blog/[slug]`, `/blog/category/[category]`)**
   - Server Components query **MongoDB** via Mongoose (`src/lib/blog/posts.ts` → `connectToDatabase()` → `Blog` model).
   - If the `blogs` collection is empty (`count === 0`), `seedInitialMdxIfEmpty()` reads local `.mdx`/`.md` files from `content/blog/` using `gray-matter` and seeds them into MongoDB.
   - Article Markdown bodies are rendered with `react-markdown` + `remark-gfm` (`src/components/blogs/MarkdownContent.tsx`). (`next-mdx-remote` exists in `src/lib/blog/mdx.tsx` but is unused.)
   - **Important Finding:** Public category navigation and `/blog/category/[category]` pages read from the static `BLOG_CATEGORIES` array (`src/lib/blog/categories.ts`) rather than the MongoDB `categories` collection.

3. **Admin Editorial CMS (`/admin/*` and `/api/*`)**
   - Protected by a custom **HMAC-SHA256 signed HTTP-only cookie** (`tll_admin_session`) validated against `ADMIN_USERNAME`, `ADMIN_PASSWORD`, and `ADMIN_SESSION_SECRET` (`src/lib/admin/auth.ts`). There is no `middleware.ts`; protection is enforced in `src/app/admin/(dashboard)/layout.tsx` and individually inside API route handlers.
   - **Blog CRUD:** Admins create, list, filter, edit, publish/unpublish, and delete articles via `/api/blogs` and `/api/blogs/[id]` backed by **MongoDB** (`Blog` collection) and validated with **Zod** (`CreateBlogSchema`, `UpdateBlogSchema`).
   - **Category CRUD:** Admins manage categories via `/api/categories` and `/api/categories/[id]` backed by **MongoDB** (`Category` collection) and validated with **Zod** (`CreateCategorySchema`, `UpdateCategorySchema`).
   - **Media Upload:** Admins upload images (`covers`, `content`, `thumbnails`) via `POST /api/upload` (`src/lib/cloudinary-upload.ts` → **Cloudinary**). Media metadata is **not** persisted in MongoDB; `/admin/media` only tracks uploads in ephemeral React state for the current session, and `deleteImage()` in `src/lib/cloudinary-upload.ts` is currently unused.

---

## Documentation Index

| Document | Purpose |
| :--- | :--- |
| [README.md](./README.md) | Executive summary and navigation index |
| [system-inventory.md](./system-inventory.md) | Complete inventory of routes, APIs, components, libraries, env vars, and external systems |
| [data-entities.md](./data-entities.md) | Detailed breakdown of MongoDB models, Zod schemas, static data, API payloads, and UI state |
| [data-flow-level-0.md](./data-flow-level-0.md) | Level 0 Context Diagram (TLF system boundary, external entities, and high-level flows) |
| [data-flow-level-1.md](./data-flow-level-1.md) | Level 1 System Decomposition DFD (major implemented processes and data stores) |
| [data-flow-level-2.md](./data-flow-level-2.md) | Level 2 Detailed DFDs for Auth, Blog Read/Seed, Blog CMS CRUD, Category CRUD, Media Upload, and Contact |
| [data-flow-matrix.md](./data-flow-matrix.md) | Evidence-backed Source → Process → Destination → Operation matrix with classification |
| [implementation-gaps.md](./implementation-gaps.md) | Verified gaps, partial implementations, unused modules, and broken/missing connections |
| [tlf-data-flow-diagram.png](./tlf-data-flow-diagram.png) | Visual PNG summary of the TLF system data flows |
