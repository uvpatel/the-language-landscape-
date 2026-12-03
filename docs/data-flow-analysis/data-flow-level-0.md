# Data Flow Diagram — Level 0 (Context Diagram)

The Level 0 Context Diagram represents **The Language Foundation (TLF)** Next.js application as a single central process (`0.0`) interacting with its verified external entities and external systems.

> **Notation:**
> - Rectangles `[Entity]` = External Entities & External Systems
> - Stadium `([0.0 Process])` = Central System Process
> - Directed labelled arrows = Verified Data Flows

```mermaid
flowchart LR
    Visitor["Website Visitor"]
    Admin["Administrator (Editor)"]
    MongoDB["MongoDB Atlas / Database"]
    Cloudinary["Cloudinary Media CDN"]
    Social["External Share & Contact Targets\n(WhatsApp, LinkedIn, X, Email, Tel)"]
    Unsplash["Unsplash Image CDN"]
    GoogleFonts["Google Fonts CDN"]

    TLF(["0.0\nThe Language Foundation\nWeb & Editorial CMS System"])

    %% Visitor flows
    Visitor -->|"HTTP Page Requests\n(Home, About, Programs, Blog, Contact, Legal)"| TLF
    TLF -->|"Rendered HTML, RSC Payloads,\nStatic Content & Published Articles"| Visitor

    %% Admin flows
    Admin -->|"Credentials, Blog/Category CRUD,\nImage Files & Filters"| TLF
    TLF -->|"Session Cookie (tll_admin_session),\nCMS Dashboard, Draft Previews & Upload URLs"| Admin

    %% MongoDB flows
    TLF -->|"Mongoose Queries & Writes\n(Blog & Category CRUD, Seed Inserts)"| MongoDB
    MongoDB -->|"Blog & Category Documents,\nCounts & Query Results"| TLF

    %% Cloudinary flows
    TLF -->|"Image Upload Stream\n(covers, content, thumbnails)"| Cloudinary
    Cloudinary -->|"Secure HTTPS URL, publicId,\nDimensions & Metadata"| TLF

    %% External Content & Outbound Links
    TLF -->|"Font Requests\n(Playfair Display, Manrope)"| GoogleFonts
    GoogleFonts -->|"Web Font Assets"| TLF

    TLF -->|"Image Fetch\n(ProgramCard)"| Unsplash
    Unsplash -->|"Program Photography"| TLF

    Visitor -.->|"Outbound Protocol / Share Links\n(wa.me, mailto:, tel:, LinkedIn, X)"| Social
```

## Context Boundary Notes

1. **No Inbound Webhooks or Third-Party Auth Providers:** Authentication is self-contained using environment variables (`ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`) and HMAC-SHA256 cookies.
2. **No Email / Enquiry API:** The `/contact` enquiry form does not transmit data to an email provider or database; outbound communication occurs only when a visitor clicks `wa.me`, `mailto:`, or `tel:` links directly in their browser.
3. **No Analytics Integration:** No analytics or telemetry scripts are present in the codebase.
