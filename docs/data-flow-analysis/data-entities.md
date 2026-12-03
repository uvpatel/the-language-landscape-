# Data Entities

This document catalogs every data entity discovered in the codebase, grouped by persistence and origin: **Database Entities**, **API Payloads & Validation Schemas**, **UI / Domain Entities**, **Static Content Modules**, and **External / Ephemeral Data**.

---

## 1. Database Entities (MongoDB / Mongoose)

### 1.1 `Blog` (`src/models/Blog.ts`)

- **Purpose:** Stores editorial blog articles, cover image metadata, SEO metadata, tags, and publication status.
- **Storage Location:** MongoDB `blogs` collection (Mongoose model `"Blog"`).
- **Indexes:**
  - `slug` (unique, lowercase, trimmed)
  - `category`, `tags`, `status`, `publishedAt`
  - Compound: `{ status: 1, publishedAt: -1 }`, `{ category: 1, status: 1, publishedAt: -1 }`
- **Fields & Embedded Sub-schemas:**

| Field | Type | Constraints / Defaults | Notes |
| :--- | :--- | :--- | :--- |
| `_id` | `ObjectId` | Auto-generated | Primary key |
| `title` | `String` | Required, trimmed | Article headline |
| `slug` | `String` | Required, unique, trimmed, lowercase | Auto-generated via `generateUniqueSlug()` if omitted |
| `excerpt` | `String` | Required, trimmed | Summary displayed in cards and metadata |
| `content` | `String` | Required | Raw Markdown body |
| `coverImage` | `CoverImageSchema` | Required (`_id: false`) | `{ url: String (req), publicId: String (req), alt: String ("") }` |
| `category` | `String` | Required, trimmed | Stored as category title string (not an ObjectId ref) |
| `tags` | `String[]` | Default `[]` | Topic tags |
| `author` | `AuthorSchema` | Required (`_id: false`) | `{ name: String ("The Language Landscapes"), image: String ("/banasarithakkar.png") }` |
| `status` | `String` | Enum `["draft", "published"]`, default `"draft"` | Controls public visibility |
| `seo` | `SEOSchema` | Default `{}` (`_id: false`) | `{ metaTitle: String, metaDescription: String, keywords: String[] }` |
| `publishedAt` | `Date` | Optional | Set when published |
| `createdAt`, `updatedAt` | `Date` | Mongoose `timestamps: true` | Audit timestamps |

- **Relationship Note:** `Blog.category` is a loose string reference matching `Category.title` (e.g., `Blog.countDocuments({ category: cat.title })` in `src/app/api/categories/route.ts` and `src/app/api/categories/[id]/route.ts`). There is no foreign key (`ObjectId` ref).
- **Readers:** `src/lib/blog/posts.ts` (`getAllArticles`, `getArticleBySlug`), `src/app/api/blogs/route.ts` (`GET`), `src/app/api/blogs/[id]/route.ts` (`GET`), `src/app/admin/(dashboard)/page.tsx`, `src/app/admin/(dashboard)/blogs/[id]/edit/page.tsx`.
- **Writers (Create/Update/Delete):** `src/lib/blog/posts.ts` (`seedInitialMdxIfEmpty`), `src/app/api/blogs/route.ts` (`POST`), `src/app/api/blogs/[id]/route.ts` (`PATCH`, `DELETE`).

### 1.2 `Category` (`src/models/Category.ts`)

- **Purpose:** Stores editorial taxonomy categories and visual accent colors for the Admin CMS.
- **Storage Location:** MongoDB `categories` collection (Mongoose model `"Category"`).
- **Fields:**

| Field | Type | Constraints / Defaults | Notes |
| :--- | :--- | :--- | :--- |
| `_id` | `ObjectId` | Auto-generated | Primary key |
| `title` | `String` | Required, trimmed | Display title (referenced by `Blog.category`) |
| `slug` | `String` | Required, unique, trimmed, lowercase | URL-friendly identifier |
| `subtitle` | `String` | Default `""` | Short thematic subtitle |
| `description` | `String` | Default `""` | Category summary |
| `accentColor` | `String` | Default `"#B32526"` | Hex color code |
| `createdAt`, `updatedAt` | `Date` | Mongoose `timestamps: true` | Audit timestamps |

- **Seeding:** `ensureDefaultCategories()` inserts `DEFAULT_CATEGORIES` (5 categories) if `Category.countDocuments() === 0`.
- **Readers:** `src/app/api/categories/route.ts` (`GET`), `src/app/admin/(dashboard)/page.tsx`.
- **Writers:** `src/models/Category.ts` (`ensureDefaultCategories`), `src/app/api/categories/route.ts` (`POST`), `src/app/api/categories/[id]/route.ts` (`PATCH`, `DELETE`).

---

## 2. API Payloads & Zod Validation Schemas

| Schema / Payload | File | Validated Fields | Used By |
| :--- | :--- | :--- | :--- |
| `CreateBlogSchema` | `src/lib/validations/blog.ts` | `title` (2–200 chars), `slug?`, `excerpt` (5–500 chars), `content` (min 1), `coverImage` (`url`, `publicId`, `alt`), `category`, `tags[]`, `author`, `status`, `seo`, `publishedAt?` | `POST /api/blogs` |
| `UpdateBlogSchema` | `src/lib/validations/blog.ts` | Partial of `CreateBlogSchema` + optional `id` | `PATCH /api/blogs/[id]` |
| `CreateCategorySchema` | `src/lib/validations/category.ts` | `title` (2–100 chars), `slug?`, `subtitle?` (max 150), `description?` (max 500), `accentColor` (hex regex) | `POST /api/categories` |
| `UpdateCategorySchema` | `src/lib/validations/category.ts` | Partial of `CreateCategorySchema` | `PATCH /api/categories/[id]` |
| `LoginPayload` | `src/app/api/admin/auth/login/route.ts` | `{ username: string, password: string }` (no Zod schema; manual truthiness check) | `POST /api/admin/auth/login` |
| `UploadFormData` | `src/app/api/upload/route.ts` | `file` (`File`, MIME in `ALLOWED_MIME_TYPES`, size ≤ `MAX_FILE_SIZE` 10MB), `type` (`"covers" \| "content" \| "thumbnails"`) | `POST /api/upload` |

---

## 3. Domain / UI Projection Entities

### 3.1 `Article` & `ArticleFrontmatter` (`src/types/blog.ts`)

- **Purpose:** Normalized blog article shape consumed by all public blog components (`/blog`, `/blog/[slug]`, `/blog/category/[category]`).
- **Source:** Mapped from MongoDB `IBlog` by `mapBlogToArticle()` in `src/lib/blog/posts.ts`, with `readingTime` computed via `reading-time` and `categorySlug` normalized via `normalizeCategorySlug()`.
- **Important Note:** `mapBlogToArticle()` currently hardcodes `featured: true` on every mapped article (`src/lib/blog/posts.ts:35`).

### 3.2 `AdminSessionToken` (`src/lib/admin/auth.ts`)

- **Purpose:** Stateless signed authentication token stored in HTTP-only cookie `tll_admin_session`.
- **Format:** `"{timestamp}:{hmac_sha256_hex}"` (7-day expiration).
- **Storage:** Browser HTTP-only cookie (`httpOnly: true`, `sameSite: "lax"`, `secure: NODE_ENV === "production"`).

### 3.3 `UploadedMedia` (`src/app/admin/(dashboard)/media/page.tsx`)

- **Purpose:** Ephemeral UI state holding Cloudinary upload responses (`url`, `publicId`, `format`, `width`, `height`, `bytes`, `uploadedAt`) for the current browser session only. **Not persisted to MongoDB.**

### 3.4 `InquiryFormData` (`src/components/Saybonjur/inquiry-form.tsx`)

- **Purpose:** Client-side React state `{ name, email, phone, program, proficiency, message }` on `/contact`.
- **Persistence:** None. Submitting only sets `submitted = true` in local React state.

---

## 4. Static Content & Seed Data Entities

| Entity | File | Purpose | Consumed By |
| :--- | :--- | :--- | :--- |
| `BLOG_CATEGORIES` | `src/lib/blog/categories.ts` | Hardcoded array of 5 `BlogCategory` objects | `src/components/blog/blog-categories.tsx`, `src/app/blog/category/[category]/page.tsx`, `src/lib/blog/posts.ts` |
| Seed `.mdx` files | `content/blog/*.mdx` | Initial blog post (`the-relationship-between-language-and-culture.mdx`) | `seedInitialMdxIfEmpty()` in `src/lib/blog/posts.ts` when MongoDB `blogs` count is `0` |
| `programs` | `src/data/programs.ts` | Static array of `Program` objects (features, journey, outcomes, testimonials) | `src/components/Programs/*` |
| `programOptions`, `proficiencyOptions`, `faqGroups` | `src/data/say-bonjur/data.ts` | Static select options and FAQ items for `/contact` | `src/components/Saybonjur/*` |
| `termsAndConditions`, `privacyPolicy` | `src/lib/legal/data.ts` | Static `LegalClause[]` arrays | `src/components/legal/*` |
