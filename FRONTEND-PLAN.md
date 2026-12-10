# ENTC Coding Club Frontend Specification & Status

This document details the completed frontend architecture, UI workflows, and component library for the ENTC Coding Club platform. It follows the specifications of **ENTC Coding Club Website – Blueprint v1.0** while preserving the approved club color palette (`#231934`, `#302442`, `#E53D83`).

---

## 1. Visual Direction & Theming

- **Dark Theme (Primary):**
  - Page Background: `#231934`
  - Panels & Cards: `#302442`, `#38294b`
  - Primary Action / Accent: `#E53D83` (Pink)
  - Supporting Accents: `#3b5bff` (Blue), `#7c4dff` (Violet), `#22d3ee` (Cyan)
  - Status Indicators: `#16a34a` (Success), `#d97706` (Warning), `#dc2626` (Danger)
- **Light Theme:**
  - Page Background: `#F5F1FA`
  - Surface: `#ffffff`, `#f7f5fa`
  - Accent / Highlights: `#7c4dff`, `#5934c2`
  - Paired sun/moon theme switch with persistent `localStorage` synchronization.
- **Typography:**
  - Headlines & UI: `Manrope`, sans-serif
  - Code, Badges, Metrics: `DM Mono`, monospace

---

## 2. Implemented Pages & Layouts (Blueprint Section 4.3)

1. **Home Page (`#home`):**
   - Brand masthead, responsive navigation pill, and interactive theme switcher.
   - Hero section with live decorative code editor mockup and quick CTAs.
   - Club highlights and metrics stat strip.
   - Live announcement highlight banner (`announcements-strip`).
   - About Section, "Curiosity is our common language" feature cards, student leadership team roster, and "How to Join" guidelines.
   - Previews with direct links to Events, Leaderboard, and Member Directory.
   - Join club CTA card with instant account registration modal trigger.

2. **Dedicated Events & Contests Page (`#events`):**
   - Status tabs: `Upcoming Events`, `Ongoing & Live`, and `Completed & Results`.
   - Category filter dropdown & real-time search box.
   - Event cards with category tags, live seat capacity bars, dates, and venues.
   - Interactive Registration / Cancellation: 1-click registration with real-time seat increment and ticket generation.
   - Event Details Modal with agenda, prerequisite rules, and registration state.

3. **Member Directory Page (`#members`):**
   - Real-time search by name, skill, or HackerRank handle.
   - Multi-filtering by Academic Year (`FE`, `SE`, `TE`, `BE`), Department (`ENTC`, `Computer`, `IT`), Role (`Lead`, `Coordinator`, `Member`).
   - Sorting by Club Points (XP), Alphabetical (A-Z), and Batch Year.
   - Member cards displaying skills tags, linked HackerRank handle, points, and "View Profile" action.
   - Designed empty-result feedback with 1-click filter reset.

4. **Leaderboard Page (`#leaderboard`):**
   - Selector between Cumulative Club Board and specific contests.
   - Timeframe filter chips (`All-Time`, `Academic Year`, `Semester`, `Monthly`).
   - Department filter and participant search.
   - Top 3 Podium layout (1st Place elevated Gold, 2nd Silver, 3rd Bronze).
   - Responsive data table showing official ranks, trend indicators (▲/▼), solves, contest scores, and verified club points.
   - Scoring Rules & Tie-breakers explainer modal (Section 5.3).

5. **Admin Dashboard (`#admin`):**
   - Available to Club Administrators (`Riya Kulkarni`).
   - KPI metrics cards: Total Members, Active Contests, Registrations, Pending Submissions.
   - 5 Administrative Panels:
     - **Contest Result Verification (Flow 3.4 & TRD 2.4):** Review pending submissions; 1-click "Approve & Sync" adds points to the leaderboard and records in audit logs.
     - **Event & Contest Management:** Status changer (`Upcoming`, `Ongoing`, `Completed`, `Cancelled`) and "+ New Event" modal.
     - **Member Roles & Permissions:** Role updater (`Member`, `Coordinator`, `Lead`) and account status controls.
     - **Announcements Manager:** Publish new announcements to the homepage and manage active announcements.
     - **Live Audit Logs (Flow 3.5):** Real-time chronological audit trail of all administrative actions.

---

## 3. Interactive Modals & Application Flows (Blueprint Section 3)

- **Interactive Role Switcher (`.demo-bar`):**
  - Allows instant toggling between **Visitor (Logged Out)**, **Student Member (Aarav)**, and **Club Admin (Riya)** to evaluate all user journeys.
- **Authentication Modal (`#modal-auth`):**
  - Sign In and Sign Up tabs with quick demo sign-in shortcuts.
- **Member Profile Viewer (`#modal-profile`):**
  - Displays user avatar, department, verified HackerRank handle, skills, and achievements.
- **Edit Profile Modal (`#modal-edit-profile`):**
  - Form allowing users to update their bio, skills, HackerRank handle, and toggle public email privacy.
- **Account Settings & Destructive Deletion (`#modal-account-settings`):**
  - Privacy controls and confirmed account deletion prompt with explicit confirmation keyword (`DELETE`) per retention policy (FR-12).
- **Toast Notifications:**
  - Floating toast alerts providing feedback on registrations, profile updates, approvals, and deletions.
