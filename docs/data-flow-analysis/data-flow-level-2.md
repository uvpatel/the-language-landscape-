 

# Data Flow Diagram — Level 2 (Detailed Data Flows)

This document decomposes each major Level 1 process into its internal operations, validation steps, database queries, response paths, and error paths.

---

## 1.0 Admin Authentication & Session Management

- **Source Files:** `src/app/admin/login/page.tsx`, `src/app/api/admin/auth/login/route.ts`, `src/app/api/admin/auth/logout/route.ts`, `src/app/api/admin/auth/me/route.ts`, `src/lib/admin/auth.ts`, `src/app/admin/(dashboard)/layout.tsx`.

```mermaid
flowchart LR
    Admin["Administrator"]
    Env["Env Vars\n(ADMIN_USERNAME,\nADMIN_PASSWORD,\nADMIN_SESSION_SECRET)"]
    D5[("D5: Cookie\ntll_admin_session")]

    P1_1(["1.1\nSubmit Login\nCredentials"])
    P1_2(["1.2\nValidate Against\nEnv Vars"])
    P1_3(["1.3\nSign HMAC-SHA256\nToken & Set Cookie"])
    P1_4(["1.4\nVerify Session\nin Layout / API"])
    P1_5(["1.5\nLogout &\nClear Cookie"])

    Admin -->|"POST /api/admin/auth/login\n{username, password}"| P1_1
    P1_1 -->|"400 Missing fields"| Admin
    P1_1 --> P1_2
    Env --> P1_2
    P1_2 -->|"401 Invalid credentials"| Admin
    P1_2 -->|"Valid"| P1_3
    P1_3 -->|"Set httpOnly Cookie (7d TTL)"| D5
    P1_3 -->|"200 {success: true}"| Admin

    Admin -->|"Request /admin/* or API"| P1_4
    D5 -->|"Read Cookie"| P1_4
    Env -->|"Secret"| P1_4
    P1_4 -->|"Invalid/Expired:\nRedirect /admin/login or 401"| Admin
    P1_4 -->|"Valid: Allow Access"| Admin

    Admin -->|"POST /api/admin/auth/logout"| P1_5
    P1_5 -->|"Delete Cookie"| D5
    P1_5 -->|"200 {success: true}"| Admin
```

---

## 3.0 Public Blog Publishing & Seeding

- **Source Files:** `src/app/blog/page.tsx`, `src/app/blog/[slug]/page.tsx`, `src/app/blog/category/[category]/page.tsx`, `src/lib/blog/posts.ts`, `src/lib/blog/categories.ts`, `src/components/blogs/MarkdownContent.tsx`.

```mermaid
flowchart TB
    Visitor["Website Visitor"]
    D1[("D1: MongoDB\nblogs collection")]
    D3[("D3: Local MDX\ncontent/blog/")]
    D4[("D4: Static\nBLOG_CATEGORIES")]
    D5[("D5: Cookie\ntll_admin_session")]

    P3_1(["3.1\nCheck & Seed\nInitial MDX"])
    P3_2(["3.2\nQuery Articles\n(Published / Draft)"])
    P3_3(["3.3\nMap to Article\n& Calc Reading Time"])
    P3_4(["3.4\nRender Markdown &\nJSON-LD Metadata"])

    Visitor -->|"GET /blog or /blog/[slug]\nor /blog/category/[category]"| P3_1
    D1 -->|"Blog.countDocuments()"| P3_1
    D3 -->|"If count == 0:\nRead & Parse gray-matter"| P3_1
    P3_1 -->|"Blog.create() (status: published)"| D1

    P3_1 --> P3_2
    D5 -->|"isAuthenticatedAdmin()\n(Draft preview on /blog/[slug])"| P3_2
    D1 -->|"Blog.find / Blog.findOne"| P3_2
    P3_2 -->|"Not found or unauthorized draft:\nnotFound() (404)"| Visitor

    P3_2 --> P3_3
    D4 -->|"normalizeCategorySlug()\n& Category Metadata"| P3_3
    P3_3 --> P3_4
    P3_4 -->|"HTML + ReactMarkdown +\nStructured Data"| Visitor
```

---

## 4.0 Blog CMS Management

- **Source Files:** `src/app/admin/(dashboard)/blogs/page.tsx`, `src/components/admin/BlogEditor.tsx`, `src/app/api/blogs/route.ts`, `src/app/api/blogs/[id]/route.ts`, `src/lib/validations/blog.ts`, `src/models/Blog.ts`.

```mermaid
flowchart LR
    Admin["Administrator"]
    D1[("D1: MongoDB\nblogs collection")]

    P4_1(["4.1\nFetch & Filter\nBlog List"])
    P4_2(["4.2\nValidate Payload\n(Zod Schema)"])
    P4_3(["4.3\nGenerate Unique\nSlug & Persist"])
    P4_4(["4.4\nUpdate / Toggle\nStatus (PATCH)"])
    P4_5(["4.5\nDelete Blog\n(DELETE)"])

    Admin -->|"GET /api/blogs?page&status&category&search"| P4_1
    D1 -->|"Blog.find(filter) + countDocuments()"| P4_1
    P4_1 -->|"200 {blogs, pagination}"| Admin

    Admin -->|"POST /api/blogs (BlogEditor)"| P4_2
    P4_2 -->|"Zod Error: 500"| Admin
    P4_2 -->|"Valid CreateBlogSchema"| P4_3
    P4_3 <-->|"generateUniqueSlug() + Blog.create()"| D1
    P4_3 -->|"201 {success, blog}"| Admin

    Admin -->|"PATCH /api/blogs/[id]"| P4_4
    P4_4 -->|"Invalid ObjectId: 400 / Not found: 404"| Admin
    P4_4 <-->|"UpdateBlogSchema + existingBlog.save()"| D1
    P4_4 -->|"200 {success, blog}"| Admin

    Admin -->|"DELETE /api/blogs/[id]"| P4_5
    P4_5 <-->|"Blog.findByIdAndDelete(id)"| D1
    P4_5 -->|"404 Not found / 200 {success}"| Admin
```

---

## 5.0 Category Taxonomy Management

- **Source Files:** `src/app/admin/(dashboard)/categories/page.tsx`, `src/app/api/categories/route.ts`, `src/app/api/categories/[id]/route.ts`, `src/lib/validations/category.ts`, `src/models/Category.ts`.

```mermaid
flowchart LR
    Admin["Administrator"]
    D1[("D1: MongoDB\nblogs collection")]
    D2[("D2: MongoDB\ncategories collection")]

    P5_1(["5.1\nEnsure Defaults &\nList Categories"])
    P5_2(["5.2\nValidate & Create\nCategory (POST)"])
    P5_3(["5.3\nUpdate Category\n(PATCH)"])
    P5_4(["5.4\nSafeguard Check &\nDelete (DELETE)"])

    Admin -->|"GET /api/categories"| P5_1
    D2 <-->|"ensureDefaultCategories() + find()"| P5_1
    D1 -->|"Blog.countDocuments({category: title})"| P5_1
    P5_1 -->|"200 {categoriesWithCount}"| Admin

    Admin -->|"POST /api/categories"| P5_2
    P5_2 <-->|"Duplicate slug/title check -> 400"| D2
    P5_2 -->|"Category.create()"| D2
    P5_2 -->|"201 {success, category}"| Admin

    Admin -->|"PATCH /api/categories/[id]"| P5_3
    P5_3 <-->|"UpdateCategorySchema + save()"| D2
    P5_3 -->|"200 {success, category} / 404"| Admin

    Admin -->|"DELETE /api/categories/[id]"| P5_4
    D1 -->|"Count associated blogs"| P5_4
    P5_4 -->|"If count > 0: 400 Safeguard Error"| Admin
    P5_4 -->|"If count == 0: findByIdAndDelete()"| D2
    P5_4 -->|"200 {success}"| Admin
```

---

## 6.0 Media Asset Upload

- **Source Files:** `src/app/admin/(dashboard)/media/page.tsx`, `src/components/admin/CoverImageUploader.tsx`, `src/components/admin/InlineImageModal.tsx`, `src/app/api/upload/route.ts`, `src/lib/cloudinary-upload.ts`.

```mermaid
flowchart LR
    Admin["Administrator"]
    D6[("D6: Cloudinary\nMedia Storage")]

    P6_1(["6.1\nSelect File & Type\n(covers/content/thumbnails)"])
    P6_2(["6.2\nAuth, MIME & Size\nValidation"])
    P6_3(["6.3\nStream Buffer to\nCloudinary"])
    P6_4(["6.4\nUpdate Local\nSession UI State"])

    Admin -->|"File Input"| P6_1
    P6_1 -->|"POST /api/upload (FormData)"| P6_2
    P6_2 -->|"401 Unauthorized\n400 Missing/Invalid MIME/Size"| Admin
    P6_2 -->|"Buffer"| P6_3
    P6_3 -->|"upload_stream(quality: auto,\nfetch_format: auto)"| D6
    D6 -->|"secure_url, public_id,\nwidth, height, format, bytes"| P6_3
    P6_3 -->|"200 JSON Response"| P6_4
    P6_4 -->|"Preview & Copy URL/Markdown\n(Ephemeral React State)"| Admin
```

---

## 7.0 Contact & Enquiry Handling

- **Source Files:** `src/app/contact/page.tsx`, `src/components/Saybonjur/inquiry-form.tsx`, `src/components/Saybonjur/contact-information.tsx`, `src/data/say-bonjur/data.ts`.

```mermaid
flowchart LR
    Visitor["Website Visitor"]
    D4[("D4: Static Data\nsay-bonjur/data.ts")]
    Social["External Channels\n(WhatsApp, Phone, Email)"]

    P7_1(["7.1\nRender Form Options\n& Contact Cards"])
    P7_2(["7.2\nClient Form Submit\n(Local State Only)"])

    D4 -->|"programOptions,\nproficiencyOptions,\nfaqGroups"| P7_1
    P7_1 -->|"Display Form & Cards"| Visitor

    Visitor -->|"Fill Fields & Submit"| P7_2
    P7_2 -->|"event.preventDefault()\nsetSubmitted(true)\n(NO API / NO DB / NO Email)"| Visitor

    Visitor -.->|"Click ContactCard\n(wa.me, tel:, mailto:)"| Social
```
