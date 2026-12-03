# Data Flow Diagram — Level 1 (System Decomposition)

The Level 1 DFD decomposes **Process 0.0 (TLF System)** into seven actual processes observed in the codebase and six data stores.

## Process & Data Store Legend

- **Processes:**
  - `1.0` Admin Authentication & Session Management (`src/lib/admin/auth.ts`, `/api/admin/auth/*`, `/admin/login`)
  - `2.0` Public Marketing & Program Delivery (`/`, `/about`, `/programs`, `/legal`)
  - `3.0` Public Blog Publishing & Seeding (`/blog`, `/blog/[slug]`, `/blog/category/[category]`, `src/lib/blog/posts.ts`)
  - `4.0` Blog CMS Management (`/admin`, `/admin/blogs/*`, `/api/blogs/*`)
  - `5.0` Category Taxonomy Management (`/admin/categories`, `/api/categories/*`)
  - `6.0` Media Asset Upload (`/admin/media`, `CoverImageUploader`, `InlineImageModal`, `/api/upload`)
  - `7.0` Contact & Enquiry Handling (`/contact`, `InquiryForm`, `ContactInformation`)

- **Data Stores:**
  - `D1` MongoDB `blogs` collection (`src/models/Blog.ts`)
  - `D2` MongoDB `categories` collection (`src/models/Category.ts`)
  - `D3` Local MDX Seed Files (`content/blog/*.mdx`)
  - `D4` Static TypeScript Modules (`src/data/programs.ts`, `src/data/say-bonjur/data.ts`, `src/lib/legal/data.ts`, `src/lib/blog/categories.ts`)
  - `D5` Browser Cookie Store (`tll_admin_session`)
  - `D6` Cloudinary Object Storage (`the-language-landscape/blogs/{type}`)

```mermaid
flowchart TB
    %% External Entities
    Visitor["Website Visitor"]
    Admin["Administrator"]
    Social["External Contact & Share\n(WhatsApp, Email, Tel, LinkedIn, X)"]

    %% Data Stores
    D1[("D1: MongoDB\nblogs collection")]
    D2[("D2: MongoDB\ncategories collection")]
    D3[("D3: Local MDX Files\ncontent/blog/")]
    D4[("D4: Static TS Data\nsrc/data/ & src/lib/")]
    D5[("D5: Cookie Store\ntll_admin_session")]
    D6[("D6: Cloudinary\nMedia Storage")]

    %% Processes
    P1(["1.0\nAdmin Auth &\nSession Mgmt"])
    P2(["2.0\nPublic Marketing &\nProgram Delivery"])
    P3(["3.0\nPublic Blog\nPublishing & Seeding"])
    P4(["4.0\nBlog CMS\nManagement"])
    P5(["5.0\nCategory Taxonomy\nManagement"])
    P6(["6.0\nMedia Asset\nUpload"])
    P7(["7.0\nContact & Enquiry\nHandling"])

    %% 1.0 Auth Flows
    Admin -->|"Username & Password"| P1
    P1 -->|"Set/Delete Signed Cookie"| D5
    D5 -->|"Session Token"| P1
    P1 -->|"Auth Status / Redirect"| Admin

    %% 2.0 Public Marketing Flows
    Visitor -->|"Page Requests (/, /about, /programs, /legal)"| P2
    D4 -->|"Programs & Legal Clauses"| P2
    P2 -->|"Rendered Pages"| Visitor

    %% 3.0 Public Blog Flows
    Visitor -->|"Blog & Category Requests"| P3
    D3 -->|"Initial MDX Seed (if D1 empty)"| P3
    P3 <-->|"Seed / Query Published Blogs"| D1
    D4 -->|"Static BLOG_CATEGORIES"| P3
    D5 -->|"Admin Session (for Draft Preview)"| P3
    P3 -->|"Rendered Articles & JSON-LD"| Visitor
    P3 -.->|"Share URLs (LinkedIn, WhatsApp, X)"| Social

    %% 4.0 Blog CMS Flows
    Admin -->|"Create / Edit / Publish / Delete Blog"| P4
    D5 -->|"Verify Admin Session"| P1
    P1 -.->|"Auth Verification"| P4
    P4 <-->|"Blog CRUD & Counts"| D1
    P4 -->|"Updated Blog State"| Admin

    %% 5.0 Category CMS Flows
    Admin -->|"Create / Edit / Delete Category"| P5
    P1 -.->|"Auth Verification"| P5
    P5 <-->|"Category CRUD & Seeding"| D2
    D1 -->|"Associated Blog Count Check"| P5
    P5 -->|"Category List & Errors"| Admin

    %% 6.0 Media Upload Flows
    Admin -->|"Image File + Folder Type"| P6
    P1 -.->|"Auth Verification"| P6
    P6 -->|"Upload Buffer Stream"| D6
    D6 -->|"Secure URL & publicId"| P6
    P6 -->|"URL / Markdown Snippet"| Admin

    %% 7.0 Contact Flows
    Visitor -->|"Enquiry Form Input (UI Only)"| P7
    D4 -->|"Program Options & FAQs"| P7
    P7 -->|"Local Confirmation State"| Visitor
    Visitor -.->|"Direct Clicks (wa.me, mailto:, tel:)"| Social
```
