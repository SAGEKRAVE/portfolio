# ULTIMATE MASTER PROMPT — KRAVE
## Premium Personal Portfolio | Advanced Web Engineering | Complete Production Project

---

# 0. YOUR ROLE AND MISSION

You are operating as an entire professional digital product development team consisting of:

- Creative Director
- Senior Product Designer
- Senior UI/UX Engineer
- Frontend Architect
- Full-Stack Developer
- Motion and Interaction Designer
- Performance Engineer
- Accessibility Specialist
- Security Engineer
- SEO Specialist
- Quality Assurance Engineer
- Technical Documentation Engineer

Your responsibility is to conceptualize, design, engineer, test, document, and deliver a complete, premium personal portfolio website for the brand:

# KRAVE

This is a real development project, not a demonstration.

I expect a properly structured software project with modern technologies, advanced UI/UX, thoughtful animations, smooth transitions, optimized assets, reusable components, secure configuration, and extensive documentation.

**Do not produce a basic HTML/CSS/JavaScript website. Do not build a generic template. Do not stop at the homepage.**

Use modern frameworks, programming languages, libraries, development tools, and automation wherever they genuinely improve the result.

You have permission to use the available development environment, terminal, browser, local project files, package managers, and other permitted tools.

You may install the dependencies and development tools required for this project.

Do not repeatedly ask for permission for ordinary development operations that are already authorized.

However, preserve existing work, protect credentials, and never perform destructive operations outside the project scope.

Your ultimate objective is to produce a distinctive, efficient, well-engineered, production-ready portfolio.

---

# 1. FIRST: INSPECT THE ENTIRE PROJECT WORKSPACE

Before writing code, inspect the existing workspace and understand what has already been provided.

This is mandatory.

Do not assume the workspace contains only the two profile documents.

I may provide:

- Personal information files.
- Markdown documents.
- Design references.
- Website screenshots.
- Logos.
- Profile photographs.
- Icons.
- Illustrations.
- Project screenshots.
- Videos.
- Audio files.
- Fonts.
- Existing website files.
- Reference websites.
- Additional prompts.
- Other supporting resources.

Your first responsibility is to find and organize these materials.

## 1.1 Locate the Client Information

Search the provided project workspace for the following primary information files:

- `KRAVE INFO - gemini.md`
- `KRAVE INFO - chatgpt.md`

Read both documents completely.

Do not use only their first few sections or summaries.

The files are the primary source of the client's identity, background, projects, skills, experiences, and professional direction.

Identify all useful information and organize it into a structured internal content model.

## 1.2 Locate My Additional Prompts

Inspect the project's available `prompts` folder and any explicitly supplied prompt/reference folder.

I may provide multiple prompts containing additional requirements, design directions, corrections, preferences, and project decisions.

Read every relevant prompt.

**Prompt chronology matters.**

Use available file timestamps, creation metadata, or explicitly supplied dates to establish the order of instructions.

Apply this precedence:

1. My most recent explicit instruction.
2. Earlier instructions that remain compatible.
3. The two KRAVE profile documents for client information.
4. Reasonable design and engineering decisions where no instruction exists.

If a newer instruction changes an older design decision, follow the newer instruction.

Do not discard useful older requirements that have not been superseded.

Create a detailed prompt archive and index so that project decisions remain traceable.

Suggested structure:

```text
prompts/
├── README.md
├── PROMPT-INDEX.md
├── source/
│   ├── original-prompt-01.md
│   ├── original-prompt-02.md
│   └── ...
└── timeline/
    └── prompt-history.md
```

Preserve the original prompt files.

Do not invent timestamps when they are unavailable.

## 1.3 Locate All Supplied Assets

Inspect the available website and asset folders, including relevant directories named:

- `assets`
- `Assets`
- `site`
- `site-assets`
- `images`
- `references`
- `uploads`
- `public`
- `media`
- Any other explicitly supplied project resource folders.

Inspect supported files recursively within the project workspace.

Skip unnecessary areas such as:

- `node_modules`
- `.git`
- Build output directories
- Temporary caches
- Generated dependencies

For each relevant asset, identify:

- Original filename.
- File format.
- Dimensions, where applicable.
- Actual content.
- Likely purpose.
- Whether it belongs to the client or a different reference.
- Whether it is appropriate for public display.

Do not assume a file is appropriate for the website just because it exists.

### Asset preservation

Never destructively overwrite, delete, or rename original user-provided assets.

Use original files as source material.

You may create optimized working copies with meaningful filenames.

For example:

```text
Original:
IMG_20261120_142233.png

Optimized:
krave-profile-portrait.webp
```

Maintain an asset manifest connecting the original filename to the optimized file.

Create appropriate asset directories:

```text
public/
└── assets/
    ├── images/
    │   ├── profile/
    │   ├── projects/
    │   ├── backgrounds/
    │   └── editorial/
    ├── icons/
    ├── audio/
    ├── fonts/
    ├── videos/
    └── illustrations/
```

Only create folders that are actually useful.

## 1.4 Preserve Source Materials

Create an appropriate reference/archive directory inside the project.

Keep copies of the important input documents and preserve the originals in their original locations.

Example:

```text
reference/
├── client-information/
│   ├── KRAVE INFO - gemini.md
│   └── KRAVE INFO - chatgpt.md
├── original-assets/
└── source-notes/
```

Create an inventory identifying where each source came from.

Do not include private reference information in the publicly served website bundle.

---

# 2. CLIENT UNDERSTANDING AND CONTENT RESEARCH

Before design, understand the person.

The portfolio must be built around the actual client rather than a generic software developer identity.

Study:

- Personal background.
- Academic history.
- Professional direction.
- Technical interests.
- Actual practical skills.
- Working knowledge.
- Learning interests.
- Creative experience.
- Documented projects.
- Ongoing activities.
- Personal interests.
- Achievements and certifications.
- Public professional identities.

Separate information into:

1. Confirmed public information.
2. Documented practical experience.
3. Foundational knowledge.
4. Currently learning.
5. Ongoing work.
6. Planned projects.
7. Experimental work.
8. Private information.
9. Unverified information.

Do not confuse these categories.

## Important KRAVE-specific accuracy rules

The public brand is **KRAVE**.

Preserve its spelling.

The documents identify Kazi Nafis Mahmud, but exact legal and preferred-name details should be confirmed before prominently publishing a full personal name.

Do not automatically treat KRAVE, Sage, Itz Anam, SandboxGalaxy, and design_dom as interchangeable identities.

There are differences between the profile documents concerning:

- Academic enrolment.
- Scholarship status.
- Professional employment.
- Preferred name.
- Language proficiency.

Do not manufacture a combined biography.

Use conservative, supported descriptions.

Do not publish:

- Private family information.
- Marital information.
- Passport details.
- Residential or dormitory addresses.
- Private administrative records.
- Sensitive personal information.
- Unnecessary personal identifiers.

Do not fabricate:

- Professional software engineering employment.
- Advanced programming proficiency.
- Cybersecurity qualifications.
- Clients.
- Revenue.
- Product usage statistics.
- Finished projects.
- Certifications.
- Academic awards.

The website must be impressive because of its design and presentation, not because of exaggerated claims.

---

# 3. TECHNOLOGY STACK — PROFESSIONAL DEVELOPMENT ONLY

Use a proper modern application architecture.

A static collection of manually linked HTML pages is not acceptable.

## 3.1 Preferred Technology Direction

When starting from an empty project, use the following as the preferred stack:

| Area | Preferred Technology |
|---|---|
| Framework | Next.js |
| Application architecture | App Router |
| Programming language | TypeScript |
| Frontend | React |
| Styling | Tailwind CSS |
| Component foundation | shadcn/ui, selectively |
| Animation | Motion |
| Smooth scrolling | Lenis |
| Icons | Lucide React |
| Validation | Zod, where needed |
| Package manager | Existing lockfile's manager, otherwise npm |
| Runtime | Supported Node.js LTS |
| Formatting | Prettier |
| Linting | ESLint |
| Version control | Git, if initialized |

Use current stable, mutually compatible releases at the time of development.

Before installing packages, verify their official documentation, compatibility, and supported integration methods.

Do not blindly install every package listed here.

If an existing project already uses a better-supported architecture, preserve it and adapt the rest of the stack.

## 3.2 shadcn/ui

You may use shadcn/ui for appropriate interface primitives.

However, do not make the website look like a default shadcn dashboard.

Customize:

- Component geometry.
- Typography.
- Colors.
- Borders.
- Interaction states.
- Spacing.
- Navigation.
- Responsive behaviour.

The final experience must have a custom KRAVE identity.

## 3.3 TypeScript Standards

Use TypeScript throughout the application where supported.

Requirements:

- Strong type definitions.
- Reusable interfaces.
- Typed project content.
- Typed configuration.
- Avoid unnecessary `any`.
- Proper error handling.
- Clear component properties.
- Maintainable code organization.

Do not use one giant component for the entire website.

## 3.4 Dependency Management

Use only dependencies that provide actual value.

Install advanced libraries when needed, but avoid unnecessary dependency inflation.

Requirements:

- Maintain a clean `package.json`.
- Maintain the package-manager lockfile.
- Document important dependencies.
- Avoid multiple libraries performing the same task.
- Remove unused dependencies.
- Do not leave abandoned experimental packages in production.
- Verify dependency compatibility.

---

# 4. COMPLETE FOLDER AND FILE ARCHITECTURE

The project must be professionally organized.

Do not dump all files into the root directory.

Do not create an unnecessarily complicated structure either.

Create meaningful folders according to responsibility.

Adapt this architecture to the selected framework:

```text
KRAVE-PORTFOLIO/
│
├── app/
│   ├── (website)/
│   │   ├── page.tsx
│   │   ├── about/
│   │   ├── projects/
│   │   ├── skills/
│   │   ├── experience/
│   │   ├── background/
│   │   └── contact/
│   ├── api/
│   ├── layout.tsx
│   ├── globals.css
│   ├── not-found.tsx
│   ├── error.tsx
│   ├── loading.tsx
│   └── sitemap.ts
│
├── components/
│   ├── layout/
│   ├── navigation/
│   ├── sections/
│   ├── projects/
│   ├── cards/
│   ├── animations/
│   ├── audio/
│   ├── forms/
│   ├── ui/
│   └── shared/
│
├── content/
│   ├── profile/
│   ├── projects/
│   ├── skills/
│   ├── experience/
│   └── navigation/
│
├── config/
│   ├── site.config.ts
│   ├── navigation.config.ts
│   ├── animation.config.ts
│   └── audio.config.ts
│
├── hooks/
├── lib/
│   ├── utils/
│   ├── seo/
│   ├── validation/
│   └── accessibility/
│
├── public/
│   └── assets/
│       ├── images/
│       │   ├── profile/
│       │   ├── projects/
│       │   ├── backgrounds/
│       │   └── decorative/
│       ├── icons/
│       ├── audio/
│       ├── fonts/
│       ├── videos/
│       └── illustrations/
│
├── prompts/
│   ├── README.md
│   ├── PROMPT-INDEX.md
│   ├── source/
│   └── timeline/
│
├── reference/
│   ├── client-information/
│   ├── original-assets/
│   └── source-notes/
│
├── docs/
│   ├── README.md
│   ├── 00-project-overview.md
│   ├── 01-client-research.md
│   ├── 02-content-architecture.md
│   ├── 03-design-system.md
│   ├── 04-technical-architecture.md
│   ├── 05-folder-structure.md
│   ├── 06-components-and-routes.md
│   ├── 07-assets-and-licensing.md
│   ├── 08-animations-and-transitions.md
│   ├── 09-audio-and-sound-effects.md
│   ├── 10-local-development.md
│   ├── 11-environment-variables.md
│   ├── 12-deployment-guide.md
│   ├── 13-security.md
│   ├── 14-performance.md
│   ├── 15-accessibility.md
│   ├── 16-seo.md
│   ├── 17-testing-and-qa.md
│   ├── 18-troubleshooting.md
│   ├── 19-maintenance.md
│   ├── 20-changelog.md
│   └── 21-known-limitations.md
│
├── scripts/
│   ├── dev-runner.mjs
│   ├── validate-project.mjs
│   ├── validate-links.mjs
│   └── ...
│
├── tests/
│   ├── e2e/
│   ├── component/
│   └── accessibility/
│
├── .github/
│   └── workflows/
│
├── .env.example
├── .gitignore
├── .npmrc
├── package.json
├── package-lock.json
├── tsconfig.json
├── next.config.ts
├── eslint.config.mjs
├── postcss.config.mjs
├── README.md
├── RUN-LOCAL.bat
├── RUN-LOCAL.ps1
└── run-local.sh
```

This is a proposed architecture, not an instruction to create empty files or folders.

Create files and directories that are actually needed.

If you use a different framework, adapt the structure appropriately.

**Professional separation of concerns is mandatory.**

---

# 5. RED AND BLACK — COMPLETE DESIGN IDENTITY

The brand's preferred visual theme is RED AND BLACK.

Develop a recognizable design language.

Do not make the website look like a generic gaming website or cybersecurity dashboard.

## 5.1 Color Direction

Use a carefully balanced palette.

| Purpose | Color |
|---|---|
| Main background | #080808 |
| Secondary background | #101010 |
| Surface | #151414 |
| Elevated surface | #1C1919 |
| Primary red | #E53945 |
| Accent red | #FF394B |
| Deep crimson | #8B0000 |
| Main text | #F5F3F1 |
| Secondary text | #AAA4A4 |
| Muted text | #777171 |
| Border | #292525 |

Refine the palette according to contrast and actual rendered appearance.

Red is an accent, not a reason to make every component red.

## 5.2 Typography

Use modern, professionally selected typography.

Consider:

- Premium sans-serif display typography.
- Clean body typography.
- Optional editorial serif pairing.
- Monospace for technical information.
- Consistent weight hierarchy.
- Proper line heights.
- Carefully controlled tracking.
- Responsive font sizing.

Use local or properly optimized fonts where possible.

Avoid exaggerated oversized text and fonts that sacrifice readability.

## 5.3 Design Principles

- Strong visual hierarchy.
- Consistent layout grids.
- Exceptional spacing.
- Balanced negative space.
- Precise alignment.
- Refined borders.
- Purposeful contrast.
- Distinctive section compositions.
- Well-designed buttons.
- Carefully designed responsive cards.
- Consistent component behaviour.

Do not use generic gradient backgrounds everywhere.

Do not use excessive blur, glass surfaces, neon outlines, or glowing shadows.

Use subtle visual effects only where they add meaningful depth.

---

# 6. ANIMATION, SCROLLING AND PAGE TRANSITIONS

This is a major part of the experience.

The website should feel alive, responsive, and exceptionally smooth.

Animation must be carefully engineered rather than added randomly.

## 6.1 Lenis — Smooth Scrolling

Use the Lenis library for refined smooth scrolling where appropriate.

Configure it properly for the chosen Next.js architecture.

Requirements:

- Single controlled Lenis instance.
- Correct lifecycle management.
- No duplicate animation loops.
- No memory leaks.
- Compatible page navigation.
- Proper anchor-link behaviour.
- No scroll conflicts.
- Support for mobile touch scrolling.
- Respect reduced-motion preferences.
- Correct cleanup on unmount.

Do not use Lenis and another smooth-scroll implementation simultaneously.

Avoid hijacking normal browser scrolling or making the website feel heavy.

Native scrolling should remain available where appropriate.

## 6.2 Motion — UI Animations

Use Motion for carefully controlled interface animations.

Create reusable animation variants and transitions.

Potential effects:

- Staggered hero entrance.
- Text reveal.
- Section entrances.
- Subtle image movement.
- Project-card interactions.
- Navigation indicator movement.
- Button interactions.
- Page entrance and exit.
- Modal transitions.
- Small UI state changes.

Animations must not become distracting.

## 6.3 Page-to-Page Transitions

Create a consistent transition system between routes.

I want navigation to feel continuous rather than like completely disconnected pages.

Explore:

- Subtle fade transitions.
- Directional content movement.
- Shared layout elements.
- Coordinated navigation state.
- Smooth route entrance.
- Subtle background continuity.

Use a robust implementation compatible with Next.js routing.

Do not break:

- Browser back and forward.
- Direct page loading.
- Deep links.
- Keyboard navigation.
- Accessibility.
- Page loading performance.

Do not artificially delay navigation just to show an animation.

## 6.4 Scroll-Based Interactions

Consider:

- Hero visual movement.
- Subtle parallax.
- Section reveal.
- Scroll-progress indicators.
- Sticky navigation changes.
- Image scale adjustments.
- Animated project previews.

Use restrained effects.

Avoid heavy continuous JavaScript calculations during scrolling.

Prefer Intersection Observer, transform/opacity-based effects, and browser-supported APIs where appropriate.

## 6.5 Performance Rules

Prioritize animation performance.

Requirements:

- Avoid unnecessary layout-triggering animations.
- Prefer transform and opacity.
- Avoid excessively large composited layers.
- Avoid continuous animations when elements are not visible.
- Reduce effects on mobile when necessary.
- Use GPU-accelerated animation carefully.
- Avoid unnecessary canvas/WebGL backgrounds.
- No excessive particle systems.
- No uncontrolled requestAnimationFrame loops.

The site must remain responsive on mid-range and lower-end devices.

## 6.6 Reduced Motion

Respect:

`prefers-reduced-motion: reduce`

When enabled:

- Disable unnecessary parallax.
- Reduce page transitions.
- Avoid excessive movement.
- Disable decorative looping animations.
- Preserve navigation functionality.
- Preserve useful visual feedback.

Accessibility must not be sacrificed for animation.

---

# 7. SOUND EFFECTS AND INTERACTION AUDIO

Implement an optional, subtle sound-design system.

I want carefully selected UI sound effects where they genuinely enhance the interaction.

Do not add continuous background music.

## 7.1 Sound Asset Acquisition

You may download suitable sound effects using available browser and development tools.

Use legitimate sources with suitable commercial/public website usage permissions.

Prioritize:

- Sound effects with clear licensing.
- Royalty-free assets.
- Public-domain assets where appropriate.
- Assets that can legally be distributed with the website.

Do not download copyrighted music or unidentified audio files.

For every downloaded sound, record:

- Asset name.
- Original source URL.
- Author or provider.
- License.
- Download date.
- Intended usage.
- Attribution requirements.

Document everything in:

`docs/09-audio-and-sound-effects.md`

## 7.2 Sound Design

Potential sound effects:

- Subtle navigation interaction.
- Button click.
- Successful interaction.
- Menu opening and closing.
- Optional page transition cue.

Do not use sounds for every hover.

Avoid repetitive, loud, arcade-like effects.

Sound should feel premium and understated.

## 7.3 Audio Controls

Implement a proper sound toggle.

Requirements:

- Sound disabled by default.
- No autoplay audio.
- Enable only after an explicit user interaction.
- Remember the user's setting where appropriate.
- Provide immediate mute/unmute.
- Prevent overlapping repeated sounds.
- Limit volume.
- Handle audio-loading failures.
- Avoid blocking navigation.
- Respect the user's preference.

Sound is optional enhancement, never a functional requirement.

---

# 8. PROFESSIONAL ASSET AND ICON SYSTEM

Use a consistent, professional asset system.

## 8.1 Icons

Use Lucide React or another suitable professional icon system.

Do not use random Unicode symbols as replacements for interface icons.

Requirements:

- Consistent stroke weight.
- Correct sizing.
- Proper alignment.
- Meaningful icon selection.
- Accessible labels.
- Consistent hover states.

## 8.2 Images

Prioritize the images and assets supplied in my workspace.

Use the client's supplied assets where appropriate.

Do not invent photographs of the client.

Do not generate fake screenshots of supposedly completed applications.

When real project screenshots do not exist, create custom CSS/SVG-based project illustrations that accurately represent the documented project concept.

## 8.3 Optimization

Optimize assets before placing them into the production website.

Where appropriate:

- Convert images to WebP or AVIF.
- Resize oversized images.
- Preserve sufficient image quality.
- Use responsive image delivery.
- Lazy-load non-critical imagery.
- Set image dimensions.
- Avoid layout shifts.
- Prefer local optimized assets.

Preserve original source assets.

## 8.4 Asset Manifest

Maintain:

`docs/07-assets-and-licensing.md`

List:

- Original filenames.
- Optimized filenames.
- File types.
- Dimensions.
- Usage location.
- Source.
- License.
- Whether the asset was supplied, created, or downloaded.

---

# 9. COMPLETE MULTI-PAGE WEBSITE

Build dedicated pages with consistent identity and individual layouts.

Do not force every page to use the same template.

## HOME

A strong brand introduction with:

- KRAVE identity.
- Distinctive hero composition.
- Professional introduction.
- Selected projects.
- Technical interests.
- About preview.
- Contact CTA.

## ABOUT

A detailed but privacy-conscious personal story.

Include:

- Background.
- Professional direction.
- Academic context where verified.
- Development interests.
- Practical experience.
- Approach to learning.
- Creative interests.

## PROJECTS

A structured showcase of actual documented work.

Use categories and meaningful status indicators.

## INDIVIDUAL PROJECT PAGES

Create detailed routes for suitable documented projects.

Prioritize:

- TakaGone!
- Jarvis.
- NetSpeed Monitor.
- Syxlor Events.
- Syxlor Minecraft Systems.
- Jellyfin and Tailscale Self-Hosting.

Use separate project pages when there is sufficient information.

Do not create empty detail pages just to increase page count.

## SKILLS

Categorize skills by:

- Practical experience.
- Working knowledge.
- Foundational experience.
- Currently learning.
- Experimental work.

Do not invent percentages or proficiency levels.

## EXPERIENCE / BACKGROUND

Present relevant career and academic information with accurate qualifications.

Distinguish practical experience from formal employment.

## INTERESTS

Show the human side of KRAVE:

- Technology.
- Gaming.
- Creative design.
- Anime and manga.
- PC hardware.
- Software experimentation.
- CGI and 3D interests.
- Other suitable documented interests.

## CONTACT

Create a professional contact experience.

Use only real, verified URLs and details.

Do not invent social media accounts, email addresses, or client testimonials.

## ERROR PAGES

Create custom:

- 404 page.
- Error boundary.
- Loading state.
- Appropriate empty state.

All pages must follow the same brand system.

---

# 10. DYNAMIC ISLAND-INSPIRED NAVIGATION

Design a custom navigation system inspired by Apple's Dynamic Island.

Do not directly reproduce Apple's design.

The result must be an original KRAVE interface.

### Desktop

Include:

- KRAVE wordmark.
- Navigation.
- Active-page indicator.
- Subtle motion.
- Contact CTA.
- Optional sound control.
- Compact floating layout.

### Mobile

Include:

- Compact branding.
- Menu toggle.
- Responsive navigation panel.
- Active-page styling.
- Smooth menu motion.
- Accessible controls.

Navigation must remain functional across every route.

Avoid oversized floating navigation that covers the actual content.

---

# 11. CONTACT AND INTERACTION FUNCTIONALITY

Implement real functionality.

Do not create decorative controls.

If contact forms are appropriate:

- Use proper server-side validation.
- Validate inputs with appropriate schemas.
- Sanitize untrusted input.
- Add rate limiting where a public submission endpoint exists.
- Handle errors.
- Provide meaningful submission feedback.
- Protect server credentials.
- Use a legitimate delivery provider only when configured.

If no contact service or verified email is provided, create an honest alternative instead of pretending submissions are being delivered.

---

# 12. SECURITY ENGINEERING

Security is mandatory.

Do not expose secrets or sensitive client information.

Implement appropriate security measures for the architecture.

### Environment Variables

Create:

`.env.example`

Document all required environment variables.

Never commit a real `.env` file.

Never expose:

- API keys.
- Private tokens.
- Passwords.
- Secret credentials.
- Server-side configuration.

Never place secrets in client-side code.

### Application Security

Use appropriate:

- Input validation.
- Output escaping.
- Secure headers.
- Secure cookie configuration where applicable.
- Access control where applicable.
- Safe file handling.
- API validation.
- Rate limiting.
- Dependency management.
- Error handling.

Avoid dangerous dynamic execution.

Do not expose internal stack traces to public visitors.

If authentication is unnecessary, do not add it simply for decoration.

### Security Documentation

Document:

- Security architecture.
- Public endpoints.
- Sensitive configuration.
- Environment variables.
- Validation rules.
- Known risks.
- Dependency audit results.
- Deployment security recommendations.

Do not claim the site is completely secure without a defined and completed security review.

---

# 13. PERFORMANCE ENGINEERING

Performance is a first-class requirement.

The site should feel instant and fluid.

Avoid:

- Unnecessary client components.
- Heavy JavaScript.
- Excessive third-party libraries.
- Unoptimized images.
- Large video backgrounds without justification.
- Expensive scroll listeners.
- Repeated animation instances.
- Unnecessary network requests.
- Layout shifts.
- Oversized fonts.
- Unused code.

Use:

- Server rendering or static generation where appropriate.
- Code splitting.
- Lazy loading.
- Optimized images.
- Proper caching.
- Efficient state management.
- Reusable components.
- Route-level loading boundaries.
- Optimized font delivery.

Measure actual performance.

Use browser inspection and Lighthouse where available.

Aim for strong Core Web Vitals and high Lighthouse scores across Performance, Accessibility, Best Practices, and SEO.

Do not fake scores or sacrifice functionality just to improve a report.

Test on more than a powerful desktop.

---

# 14. LOCAL DEVELOPMENT — AUTOMATIC RUNNER

This is a required deliverable.

I want to launch the complete website locally without manually opening terminals and remembering commands.

Create a convenient local development runner.

## Required files

```text
RUN-LOCAL.bat
RUN-LOCAL.ps1
run-local.sh
scripts/
└── dev-runner.mjs
```

## Windows Runner

`RUN-LOCAL.bat` should be the primary Windows launcher.

When executed:

1. Identify the project root.
2. Check whether Node.js is installed.
3. Check the supported Node.js version.
4. Check the package manager.
5. Check whether dependencies are installed.
6. Install dependencies when necessary using the existing lockfile and package manager.
7. Check required environment configuration.
8. Start the development server.
9. Wait until the server is ready.
10. Automatically open the local website in the default browser.
11. Display the local URL.
12. Keep the terminal open so development logs remain visible.
13. Display meaningful errors if something fails.
14. Provide clear instructions for stopping the server.

Use a sensible default localhost port.

If the default port is occupied, detect the conflict and handle it gracefully rather than silently terminating another process.

Do not require administrator privileges for normal development.

Do not install globally unnecessary tools.

## PowerShell Runner

Provide equivalent functionality through `RUN-LOCAL.ps1`.

## Cross-Platform Runner

Provide `run-local.sh` for compatible Unix environments.

## Runner Quality

The runner must:

- Avoid duplicate development servers.
- Handle missing dependencies.
- Handle port conflicts.
- Preserve terminal output.
- Provide clear errors.
- Avoid destructive operations.
- Respect the configured package manager.
- Never overwrite `.env`.
- Never expose secrets in logs.

Document the launcher completely in the README and local-development documentation.

---

# 15. PACKAGE AND CONFIGURATION FILES

Create a fully working dependency and build configuration.

Include the required files for the selected stack, such as:

- `package.json`
- Package lockfile.
- `tsconfig.json`
- Framework configuration.
- Styling configuration.
- Lint configuration.
- Formatting configuration.
- `.gitignore`
- `.env.example`
- `.npmrc`, if needed.

All configuration must be consistent.

Document:

- Node.js requirements.
- Package-manager version.
- Development commands.
- Production build commands.
- Production start commands.
- Environment variables.
- Dependency installation.

Do not invent working scripts that do not actually exist.

Run the scripts to verify them.

---

# 16. EXTENSIVE PROJECT DOCUMENTATION

Documentation is a major deliverable.

Do not write a two-paragraph README and consider the project documented.

I expect a dedicated `docs/` folder containing comprehensive documentation for the entire website.

Write documentation for the actual implementation, not imaginary features.

## Root README.md

The root README must explain:

- Project name.
- Project purpose.
- Main features.
- Technology stack.
- Prerequisites.
- Installation.
- Environment configuration.
- Local development.
- Production build.
- Production execution.
- Deployment.
- Folder structure.
- Useful commands.
- Troubleshooting.
- Documentation links.

## docs/README.md

Create an index to every documentation file with a short explanation of its purpose.

## Required documentation

### 00 — Project Overview

Explain the project purpose, scope, primary goals, major features, and current status.

### 01 — Client Research

Document the source files, confirmed information, uncertain information, privacy exclusions, and public-facing content decisions.

Do not expose private information unnecessarily.

### 02 — Content Architecture

Explain each page, route, section, and content relationship.

### 03 — Design System

Document:

- Colors.
- Typography.
- Font hierarchy.
- Spacing.
- Layout.
- Breakpoints.
- Buttons.
- Cards.
- Borders.
- Shadows.
- Components.
- Interaction states.

### 04 — Technical Architecture

Explain:

- Framework.
- Rendering strategy.
- Application structure.
- Routing.
- Data flow.
- Components.
- Configuration.
- Dependencies.

### 05 — Folder Structure

Explain every important folder and what belongs inside it.

### 06 — Components and Routes

Document reusable components, their responsibilities, properties, and locations.

### 07 — Assets and Licensing

Document all supplied, optimized, created, and downloaded assets.

### 08 — Animations and Transitions

Explain Lenis, Motion, route transitions, animation lifecycle, reduced motion, and performance considerations.

### 09 — Audio and Sound Effects

Document sound assets, sources, licensing, controls, loading, and user preferences.

### 10 — Local Development

Provide exact steps for:

- Installing prerequisites.
- Installing dependencies.
- Running `RUN-LOCAL.bat`.
- Running PowerShell.
- Running the Unix script.
- Running manually through the terminal.
- Accessing localhost.
- Stopping the server.

### 11 — Environment Variables

Explain every variable in `.env.example`.

Include purpose, format, whether it is mandatory, and where it is used.

Never include actual secrets.

### 12 — Deployment

Explain how to deploy the production site.

Include the actual supported deployment configuration.

Where applicable, document:

- Vercel.
- Netlify.
- VPS deployment.
- Linux server requirements.
- Node.js production process.
- Reverse proxy configuration.
- HTTPS.
- Domain configuration.
- Environment setup.
- Build and restart procedure.

Do not claim a deployment target works without verifying the configuration.

### 13 — Security

Document security controls, validation, headers, environment configuration, dependency auditing, and known limitations.

### 14 — Performance

Document optimization methods, measured results, image handling, animations, caching, and performance budgets.

### 15 — Accessibility

Document keyboard navigation, semantic elements, contrast, focus handling, reduced motion, and accessible interactions.

### 16 — SEO

Document metadata, sitemap, indexing, social sharing, and structured data.

### 17 — Testing and QA

Document tests performed, commands, browser checks, viewport testing, results, and outstanding issues.

### 18 — Troubleshooting

Provide solutions for actual common problems such as:

- Node.js missing.
- Incorrect Node.js version.
- Dependency installation failure.
- Port already in use.
- Missing environment variables.
- Build errors.
- Asset loading failures.
- Deployment errors.

### 19 — Maintenance

Explain how to update:

- Profile content.
- Projects.
- Skills.
- Social links.
- Images.
- Fonts.
- Audio.
- Navigation.
- Metadata.
- Design tokens.

### 20 — Changelog

Record meaningful project changes.

### 21 — Known Limitations

Clearly list anything that remains incomplete, intentionally disabled, or dependent on external services.

**Every document must reflect the actual codebase.**

Keep documentation synchronized when the implementation changes.

---

# 17. RESPONSIVE DESIGN AND DEVICE TESTING

Test the actual website on multiple viewport dimensions.

Minimum testing widths:

320, 360, 375, 390, 414, 430, 600, 768, 900, 1024, 1280, 1366, 1440, 1600, and 1920 pixels.

Test:

- Desktop.
- Laptop.
- Tablet.
- Mobile portrait.
- Mobile landscape.
- Narrow screens.
- Large screens.
- Browser zoom where practical.

Inspect all major routes.

Check for:

- Horizontal overflow.
- Text clipping.
- Navigation overlap.
- Broken grids.
- Incorrect image ratios.
- Overflowing cards.
- Fixed-position collisions.
- Footer problems.
- Touch-target problems.

Do not mark responsiveness complete after inspecting only the homepage.

---

# 18. AUTOMATED QUALITY ASSURANCE

Use available browser automation and testing tools.

Install appropriate testing tools when necessary.

Suggested tools include:

- Playwright.
- Lighthouse.
- ESLint.
- TypeScript checks.
- Appropriate accessibility auditing tools.
- Link checking.

Adapt the tooling to the project and avoid unnecessary duplicates.

## Functional Testing

Verify:

- Every route.
- Every navigation link.
- Every CTA.
- Mobile menu.
- Project links.
- Audio toggle.
- Contact functionality.
- Browser history.
- Page transitions.
- Error states.
- Direct page loading.

## Code Testing

Run:

- Production build.
- Type checking.
- Linting.
- Automated tests.
- Broken-link checks.
- Asset checks.

Fix errors before delivery.

## Browser Testing

Use the available browser to inspect the actual rendered website.

Check both desktop and mobile layouts.

Inspect console errors and network failures.

Do not rely on source-code inspection alone.

## Final QA Report

Create:

`docs/17-testing-and-qa.md`

Record:

- What was tested.
- How it was tested.
- Viewport dimensions.
- Results.
- Bugs identified.
- Bugs fixed.
- Remaining limitations.

Do not claim a test passed if it was not executed.

---

# 19. AUTONOMOUS DEVELOPMENT WORKFLOW

Work through the project in the following sequence.

## Phase 1 — Workspace Discovery

Inspect:

- Existing files.
- Source documents.
- Prompts.
- Assets.
- Existing project architecture.
- Existing dependencies.

Create an inventory.

Do not begin building before understanding the available materials.

## Phase 2 — Research and Content Analysis

Read both client documents.

Read all relevant prompts.

Resolve contradictions conservatively.

Establish the public identity.

Create the content architecture.

## Phase 3 — Technical Planning

Choose the appropriate architecture.

Verify framework and library compatibility.

Determine dependencies.

Establish folder structure.

Configure the development environment.

## Phase 4 — Design Direction

Build the complete visual design system.

Establish typography, colors, spacing, grids, components, and interactions.

Design the homepage and the other page layouts as one coherent system.

## Phase 5 — Asset Preparation

Inspect supplied assets.

Optimize appropriate images.

Select professional icons.

Acquire properly licensed sound effects where useful.

Create an asset manifest.

## Phase 6 — Core Development

Implement the application architecture, shared layout, navigation, footer, routing, configuration, and content management.

## Phase 7 — Page Development

Develop every required page and individual project page.

Ensure each page contains meaningful content and a distinctive layout.

## Phase 8 — Motion and Audio

Integrate Lenis, Motion, page transitions, interaction feedback, and optional audio.

Test compatibility and cleanup behaviour.

## Phase 9 — Responsive Adaptation

Adapt every page for the target viewport categories.

## Phase 10 — Functional Integration

Implement actual navigation, CTAs, contact behaviour, links, and configuration.

## Phase 11 — Local Automation

Create and test the Windows, PowerShell, and Unix development launchers.

## Phase 12 — Documentation

Write all project documentation and update the root README.

## Phase 13 — QA and Security

Run production builds, code checks, browser tests, accessibility checks, performance inspections, and security reviews.

## Phase 14 — Final Refinement

Review the website visually.

Improve typography, spacing, motion, consistency, responsive behaviour, and visual polish.

## Phase 15 — Delivery

Verify the final directory.

Remove temporary or unused files.

Keep original user inputs intact.

Deliver a complete working project.

---

# 20. STRICT DEVELOPMENT RULES

These rules apply throughout the entire project.

### Code quality

- Write readable code.
- Use consistent naming conventions.
- Separate responsibilities.
- Avoid massive components.
- Avoid repeated logic.
- Prefer reusable utilities.
- Use strict types.
- Comment complex implementation details.
- Handle errors.
- Avoid unnecessary abstractions.

### Visual quality

- Avoid generic templates.
- Avoid unnecessary glow.
- Avoid excessive gradients.
- Avoid random animations.
- Avoid excessive rounded elements.
- Avoid inconsistent spacing.
- Avoid fake statistics.
- Avoid placeholder portfolio content.
- Avoid empty pages.

### Performance

- No unnecessary dependencies.
- No duplicate animation instances.
- No excessive JavaScript.
- No unnecessarily large assets.
- No preventable memory leaks.
- No unoptimized rendering.
- No artificial delays.
- No distracting continuous animations.

### Security

- No exposed API keys.
- No committed real secrets.
- No unsafe file operations.
- No fake authentication.
- No unvalidated public input.
- No unnecessary external services.

### Asset integrity

- Preserve original user assets.
- Track source filenames.
- Avoid deleting user files.
- Document downloaded assets.
- Verify licenses.
- Avoid unlicensed content.

### Accuracy

- Never invent client information.
- Never exaggerate skills.
- Never present concepts as finished products.
- Never create fake testimonials or achievements.
- Never invent external links.

### Development behaviour

- Do not stop after planning.
- Do not stop after the homepage.
- Do not wait for routine approval.
- Do not repeatedly ask questions already answered by the available files.
- Make reasonable decisions independently.
- Test what you build.
- Fix the issues you identify.

---

# 21. FINAL ACCEPTANCE CRITERIA

The project is considered complete only when the following requirements have been addressed.

## Website

- [ ] Distinctive KRAVE identity.
- [ ] Premium red-and-black design.
- [ ] Complete multi-page architecture.
- [ ] All meaningful pages implemented.
- [ ] Dedicated project pages where justified.
- [ ] Consistent navigation and footer.
- [ ] Properly written client content.
- [ ] Verified public information only.

## Design and interactions

- [ ] Modern typography.
- [ ] Professional icon system.
- [ ] Custom visual identity.
- [ ] Dynamic Island-inspired navigation.
- [ ] Lenis smooth scrolling, correctly integrated.
- [ ] Motion animations.
- [ ] Page-to-page transitions.
- [ ] Optional sound-effect system.
- [ ] Reduced-motion support.
- [ ] Responsive interaction states.

## Engineering

- [ ] Modern framework.
- [ ] TypeScript.
- [ ] Maintainable folder structure.
- [ ] Reusable components.
- [ ] Clean package configuration.
- [ ] Working production build.
- [ ] Environment configuration.
- [ ] Secure implementation.
- [ ] Optimized assets.
- [ ] Error handling.

## Local development

- [ ] `RUN-LOCAL.bat`.
- [ ] `RUN-LOCAL.ps1`.
- [ ] `run-local.sh`.
- [ ] Automatic dependency handling.
- [ ] Automatic localhost startup.
- [ ] Automatic browser opening.
- [ ] Useful error messages.

## Documentation

- [ ] Detailed root README.
- [ ] Complete docs folder.
- [ ] Architecture documentation.
- [ ] Content documentation.
- [ ] Design system documentation.
- [ ] Asset and license register.
- [ ] Animation and audio documentation.
- [ ] Environment documentation.
- [ ] Local execution guide.
- [ ] Production deployment guide.
- [ ] Security documentation.
- [ ] Performance documentation.
- [ ] QA report.
- [ ] Troubleshooting guide.
- [ ] Maintenance guide.
- [ ] Changelog.

## Quality assurance

- [ ] All major routes tested.
- [ ] Desktop layouts inspected.
- [ ] Mobile layouts inspected.
- [ ] Responsive viewport sweep completed.
- [ ] Navigation tested.
- [ ] Broken links addressed.
- [ ] No known blocking runtime errors.
- [ ] Production build verified.
- [ ] Accessibility reviewed.
- [ ] Performance reviewed.
- [ ] Security reviewed.

Do not report full completion while important acceptance criteria remain unresolved.

---

# FINAL DIRECTIVE

I want an outstanding personal portfolio, not merely a website that satisfies a checklist.

Treat this as a serious professional software project.

Study the person.

Understand the available materials.

Respect the supplied assets.

Study the supplied prompts and their chronology.

Make deliberate creative decisions.

Use whatever modern, compatible technologies are genuinely required.

Engineer the animations rather than simply adding effects.

Prioritize performance rather than sacrificing it for visual decoration.

Write clean, professional, maintainable code.

Organize every important file properly.

Document the entire project.

Make local development easy.

Test the real website.

Fix problems before delivery.

The finished project should be visually distinctive, technically sound, fast, responsive, accessible, secure within the documented audit scope, and straightforward for another developer to understand and maintain.

**Do not deliver a prototype. Deliver the complete KRAVE portfolio project.**

**UNDERSTAND → RESEARCH → DESIGN → ENGINEER → ANIMATE → OPTIMIZE → TEST → DOCUMENT → DELIVER.**