# Feature Specification: Freelance Marketplace Mobile App

**Version:** 1.0  
**Date:** 2026-06-03  
**Status:** Draft — Pending Engineering Review  
**Prepared by:** Product Team  

---

## 1. Overview

A mobile-first freelance marketplace that connects **Clients** who need work done with **Freelancers** who offer services. The app supports the full engagement lifecycle: job posting, proposal submission, hiring, real-time messaging, work delivery, payment release, and ratings.

---

## 2. Goals

- Enable clients to post jobs and hire vetted freelancers quickly.
- Enable freelancers to discover relevant jobs, submit proposals, and get paid.
- Provide in-app messaging so both parties can communicate without leaving the platform.
- Build trust through ratings, reviews, and portfolio visibility.
- Facilitate secure payment via an escrow-style release mechanism.

---

## 3. User Roles

| Role       | Description |
|------------|-------------|
| **Guest**  | Unauthenticated user who can view the splash screen and initiate sign-up or login. |
| **Freelancer** | Authenticated user who browses jobs, submits proposals, chats, delivers work, and receives payment. |
| **Client** | Authenticated user who posts jobs, reviews proposals, hires freelancers, tracks progress, and releases payment. |

> A user selects their role during onboarding. It is **not defined** in the sketches whether a user can hold both roles simultaneously — see [Section 10: Gaps & Ambiguities](#10-llm-review-gaps--ambiguities).

---

## 4. Core Features

### 4.1 Splash Screen

**Purpose:** Brand entry point; route users to authentication.

**Elements:**
- App logo (centered)
- Tagline: *"Hire Freelancers or Find Freelance Work"*
- **Sign Up** button → navigates to Role Selection screen
- **Login** button → navigates to Login screen

**Behavior:**
- If a valid session/token exists, skip splash and navigate directly to Home Screen.
- If no session, always show splash.

---

### 4.2 Authentication

#### 4.2.1 Sign Up
- User enters: full name, email, password, (optionally) phone number.
- After submitting, user is taken to **Role Selection**.
- Email verification flow (OTP or magic link) — _mechanism TBD_.
- Passwords must meet minimum security requirements (≥8 chars, 1 uppercase, 1 number).

#### 4.2.2 Login
- Email + password fields.
- "Forgot Password" link → password reset via email.
- On success → Home Screen.
- On failure → inline error message (do not reveal whether email exists).

#### 4.2.3 Role Selection
- Presented immediately after successful sign-up.
- User selects: **Freelancer** or **Client**.
- Selection is stored on the user profile.
- **Continue** button submits the choice.
- Role can be changed later from Profile Settings (_TBD — see Gaps_).

---

### 4.3 Home Screen

**Visible to:** All authenticated users (content may differ by role).

**Elements:**
- Top bar: Search bar (full-width), hamburger/filter icon.
- **Categories row** (horizontal scroll): e.g., "Design", "Writing", "Dev", etc.
- **Job Cards grid/list:** Each card shows job thumbnail/icon, title, budget snippet.
- **Top Freelancers section:** Horizontal scroll of freelancer avatar cards (name, rating).
- **Bottom Navigation Bar:** Home | Jobs | Chat | Profile.

**Behavior:**
- Search triggers a results screen filtered by keyword.
- Tapping a category filters jobs by that category.
- Tapping a job card navigates to **Job Details**.
- Tapping a freelancer card navigates to **Profile Screen**.
- Bottom nav is persistent across all main screens.

---

### 4.4 Job Details Screen

**Visible to:** Freelancers (primary), Clients can view their own posted jobs.

**Elements:**
- Back arrow (top-left)
- Hamburger/options menu (top-right)
- Job title (e.g., *Logo Design Needed*)
- Budget label: `Budget: $20`
- Deadline label: `Deadline: 3 Days`
- Full job description (scrollable text area)
- **Apply Now** button (sticky at bottom) → navigates to Submit Proposal

**Behavior:**
- If the current user is the job poster (Client), the "Apply Now" button should be hidden or replaced with "Edit Job" / "View Proposals".
- If the freelancer has already applied, the button should read "Proposal Submitted" and be disabled.

---

### 4.5 Submit Proposal

**Two-step form presented across two screens (as shown in sketches).**

#### Step 1 (Entry)
- Accessed from Job Details via **Apply Now**.
- May display job summary for context.
- CTA button: **Apply Now** → advances to Step 2.

#### Step 2 (Proposal Form)
- **Your Bid ($):** numeric input, required.
- **Delivery Time:** duration picker or text input (e.g., "3 days"), required.
- **Cover Letter / Description:** multiline text area, required.
- **Apply Now** button → submits the proposal.

**Behavior:**
- On successful submission: show confirmation toast/modal, navigate back to Job Details.
- Validate all fields before submission.
- A freelancer may only submit **one proposal per job** (re-submit = edit existing proposal).
- Client is notified (push notification) when a new proposal arrives.

---

### 4.6 Post a Job (Client)

**Accessible from:** Jobs tab bottom nav, Profile screen "Post Job" button, or a FAB on Home.

**Form Fields:**
- **Job Title:** text input, required, max ~100 chars.
- **Budget ($):** numeric input, required.
- **Deadline:** date picker or duration input, required.
- **Description:** multiline text area, required, min ~50 chars.
- **Category:** dropdown or tag selector, required.
- Submit button (label TBD — possibly **Post Job**).

**Behavior:**
- On success: job is published and searchable; client navigates to job detail or "My Jobs" list.
- Clients receive notifications when proposals arrive.
- Jobs remain active until closed by the client or deadline passes.

---

### 4.7 Chat Screen

**Purpose:** Real-time 1:1 messaging between a Client and a Freelancer regarding a specific job or general inquiry.

**Elements:**
- Back arrow + **"Chat with [Name]"** header.
- Message bubbles: sent messages (right-aligned), received messages (left-aligned).
- Timestamp per message or per conversation group.
- **Message input field** (bottom) with send icon (arrow/paper-plane).
- Bottom navigation bar.

**Behavior:**
- Messages are real-time (WebSocket / Firebase / polling — _TBD_).
- Support text messages at minimum; file/image sharing is **out of scope v1** (_see Section 9_).
- Conversation is scoped per job engagement or per user pair — _TBD (see Gaps)_.
- Unread message badge on Chat nav tab.

---

### 4.8 Profile Screen

**Purpose:** Public profile view for Freelancers; also serves as the authenticated user's own profile.

**Elements:**
- Back arrow + options menu.
- **Avatar:** circular profile photo.
- **Name + Role:** e.g., *Ali – UI Designer*
- **Star rating:** e.g., ★★★★☆ 4.9
- **Portfolio section:** scrollable gallery or list of work samples.
- **Reviews section:** list of client reviews with rating and text.
- **Post Job button** (appears for Clients viewing this profile, or may be a general CTA).

**Behavior:**
- If viewing own profile: show edit controls (edit photo, bio, portfolio).
- If viewing another user's profile: show contact/hire options.
- Freelancers can add portfolio items (image + title + description).
- Reviews are created automatically after job completion and rating submission.

---

### 4.9 Review Proposals (Client)

_Not shown as a distinct screen in sketches but implied by the Client Journey._

**Elements:**
- List of proposals for a specific job.
- Each proposal card shows: freelancer avatar, name, rating, bid amount, delivery time, cover letter preview.
- **Accept** and **Decline** actions per proposal.

**Behavior:**
- Accepting a proposal: notifies the freelancer, creates an active engagement, and closes the job to further proposals (or marks it as "In Progress" — _TBD_).
- Declining: notifies the freelancer with a polite rejection (optional message).

---

### 4.10 Work Submission & Delivery (Freelancer)

_Not shown as a distinct screen in sketches but implied by "Submit Work" in Freelancer Journey._

**Elements:**
- Freelancer can mark work as complete and optionally upload deliverables (file upload — _scope TBD_).
- Client is notified of delivery.

---

### 4.11 Payment Release (Client)

_Implied by "Release Payment" in Client Journey._

**Behavior:**
- Client reviews delivered work.
- Client approves delivery → payment is released from escrow to freelancer.
- Client is prompted to leave a rating and review after payment release.
- If client disputes delivery, a dispute resolution flow is triggered (_out of scope v1 — see Section 9_).

---

### 4.12 Ratings & Reviews

**Post-job completion:**
- Both parties rate each other (1–5 stars).
- Optional written review.
- Ratings are averaged and displayed on profile.
- Reviews are public and visible on the freelancer's profile.

---

## 5. Navigation

### Bottom Navigation Bar
| Tab   | Icon     | Destination            |
|-------|----------|------------------------|
| Home  | House    | Home Screen            |
| Jobs  | Clipboard| Job Listings / My Jobs |
| Chat  | Bubble   | Conversation List      |
| Profile | Person | Own Profile            |

- Active tab is visually highlighted.
- Badge on Chat tab for unread messages.
- Badge on Jobs tab for new proposals (Client) or new job matches (Freelancer).

---

## 6. User Flows

### 6.1 Freelancer Flow
```
Open App
  └─► Splash Screen
        ├─► [New User] Sign Up → Role Selection (Freelancer) → Create Profile → Home
        └─► [Returning] Login → Home
              └─► Browse Jobs (search / category filter)
                    └─► Job Details → Apply Now
                          └─► Submit Proposal (Bid + Time + Cover Letter)
                                └─► [Client Accepts] → Notification → Chat with Client
                                      └─► Submit Work
                                            └─► [Client Approves] → Get Paid → Rate Client
```

### 6.2 Client Flow
```
Open App
  └─► Splash Screen
        ├─► [New User] Sign Up → Role Selection (Client) → Home
        └─► [Returning] Login → Home
              └─► Post a Job (Title + Budget + Deadline + Description)
                    └─► Review Proposals → Accept Proposal
                          └─► Track Progress → Chat with Freelancer
                                └─► Receive Delivery → Release Payment → Rate Freelancer
```

---

## 7. Data Models (Summary)

### User
| Field          | Type    | Notes                        |
|----------------|---------|------------------------------|
| id             | UUID    | Primary key                  |
| name           | String  |                              |
| email          | String  | Unique                       |
| password_hash  | String  |                              |
| role           | Enum    | `freelancer` / `client`      |
| avatar_url     | String  | Optional                     |
| bio            | String  | Optional                     |
| avg_rating     | Float   | Computed from reviews        |
| created_at     | DateTime|                              |

### Job
| Field       | Type     | Notes                            |
|-------------|----------|----------------------------------|
| id          | UUID     |                                  |
| client_id   | UUID     | FK → User                        |
| title       | String   |                                  |
| description | Text     |                                  |
| budget      | Decimal  | In USD                           |
| deadline    | Int/Date | Days or specific date            |
| category    | String   |                                  |
| status      | Enum     | `open`, `in_progress`, `closed`  |
| created_at  | DateTime |                                  |

### Proposal
| Field          | Type    | Notes                              |
|----------------|---------|------------------------------------|
| id             | UUID    |                                    |
| job_id         | UUID    | FK → Job                           |
| freelancer_id  | UUID    | FK → User                          |
| bid_amount     | Decimal |                                    |
| delivery_time  | String  |                                    |
| cover_letter   | Text    |                                    |
| status         | Enum    | `pending`, `accepted`, `declined`  |
| created_at     | DateTime|                                   |

### Message
| Field       | Type     | Notes             |
|-------------|----------|-------------------|
| id          | UUID     |                   |
| sender_id   | UUID     | FK → User         |
| receiver_id | UUID     | FK → User         |
| job_id      | UUID     | FK → Job (opt.)   |
| content     | Text     |                   |
| read        | Boolean  |                   |
| created_at  | DateTime |                   |

### Review
| Field        | Type     | Notes           |
|--------------|----------|-----------------|
| id           | UUID     |                 |
| reviewer_id  | UUID     | FK → User       |
| reviewee_id  | UUID     | FK → User       |
| job_id       | UUID     | FK → Job        |
| rating       | Int      | 1–5             |
| comment      | Text     | Optional        |
| created_at   | DateTime |                 |

---

## 8. Edge Cases & Error Handling

| Scenario | Handling |
|---|---|
| User submits proposal with zero or negative bid | Validate: bid must be > $0; show inline error |
| Deadline field left blank on job post | Required field validation; block submission |
| Freelancer tries to apply to own job (if dual-role) | Hide Apply button; show "This is your job" |
| Client tries to post a job without filling all fields | Per-field inline validation before submit |
| Network error during proposal submission | Show retry prompt; do not submit duplicate |
| Session token expired mid-session | Redirect to Login with "Session expired" message |
| Freelancer applies to a closed/filled job | Show "This job is no longer accepting proposals" |
| Chat messages fail to send | Show failed state with retry icon on message bubble |
| Client releases payment without reviewing work | Warn with confirmation dialog before release |
| User uploads avatar that exceeds size limit | Validate client-side; show file size error |
| Multiple rapid taps on "Apply Now" | Debounce / disable button after first tap |
| Push notification tapped while app is backgrounded | Deep-link to the relevant job, chat, or proposal screen |
| Freelancer has no portfolio items | Show empty state with "Add your first portfolio item" CTA |
| No jobs found for a search/category | Show empty state illustration with "No jobs found. Try a different search." |
| Payment release fails (gateway error) | Show error; retain funds in escrow; prompt retry |

---

## 9. Out of Scope (Version 1)

- File / image attachments in chat
- Video calls or audio messages
- Dispute resolution / arbitration system
- Subscription or premium tiers for freelancers
- Admin dashboard / moderation tools
- Multi-currency support (USD only for v1)
- Social login (Google, Apple, Facebook)
- Team accounts or agency profiles
- In-app push notification preferences / granular controls
- Recurring jobs or retainer contracts
- Analytics dashboards for clients or freelancers
- Referral or affiliate programs

---

## 10. LLM Review: Gaps & Ambiguities

> The following issues were identified by reviewing the spec against the UI sketches and user journeys. Each must be resolved **before** handing this to a coding agent.

---

**GAP 1 — Dual-Role Accounts**  
Can one account be both a Freelancer and a Client? The sketches show a single role selection screen with no mention of switching. The spec needs to explicitly state: (a) roles are mutually exclusive, OR (b) users can switch roles, and if so, how (e.g., toggle in settings, or separate accounts required). This affects auth, navigation, job visibility, and proposal logic throughout.

---

**GAP 2 — Chat Scope: Job-Specific vs. User-to-User**  
The Chat screen is labeled "Chat with Ali" but it is unclear whether conversations are scoped to a specific job or exist as a general user-to-user inbox. If job-scoped: what happens when a client hires the same freelancer for multiple jobs? If user-scoped: how does the freelancer know which job is being discussed? The data model and UI must reflect this decision.

---

**GAP 3 — Payment & Escrow Mechanism**  
"Release Payment" is shown in the Client Journey but no payment integration is specified. Key questions: Which payment gateway? When does the client deposit funds — at job posting, proposal acceptance, or another point? What currency? What happens if the client never releases payment (timeout / auto-release)? This entire subsystem is undefined.

---

**GAP 4 — Proposal Editing & Withdrawal**  
The spec allows a freelancer to submit one proposal per job, but does not address: Can a freelancer edit their proposal after submission (before acceptance)? Can they withdraw it? If so, does the client see the withdrawn proposal?

---

**GAP 5 — Job Closing / Lifecycle After Hiring**  
When a client accepts a proposal, does the job close immediately to all other applicants? Or does it stay open? Are other pending proposals auto-declined? Freelancers who submitted proposals need to be notified of the outcome — the notification content and trigger are not defined.

---

**GAP 6 — "Top Freelancers" Algorithm**  
The Home Screen shows a "Top Freelancers" section. The ranking algorithm is completely undefined. Is it based on average rating, number of completed jobs, recency of activity, paid promotion, or a combination? This must be specified to avoid arbitrary implementation.

---

**GAP 7 — Categories: Static vs. Dynamic**  
The Home Screen shows categories (e.g., "Dew Writing" appears to be "Dev" + "Writing" or a specific tag). Are categories a fixed/hardcoded list, or are they admin-managed? Can freelancers tag themselves with categories? Can clients browse freelancers by category, or only jobs? The category model needs full definition.

---

**GAP 8 — Deadline Field Format**  
The Job Details screen shows `Deadline: 3 Days` suggesting a duration (relative), but job posting forms typically use an absolute date. Which is it? If duration — duration from when (job post date, acceptance date)? If absolute date — how is it displayed to freelancers in a relative format? Both the input and display formats must be specified.

---

**GAP 9 — Work Submission & Deliverables**  
The Freelancer Journey includes "Submit Work" but no screen for this exists in the sketches. How does a freelancer submit deliverables — through chat only, a file upload form, or marking a job as "complete" with no file? If files are out of scope v1, what constitutes "work submission"? The client journey shows "Track Progress" — what does this mean concretely if there is no progress tracking UI?

---

**GAP 10 — "Post Job" Button on Profile Screen**  
The Profile Screen shows a "Post Job" button. When viewing Ali's (a freelancer's) profile, who is expected to use this button? If it's for clients to post a job specifically for that freelancer, this implies a direct-hire flow not depicted anywhere else. If it's a generic CTA, it should appear only when the viewer is a Client. This needs role-conditional rendering logic defined.

---

**GAP 11 — Notification System**  
Notifications are mentioned throughout (new proposal, acceptance, new message, work delivered, payment released) but no notification specification exists. Missing: push notification service (FCM/APNs), notification types, payloads, deep-link targets, opt-in/opt-out handling, and in-app notification center.

---

**GAP 12 — Onboarding Profile Completion**  
The Freelancer Journey says "Create Profile" between Role Selection and Browse Jobs. No screen for profile creation (bio, skills, hourly rate, portfolio) is shown in the sketches. What fields are required vs. optional? Can a freelancer skip profile creation and browse immediately? Incomplete profiles affect searchability and trust.

---

**GAP 13 — Search Functionality Depth**  
The Home Screen has a search bar, but the search behavior is undefined: Does it search job titles only, or also descriptions? Does it search freelancer names/skills? Are results ranked? Is there filtering (by budget range, deadline, category)? Is search debounced or triggered on submit? All of this must be specified for the backend and UI.

---

**GAP 14 — Rating Timing & Enforcement**  
The spec says both parties rate each other after job completion. But: Is rating mandatory before the job is fully closed? Can payment be released without rating? Can a freelancer rate the client before the client rates the freelancer (and vice versa)? Are ratings anonymous or attributed? Can reviews be edited or disputed after submission?

---

**GAP 15 — Account Deletion & Data Retention**  
No mention of account deletion, data export, or GDPR/privacy compliance. If a user deletes their account: What happens to active engagements, open jobs, unread messages, and completed reviews? This is a legal and product requirement that must be addressed before launch.

---

## 11. Assumptions

1. The app is mobile-only (iOS and Android) for v1; no web version.
2. The primary language is English; localization is out of scope for v1.
3. Authentication uses JWT tokens with refresh token rotation.
4. All monetary values are in USD for v1.
5. The backend provides a RESTful API consumed by the mobile clients.
6. Real-time chat is implemented via WebSockets or a Firebase Realtime Database.

---

## 12. Acceptance Criteria Summary

| Feature | Acceptance Criteria |
|---|---|
| Sign Up | User can register, verify email, and select a role within 3 minutes |
| Login | User can log in with valid credentials; invalid credentials show error |
| Post Job | Client can create a job with all fields and it appears in search results |
| Browse Jobs | Freelancer can search, filter by category, and view job details |
| Submit Proposal | Freelancer can submit one proposal per job with bid, time, and letter |
| Chat | Two users can exchange messages in real-time with < 2s latency |
| Hire | Client can accept a proposal and the freelancer is notified |
| Payment Release | Client can release payment after approving delivered work |
| Ratings | Both parties can rate each other post-completion; profile average updates |
| Profile | Freelancer profile shows bio, portfolio, reviews, and star rating |
