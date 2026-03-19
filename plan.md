# SchoolRun Marketing Website — Implementation Plan

## Overview
Build a two-tab marketing website for **SchoolRun**, an AI-powered app that reads parents' school emails and organizes everything into tasks and a weekly itinerary — so parents never forget a thing.

**Tech:** Next.js 14 (App Router) + Tailwind CSS + TypeScript
**Style:** Playful & colorful
**Pages:** Two tabs — **For Schools** and **For Parents** — that share a common layout but swap hero copy, features, and pricing.

---

## Color Palette (Fresh & Playful)

| Token | Hex | Usage |
|-------|-----|-------|
| `primary` | `#6C5CE7` | Purple — buttons, links, accents |
| `secondary` | `#00CECE` | Teal — highlights, badges |
| `accent` | `#FFC312` | Yellow — call-outs, decorative shapes |
| `success` | `#2ED573` | Green — checkmarks, positive states |
| `danger` | `#FF6B6B` | Coral — urgency, alerts |
| `bg` | `#FEFCF3` | Warm off-white background |
| `text` | `#2D3436` | Near-black body text |
| `muted` | `#636E72` | Secondary text |

## Typography
- **Headings:** Inter (bold/extrabold, large rounded feel)
- **Body:** Inter (regular/medium)

---

## Site Structure

```
/                → Landing page (defaults to "For Parents" tab)
/                → Tab switch toggles between Parents / Schools content
```

Both tabs live on a single page with a prominent toggle at the top. No separate routes needed — just client-side tab switching.

### Shared Layout
- **Navbar** — Logo, tab toggle (Parents | Schools), "Get Started" CTA button
- **Footer** — Links, copyright, socials placeholder

---

## Page Sections (per tab)

### For Parents Tab
1. **Hero**
   - Headline: *"Never miss a school thing again"*
   - Subline: Explains AI reads emails, organizes tasks & weekly itinerary
   - CTA: "Join the Waitlist" / "Get Early Access"
   - Hero image: App screenshot mockup (the provided screenshot)

2. **Problem Statement**
   - Emotional hook about mental load, guilt, forgetting things
   - Visual: scattered emails/calendars → neat organized view

3. **Features Grid** (3–4 cards)
   - 📬 AI Email Reader — Automatically reads & extracts what matters
   - 📋 Smart Task List — Deadlines, consent forms, payments, per child
   - 📅 Weekly Itinerary — One view of everything coming up
   - 👶 Multi-child support — Filter by child, even across multiple schools

4. **How It Works** (3 steps)
   - Connect your email → AI reads & organizes → You see only what matters

5. **Pricing (Parents)**
   - Free tier + Premium tier cards
   - Placeholder pricing

6. **CTA Section**
   - "Ready to drop the mental load?" + signup form/button

### For Schools Tab
1. **Hero**
   - Headline: *"Finally, a parent platform that parents actually use"*
   - Subline: Modern interface that brings all school data sources together
   - CTA: "Book a Demo"

2. **Problem Statement**
   - Schools send info everywhere (emails, websites, apps) — parents miss things
   - Visual: fragmented sources → unified platform

3. **Features Grid** (4–6 cards)
   - 📧 Email integration — Connect existing school email system
   - 🌐 Website & Calendar sync — Pull events and news automatically
   - 🍽️ Food menus — Daily menus at parents' fingertips
   - 🚌 Bus & transport — Live bus info and routes
   - 📝 Bookings — Parents evening, trips, events — one click
   - 🏅 Sports & activities — Fixtures, clubs, schedules

4. **Value Props**
   - "Everything one click away, not six"
   - Higher parent engagement
   - Reduced admin load for school office

5. **Pricing (Schools)**
   - Per-pupil or per-school tiers (placeholder)
   - "Book a Demo" CTA

6. **CTA Section**
   - "Give your parents the app they deserve" + demo booking form/button

---

## File Structure

```
SchoolRun/
├── package.json
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── postcss.config.js
├── public/
│   └── images/
│       └── app-screenshot.png      # The provided screenshot
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout (html, body, fonts)
│   │   ├── page.tsx                # Main landing page
│   │   └── globals.css             # Tailwind imports + custom styles
│   └── components/
│       ├── Navbar.tsx              # Logo + tab toggle + CTA
│       ├── Footer.tsx              # Footer links
│       ├── TabToggle.tsx           # Parents/Schools toggle switch
│       ├── Hero.tsx                # Hero section (content varies by tab)
│       ├── ProblemStatement.tsx    # Emotional hook section
│       ├── FeaturesGrid.tsx        # Feature cards grid
│       ├── HowItWorks.tsx          # 3-step explainer (Parents only)
│       ├── Pricing.tsx             # Pricing cards
│       └── CTASection.tsx          # Bottom call-to-action
```

---

## Implementation Steps

### Step 1: Project Scaffold
- Initialize Next.js 14 with TypeScript + Tailwind CSS
- Configure custom color palette and fonts in `tailwind.config.ts`
- Set up base layout and global styles

### Step 2: Shared Components
- Build `Navbar` with logo text, tab toggle, and CTA button
- Build `Footer` with placeholder links
- Build `TabToggle` component (pill-style toggle: Parents | Schools)

### Step 3: Parents Tab Content
- Build `Hero` section with headline, subline, CTA, and app screenshot
- Build `ProblemStatement` with emotional copy and visual metaphor
- Build `FeaturesGrid` with 4 parent-focused feature cards
- Build `HowItWorks` 3-step section
- Build `Pricing` with Free/Premium cards
- Build `CTASection` with signup prompt

### Step 4: Schools Tab Content
- Extend `Hero`, `ProblemStatement`, `FeaturesGrid`, `Pricing`, `CTASection` to accept school-specific content
- Add school-specific feature cards (6 data sources)
- Add school pricing tiers

### Step 5: Page Assembly & Tab Switching
- Wire up tab state in `page.tsx`
- Animate tab transitions (fade or slide)
- Ensure both tabs render the correct sections with correct content

### Step 6: Responsive Design & Polish
- Mobile-first responsive breakpoints
- Decorative shapes/blobs for playful feel
- Smooth scroll, hover states, micro-interactions
- Add playful background shapes (circles, waves) for color

### Step 7: Commit & Push
- Commit all files with descriptive message
- Push to `claude/plan-schoolrun-website-R6vQe`

---

## Key Design Decisions
- **Single page, two tabs** — keeps it simple, no routing complexity
- **Playful decorative shapes** — CSS blobs/circles in accent colors behind sections
- **App screenshot as social proof** — the real app UI in the hero builds trust
- **Emotional copy first** — lead with the parent pain point, then show the solution
- **Placeholder pricing** — real numbers TBD, but structure is there
