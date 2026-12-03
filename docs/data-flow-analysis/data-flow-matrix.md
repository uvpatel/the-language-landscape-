# Data Flow Matrix

Every data flow in this matrix is verified directly from source code.

**Classification Key:**
- **IMPLEMENTED** — Verified end-to-end in source code.
- **PARTIALLY IMPLEMENTED** — Some parts exist, but persistence, integration, or dynamic wiring is incomplete.
- **NOT IMPLEMENTED** — Referenced or expected capability with no implementation in codebase.
- **UNKNOWN** — Insufficient evidence in repository.

---

| Flow ID | Source | Process / Function / Endpoint | Destination | Operation | Model / Store | Source File(s) | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **DF-01** | Admin (`AdminLoginPage`) | `POST /api/admin/auth/login` → `validateAdminCredentials()`, `createSessionToken()` | Browser Cookie (`tll_admin_session`) | Validate credentials vs env vars; issue 7d HMAC-SHA256 cookie | `D5` Cookie Store | `src/app/admin/login/page.tsx`, `src/app/api/admin/auth/login/route.ts`, `src/lib/admin/auth.ts` | `IMPLEMENTED` |
| **DF-02** | Admin (`AdminSidebar`) | `POST /api/admin/auth/logout` | Browser Cookie (`tll_admin_session`) | Delete session cookie | `D5` Cookie Store | `src/components/admin/AdminSidebar.tsx`, `src/app/api/admin/auth/logout/route.ts` | `IMPLEMENTED` |
| **DF-03** | Browser Cookie | `AdminDashboardLayout` → `isAuthenticatedAdmin()` | `/admin/*` or redirect `/admin/login` | Read & verify HMAC cookie on server layout render | `D5` Cookie Store | `src/app/admin/(dashboard)/layout.tsx`, `src/lib/admin/auth.ts` | `IMPLEMENTED` |
| **DF-04** | API Client | `GET /api/admin/auth/me` → `isAuthenticatedAdmin()` | JSON `{authenticated, user}` | Session check endpoint (defined, unused by UI) | `D5` Cookie Store | `src/app/api/admin/auth/me/route.ts` | `PARTIALLY IMPLEMENTED` |
| **DF-05** | `content/blog/*.mdx` | `seedInitialMdxIfEmpty()` (`gray-matter`) | MongoDB `blogs` collection | Seed initial MDX post if `Blog.countDocuments() === 0` | `D3` → `D1` (`Blog`) | `src/lib/blog/posts.ts`, `src/models/Blog.ts` | `IMPLEMENTED` |
| **DF-06** | Visitor (`/blog`) | `BlogPage` → `getAllArticles()`, `getFeaturedArticle()`, `getCategoryCounts()` | Public Blog UI | Read published `Blog` docs, map to `Article`, compute reading time | `D1` (`Blog`) | `src/app/blog/page.tsx`, `src/lib/blog/posts.ts` | `IMPLEMENTED` |
| **DF-07** | Visitor (`/blog/[slug]`) | `ArticlePage` → `isAuthenticatedAdmin()`, `getArticleBySlug()`, `getRelatedArticles()` | `MarkdownContent` + JSON-LD | Read single `Blog` (drafts allowed only if admin authed) | `D1` (`Blog`), `D5` | `src/app/blog/[slug]/page.tsx`, `src/components/blogs/MarkdownContent.tsx` | `IMPLEMENTED` |
| **DF-08** | Visitor (`/blog/category/[category]`) | `CategoryPage` → `getCategoryBySlug()`, `getArticlesByCategory()` | Category Articles Grid | Match slug against static `BLOG_CATEGORIES` and filter MongoDB blogs | `D4` + `D1` (`Blog`) | `src/app/blog/category/[category]/page.tsx`, `src/lib/blog/categories.ts` | `PARTIALLY IMPLEMENTED` |
| **DF-09** | Admin (`/admin`) | `AdminDashboardPage` | Admin Overview Cards & Recent List | Count total/published/draft blogs & categories; fetch 6 recent blogs | `D1` (`Blog`), `D2` (`Category`) | `src/app/admin/(dashboard)/page.tsx` | `IMPLEMENTED` |
| **DF-10** | Admin (`/admin/blogs`) | `GET /api/blogs` | `AdminBlogsPage` | Paginated, filtered, searched query of `Blog` documents | `D1` (`Blog`) | `src/app/admin/(dashboard)/blogs/page.tsx`, `src/app/api/blogs/route.ts` | `IMPLEMENTED` |
| **DF-11** | Admin (`BlogEditor`) | `POST /api/blogs` → `CreateBlogSchema.parse()`, `generateUniqueSlug()` | MongoDB `blogs` collection | Create new `Blog` document | `D1` (`Blog`) | `src/components/admin/BlogEditor.tsx`, `src/app/api/blogs/route.ts`, `src/lib/validations/blog.ts` | `IMPLEMENTED` |
| **DF-12** | Admin (`BlogEditor`, `AdminBlogsPage`) | `PATCH /api/blogs/[id]` → `UpdateBlogSchema.parse()` | MongoDB `blogs` collection | Update `Blog` fields, slug, or toggle `draft`/`published` status | `D1` (`Blog`) | `src/components/admin/BlogEditor.tsx`, `src/app/api/blogs/[id]/route.ts` | `IMPLEMENTED` |
| **DF-13** | Admin (`AdminBlogsPage`) | `DELETE /api/blogs/[id]` | MongoDB `blogs` collection | Delete `Blog` document by `_id` | `D1` (`Blog`) | `src/app/admin/(dashboard)/blogs/page.tsx`, `src/app/api/blogs/[id]/route.ts` | `IMPLEMENTED` |
| **DF-14** | Admin (`/admin/categories`, `BlogEditor`) | `GET /api/categories` → `ensureDefaultCategories()` | Admin Category Cards / Select | Seed default categories if empty; return categories with `Blog` counts | `D2` (`Category`), `D1` (`Blog`) | `src/app/api/categories/route.ts`, `src/models/Category.ts` | `IMPLEMENTED` |
| **DF-15** | Admin (`AdminCategoriesPage`) | `POST /api/categories` → `CreateCategorySchema.parse()` | MongoDB `categories` collection | Create new `Category` after duplicate check | `D2` (`Category`) | `src/app/admin/(dashboard)/categories/page.tsx`, `src/app/api/categories/route.ts` | `IMPLEMENTED` |
| **DF-16** | Admin (`AdminCategoriesPage`) | `PATCH /api/categories/[id]` → `UpdateCategorySchema.parse()` | MongoDB `categories` collection | Update existing `Category` | `D2` (`Category`) | `src/app/admin/(dashboard)/categories/page.tsx`, `src/app/api/categories/[id]/route.ts` | `IMPLEMENTED` |
| **DF-17** | Admin (`AdminCategoriesPage`) | `DELETE /api/categories/[id]` | MongoDB `categories` collection | Delete `Category` if `Blog.countDocuments({ category }) === 0` | `D2` (`Category`), `D1` (`Blog`) | `src/app/admin/(dashboard)/categories/page.tsx`, `src/app/api/categories/[id]/route.ts` | `IMPLEMENTED` |
| **DF-18** | Admin (`AdminMediaPage`, `CoverImageUploader`, `InlineImageModal`) | `POST /api/upload` → `uploadImageBuffer()` | Cloudinary (`the-language-landscape/blogs/{type}`) | Validate MIME & size; stream buffer to Cloudinary; return URL & metadata | `D6` Cloudinary | `src/app/api/upload/route.ts`, `src/lib/cloudinary-upload.ts` | `IMPLEMENTED` |
| **DF-19** | Visitor (`/programs`, `/legal`, `/`, `/about`) | Server Components | Visitor Browser | Render static TS data (`programs`, `termsAndConditions`, `privacyPolicy`) | `D4` Static TS | `src/app/programs/page.tsx`, `src/app/legal/page.tsx`, `src/data/programs.ts`, `src/lib/legal/data.ts` | `IMPLEMENTED` |
| **DF-20** | Visitor (`/contact` `InquiryForm`) | `handleSubmit()` | Local React State (`submitted`) | Prevents default submit and sets `submitted = true`; no API/DB/email call | UI State Only | `src/components/Saybonjur/inquiry-form.tsx` | `PARTIALLY IMPLEMENTED` |
| **DF-21** | Visitor (`/contact`, `Footer`, `ArticleShare`) | Browser `<a>` / `navigator.share` | WhatsApp, `mailto:`, `tel:`, LinkedIn, X | Outbound navigation/share links | External Targets | `src/components/Saybonjur/contact-information.tsx`, `src/components/layout/Footer.tsx`, `src/components/blog/article-share.tsx` | `IMPLEMENTED` |
| **DF-22** | Cloudinary / Admin | `deleteImage(publicId)` | Cloudinary | Defined helper to destroy image by `publicId`, never called | `D6` Cloudinary | `src/lib/cloudinary-upload.ts` | `NOT IMPLEMENTED` (wired) |
| **DF-23** | Visitor / System | Email / Enquiry Persistence & Analytics | Email Provider / Analytics | No email SDK, enquiry collection, or analytics tracker exists | None | N/A | `NOT IMPLEMENTED` |
