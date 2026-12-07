# REBEL Spoken English Website

A responsive, multipage educational website for **REBEL Spoken English**. The website introduces the institute, presents its courses and learning resources, showcases educational books, and helps prospective students contact the institute through WhatsApp.

> **Project status:** Frontend-only development (Version 1.0)  
> **Future direction:** Backend, database, authentication, enrollment management, payments, and an online learning management system (LMS).

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Objectives](#objectives)
3. [Target Audience](#target-audience)
4. [Current Scope](#current-scope-version-10)
5. [Features and Pages](#features-and-pages)
6. [Technology Stack](#technology-stack)
7. [Brand Identity and Design System](#brand-identity-and-design-system)
8. [Website Sitemap](#website-sitemap)
9. [Project Structure](#project-structure)
10. [Getting Started](#getting-started)
11. [Available Scripts](#available-scripts)
12. [Content and Data Management](#content-and-data-management)
13. [WhatsApp Enquiry Integration](#whatsapp-enquiry-integration)
14. [External Links and Media](#external-links-and-media)
15. [Responsive Design](#responsive-design)
16. [Accessibility, SEO, and Performance](#accessibility-seo-and-performance)
17. [Future Backend Architecture](#future-backend-architecture)
18. [Assets Required from the Client](#assets-required-from-the-client)
19. [Pending Client Confirmations](#pending-client-confirmations)
20. [Testing Checklist](#testing-checklist)
21. [Development Milestones](#development-milestones)
22. [Security Guidelines](#security-guidelines)
23. [Deliverables](#deliverables)
24. [Contributing](#contributing)
25. [License](#license)

---

## Project Overview

**REBEL Spoken English** is an educational institute focused on English language learning, spoken English, communication skills, grammar, vocabulary, and personality development.

This website is intended to provide a modern, professional, responsive, and user-friendly online presence for the institute. Visitors should be able to learn about the institute and its teaching approach, explore courses, view live-class and demo-lecture information, access learning materials, discover educational books, and contact the institute.

The initial release will use React.js and CSS. It will not require a backend or database, but its frontend architecture should allow those capabilities to be integrated later without major restructuring.

**Project information**

| Item | Details |
|---|---|
| Project | REBEL Spoken English Website |
| Project type | Educational website |
| Director | Kanhaiya Sir |
| Current version | 1.0 |
| Current phase | Frontend only |
| Website structure | Multipage |
| Primary enquiry method | WhatsApp |
| Future scope | Backend, database, authentication, LMS |

## Objectives

- Establish a professional digital presence for REBEL Spoken English.
- Present the institute's identity, mission, vision, and educational activities.
- Provide clear information about available courses.
- Introduce Kanhaiya Sir, subject to client-approved profile information.
- Showcase educational books and their purchase links.
- Share information about live classes, demo lectures, and learning materials.
- Enable prospective students to contact the institute through WhatsApp.
- Support desktop, laptop, tablet, and mobile devices.
- Use reusable, maintainable React components.
- Prepare the frontend for future backend and database integration.

## Target Audience

- Students interested in learning spoken English.
- Beginners who want to improve their English communication.
- Students preparing for interviews.
- Individuals interested in personality development.
- Learners interested in grammar and vocabulary.
- Existing REBEL Spoken English students.
- Visitors interested in the institute's educational books.

## Current Scope (Version 1.0)

### Included

- Responsive multipage website.
- Home page.
- About Us page.
- Courses listing page.
- Course details page.
- Live Classes page.
- Study Materials page.
- Books page.
- Contact page.
- Help and FAQ page.
- Responsive navigation menu.
- Reusable components and shared layout.
- Basic frontend form validation.
- WhatsApp enquiry links and floating WhatsApp button.
- External YouTube demo-lecture links or embeds.
- Amazon book product links.
- SEO-friendly page structure.

### Not included in Version 1.0

The following capabilities are future work and must not be represented as working features in the frontend-only release:

- Backend development and database integration.
- Student registration, login, and authentication.
- Admin authentication and dashboard.
- Online enrollment management.
- Online payment gateway.
- Student progress tracking.
- Video-streaming infrastructure.
- Full course management system.
- Automated email notifications.
- Student attendance management.
- Dynamic content management.

## Features and Pages

### 1. Home — `/`

The homepage is the main entry point and should include:

- **Navigation bar:** institute logo, main navigation, active-link indication, mobile menu, and an optional Login / Sign Up placeholder only if approved.
- **Hero section:** REBEL Spoken English branding, tagline **“Love Hindi, Speak English!”**, heading **“Speak English With Confidence.”**, teacher photograph, official gradient, and calls to action such as Start Learning Now and Explore Courses.
- **Learning features:** Spoken English, Grammar, Vocabulary, Conversation, Pronunciation, and Confidence Development.
- **Popular courses:** course cards with titles, short descriptions, confirmed duration where available, details links, and enquiry actions.
- **Teacher introduction:** Kanhaiya Sir's approved photograph, introduction, experience, achievements, and a link to About Us.
- **Why Choose REBEL:** approved information about faculty, interactive classes, practical conversation, personality development, grammar learning, and regular practice.
- **Learning activities:** classroom activities, personality development, parliamentary debate, group discussion, outdoor classes, tours and trips, hesitation-removal programs, awards, and certificates, where supported by supplied assets and confirmed information.
- **Statistics:** show only verified figures. Never invent learner counts, lesson counts, practice-set counts, or satisfaction percentages.
- **Footer:** logo, quick links, contact details, social links, and copyright information.

### 2. About Us — `/about`

Explain the institute's background and educational philosophy. Planned sections:

1. About REBEL Spoken English.
2. Institute history.
3. Mission and vision.
4. Director introduction.
5. Teaching methodology.
6. Educational activities.
7. Achievements.
8. Contact call to action.

The brochure refers to the institute's establishment in 1992 and Kanhaiya Sir's teaching journey beginning in 2009. Verify these historical details with the client before publishing them.

### 3. Courses — `/courses`

Initial course categories:

- REBEL Spoken English.
- REBEL Fly.

The detailed syllabus and the exact meaning or positioning of REBEL Fly must be confirmed by the client.

Course cards may include:

- Course title and image/icon.
- Short description.
- Course level.
- Course duration.
- Learning outcomes.
- Fee, only when confirmed.
- View Details action.
- Enroll Now action.

### 4. Course Details — `/courses/:slug`

Each course details page should present:

- Course overview and objectives.
- Target audience.
- Course duration and structure.
- Topics covered and learning methodology.
- Available demo lectures.
- Confirmed fee structure.
- WhatsApp enquiry/enrollment call to action.

### 5. Live Classes — `/live-classes`

Include information about online and offline learning opportunities, demo lectures, YouTube videos, available class information, and a contact/enrollment call to action.

For Version 1.0, videos can be linked externally or embedded from YouTube. Live scheduling and actual streaming infrastructure are outside the current scope.

### 6. Study Materials — `/materials`

Provide learning-material categories, titles, descriptions, external resource links, and downloadable resources when client-supplied files are available. Student-specific access and protected downloads are future backend features.

### 7. Books — `/books`

The client has provided these book references:

1. REBEL Communication Guide.
2. Mastering Personality and Soft Skills.
3. From Blank Mind to Brilliant Sentences.

Each book card should show its cover, title, author, short description, and a Buy Now action. The Buy Now action should open the matching Amazon product page. Product URLs must be provided or confirmed by the client.

### 8. Contact — `/contact`

Display confirmed institute phone number(s), email, physical address, WhatsApp number, social media links, and a verified map or Google Maps link.

Suggested contact form fields:

- Full Name.
- Email Address.
- Phone Number.
- Subject.
- Message.

Provide required-field, email-format, and phone-number validation with clear feedback.

**Important frontend-only limitation:** the form must not claim that it stores or sends a message to the institute. In Version 1.0 it may prepare a WhatsApp enquiry message containing the visitor's details, after the visitor chooses to open WhatsApp.

### 9. Help and FAQ — `/help`

Use expandable accordion components for common questions about course information, duration, fees, online/offline classes, demo lectures, books, contact, and enrollment.

### Navigation and button behaviour

Every visible button must perform a meaningful action. Examples:

| Button | Expected action |
|---|---|
| Start Learning | Navigate to Courses |
| Explore Courses | Open Courses page |
| View Details | Open the relevant course |
| Enroll Now | Open a course-specific WhatsApp enquiry |
| Buy Now | Open the relevant Amazon product page |
| Watch Demo | Open or play the linked YouTube lecture |
| Contact Us | Open Contact page |
| WhatsApp | Open the institute's WhatsApp chat |

Avoid decorative buttons that do nothing. Opening WhatsApp does not mean an enrollment has been completed.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Interactive functionality |
| React.js | Component-based frontend |
| Vite | Development server and production build |
| React Router DOM | Multipage navigation |
| Lucide React | Icons |
| Git | Version control |
| GitHub | Source-code hosting and collaboration |

The application should separate UI components, pages, styling, static content/data, utility functions, and external integrations. The frontend should not be tightly coupled to a particular future backend technology. Introduce and use a service layer when backend-driven functionality is added.

## Brand Identity and Design System

Use the client-provided brand palette consistently.

| Token | Colour | Hex |
|---|---|---|
| `--primary` | Blue | `#102D91` |
| `--red` | Red | `#F00016` |
| `--pink` | Pink | `#C00072` |
| `--purple` | Purple | `#650080` |
| `--yellow` | Yellow | `#FFD900` |
| `--white` | White | `#FFFFFF` |
| `--dark` | Near black | `#101014` |

Official hero gradient:

```css
:root {
  --primary: #102D91;
  --red: #F00016;
  --pink: #C00072;
  --purple: #650080;
  --yellow: #FFD900;
  --white: #FFFFFF;
  --dark: #101014;

  --hero-gradient: linear-gradient(
    115deg,
    #F00016,
    #C00072,
    #650080,
    #102D91
  );
}
```

Suggested usage:

- Primary blue: navbar, footer, and important headings.
- Red, pink, and purple: hero gradient and selected highlights.
- Yellow: primary CTA buttons and important actions.
- White: cards and content backgrounds.
- Dark: main text and typography.

Design principles:

- Modern educational website design.
- Clean, minimal interface and clear visual hierarchy.
- Consistent typography and button styles.
- Adequate spacing between sections.
- Professional course cards and high-quality original photographs.
- Smooth, subtle animations.
- Mobile-first responsive design.
- Avoid excessive gradients and visual clutter.

The client's PDF reference homepage and its additional design instructions should be used as the visual direction. In particular, preserve improved hero spacing, prominent headings, highlighted teacher photography, compact feature sections, and cleaner course cards.

## Website Sitemap

```text
REBEL SPOKEN ENGLISH
│
├── Home (/)
├── About Us (/about)
│   ├── Institute Introduction
│   ├── Mission and Vision
│   ├── Director Profile
│   ├── Teaching Methodology
│   └── Achievements
├── Courses (/courses)
│   ├── REBEL Spoken English
│   ├── REBEL Fly
│   └── Course Details (/courses/:slug)
├── Live Classes (/live-classes)
│   ├── Online Classes
│   └── Demo Lectures
├── Materials (/materials)
│   ├── Learning Resources
│   └── Practice Materials
├── Books (/books)
│   ├── Book Listings
│   └── Book Details
├── Contact (/contact)
│   ├── Contact Information
│   ├── Contact Form
│   ├── WhatsApp
│   └── Location / Map
└── Help (/help)
    ├── Frequently Asked Questions
    └── Support Information
```

The Login / Sign Up option is a future feature. It may be omitted or shown as a clearly labelled coming-soon item only if the client approves.

## Project Structure

Recommended structure:

```text
rebel-spoken-english/
│
├── public/
│   ├── favicon.ico
│   └── images/
│
├── src/
│   ├── assets/
│   │   ├── logo/
│   │   ├── teachers/
│   │   ├── courses/
│   │   ├── books/
│   │   ├── activities/
│   │   └── banners/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Button.jsx
│   │   ├── CourseCard.jsx
│   │   ├── BookCard.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── WhatsAppButton.jsx
│   │   ├── ContactForm.jsx
│   │   └── FAQAccordion.jsx
│   │
│   ├── layouts/
│   │   └── MainLayout.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Courses.jsx
│   │   ├── CourseDetails.jsx
│   │   ├── LiveClasses.jsx
│   │   ├── Materials.jsx
│   │   ├── Books.jsx
│   │   ├── Contact.jsx
│   │   └── Help.jsx
│   │
│   ├── data/
│   │   ├── courses.js
│   │   ├── books.js
│   │   ├── activities.js
│   │   └── faqs.js
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── hooks/
│   │
│   ├── styles/
│   │   ├── global.css
│   │   ├── variables.css
│   │   ├── navbar.css
│   │   ├── components.css
│   │   └── responsive.css
│   │
│   ├── utils/
│   │   └── whatsapp.js
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── .env.example
├── .gitignore
├── index.html
├── package.json
└── README.md
```

### Component design principles

- Keep each reusable UI element in its own component.
- Pass dynamic content through props.
- Keep page-specific content in page components or data files.
- Maintain global design tokens centrally.
- Avoid duplicating navbar and footer code.
- Keep business data separate from presentation logic.

### Example local course data

```js
export const courses = [
  {
    id: 1,
    slug: "rebel-spoken-english",
    title: "REBEL Spoken English",
    description: "Improve English speaking and communication skills.",
    duration: "To be confirmed",
    level: "To be confirmed",
    fee: null,
    image: "/images/courses/spoken-english.webp"
  }
];
```

The UI should consume local data files instead of repeating hardcoded course and book information across multiple components. Keep the data shape consistent so it can later be mapped to API responses.

## Getting Started

### Prerequisites

Install the following before starting:

- Node.js (use a current supported LTS release).
- npm (included with Node.js).
- Git.
- Visual Studio Code or another code editor.

Check the installed versions:

```bash
node -v
npm -v
git --version
```

### Create the React + Vite project

If the project has not already been created:

```bash
npm create vite@latest rebel-spoken-english -- --template react
cd rebel-spoken-english
npm install
```

### Install dependencies

```bash
npm install react-router-dom lucide-react
```

### Start the development server

```bash
npm run dev
```

Vite will display a local development URL in the terminal. Open that URL in your browser.

### If the repository already exists

Clone the repository and install its dependencies:

```bash
git clone <REPOSITORY_URL>
cd rebel-spoken-english
npm install
npm run dev
```

Replace `<REPOSITORY_URL>` with the actual GitHub repository URL. Do not commit `node_modules` or private environment files.

## Available Scripts

The standard Vite React project generally provides:

| Command | Purpose |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run build` | Create the production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint, if configured in the project |

Check `package.json` for the exact scripts configured in the repository.

## Content and Data Management

Initially, course, book, activity, and FAQ content should be stored in local JavaScript data files:

- `src/data/courses.js`
- `src/data/books.js`
- `src/data/activities.js`
- `src/data/faqs.js`

Do not duplicate business information across multiple page components. Keep data separate from UI so that future API integration can replace the local data source more easily.

## WhatsApp Enquiry Integration

WhatsApp is the primary enquiry method for Version 1.0.

Requirements:

- Provide WhatsApp CTA buttons where relevant.
- Add a floating WhatsApp button.
- Support course-specific enquiry messages.
- Allow contact-form details to be included in a message.
- Use the official click-to-chat URL format.
- Use the confirmed business number in international format, digits only, without `+`, spaces, or punctuation.

Example utility:

```js
const phoneNumber = "91XXXXXXXXXX"; // Replace with the verified number.

export function createWhatsAppURL(message) {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}
```

Example:

```js
const message =
  "Hello REBEL Spoken English, I want to know more about your courses.";

window.open(createWhatsAppURL(message), "_blank", "noopener,noreferrer");
```

The number above is a placeholder, not a working contact. Confirm the correct WhatsApp number with the client before release. The website must not claim that an enrollment has been completed just because WhatsApp has opened.

## External Links and Media

- Demo lectures may link to or embed client-approved YouTube videos.
- Book purchase buttons should open the correct client-confirmed Amazon product pages.
- Social-media icons should link only to official accounts supplied by the client.
- A Google Maps embed or link should use the verified institute location.
- Use original, client-approved photographs and book-cover assets.
- Do not invent URLs or publish unapproved third-party content.

## Responsive Design

The website must work on desktop, laptop, tablet, and mobile phones.

Suggested breakpoints:

| Device | Width |
|---|---|
| Mobile | Up to 767px |
| Tablet | 768px–1023px |
| Desktop | 1024px and above |

Test at representative widths such as 360px, 390px, 768px, 1024px, and 1440px. Ensure navigation, cards, images, forms, typography, and CTAs remain usable without horizontal overflow.

## Accessibility, SEO, and Performance

### Accessibility

- Use semantic HTML.
- Provide meaningful image alt text.
- Ensure sufficient colour contrast.
- Make navigation keyboard accessible.
- Provide visible focus indicators.
- Associate form labels with their inputs.
- Do not rely only on colour to communicate information.

### SEO

- Use unique page titles and meta descriptions.
- Use semantic heading levels.
- Use descriptive URLs.
- Add Open Graph metadata.
- Add descriptive image alt attributes.
- Include `sitemap.xml` and `robots.txt`.
- Add appropriate educational-business structured data only when the underlying business information has been verified.

### Performance

- Optimize image sizes and use modern formats where possible.
- Lazy-load below-the-fold images.
- Avoid unnecessary dependencies.
- Avoid unnecessary component re-renders.
- Keep CSS and JavaScript organized.
- Check the production build before deployment.

### Browser compatibility

Test the website in:

- Google Chrome.
- Microsoft Edge.
- Mozilla Firefox.
- Safari.

## Future Backend Architecture

Backend development is not part of Version 1.0. The frontend should nevertheless be prepared for future services.

Proposed future flow:

```text
             STUDENT
                |
                v
        REACT FRONTEND
                |
                v
           API SERVICE
                |
                v
         BACKEND SERVER
                |
        +-------+--------+
        |                |
        v                v
     DATABASE      EXTERNAL SERVICES
        |             |
        |             +-- Payment Gateway
        |             +-- Email Service
        |             +-- Video Platform
        |
        +-- Users
        +-- Courses
        +-- Enrollments
        +-- Payments
        +-- Materials
        +-- Books
```

### Planned future modules

**Student module**
- Registration and login.
- Profile management.
- Enrolled courses.
- Learning progress.
- Learning resources.

**Admin module**
- Admin login.
- Course and student management.
- Enrollment management.
- Study-material and book management.
- Website content management.

**Course module**
- Course creation and updates.
- Course categories.
- Course pricing and duration.
- Course enrollment.

**Payment module**
- Payment gateway integration.
- Transaction history and payment status.
- Enrollment confirmation.
- Payment receipts.

**Potential database entities**
- Users.
- Roles.
- Courses.
- Course categories.
- Enrollments.
- Payments.
- Books.
- Study materials.
- Contact enquiries.
- Class schedules.

### Backend-readiness guidelines

1. Keep business data separate from UI components.
2. Use a dedicated API service layer when dynamic functionality is introduced.
3. Avoid spreading hardcoded data across pages.
4. Keep authentication logic outside presentation components.
5. Use consistent data structures.
6. Design reusable form components.
7. Keep environment-specific settings in environment variables.
8. Never put passwords, API secrets, or payment credentials in frontend code.
9. Do not treat LocalStorage as a secure authentication or database solution.
10. Isolate external-service integrations.

## Assets Required from the Client

Request and organize the following original assets:

| Asset | Purpose |
|---|---|
| Institute logo | Navbar and footer |
| Kanhaiya Sir photograph | Hero and About page |
| Classroom photographs | Activities and institute sections |
| Student/activity photographs | Learning activities |
| Course images | Course cards and details |
| Book covers | Books page |
| Banner images | Hero and promotional sections |
| YouTube demo links | Live Classes page |
| Social-media URLs | Footer and Contact page |
| Official contact details | Contact page and footer |

Store assets in the corresponding folders under `src/assets/` or in `public/images/`, following the agreed project structure.

## Pending Client Confirmations

The following details must be confirmed before the website is published. Brochure references are not automatically verified facts.

| Information | Current status |
|---|---|
| Official logo | Reference available; obtain original asset |
| Teacher photograph | Reference available; obtain original asset |
| Course categories | Two categories identified |
| REBEL Fly details | Pending |
| Course syllabus | Pending |
| Course duration | Five-month duration mentioned; verify |
| Course fees | ₹7,000 one-time / ₹8,000 in two instalments shown; verify |
| WhatsApp number | Pending confirmation |
| Phone numbers | 9798669912 and 7991163760 appear in brochure; verify current use |
| Contact email | Pending |
| Physical address | Needs verification |
| Amazon book URLs | Pending |
| YouTube demo links | Pending |
| Social-media URLs | Pending |
| Student testimonials | Require client approval |
| Institute statistics | Require verification |
| Establishment history | 1992 mentioned; verify |
| Director's teaching journey | 2009 mentioned; verify |

The brochure references different building descriptions for the physical address. Confirm the exact address before publishing a map or directions.

**Publication rule:** Do not publish unverified fees, statistics, claims, addresses, testimonials, historical details, or contact information as official institute facts.

## Testing Checklist

### Functional testing

- [ ] All navigation links open the correct routes.
- [ ] Active navigation state is correct.
- [ ] Logo navigates to the homepage.
- [ ] Course cards open the correct details pages.
- [ ] WhatsApp links open with the expected enquiry text.
- [ ] Book links open the correct Amazon product pages.
- [ ] Demo links open the correct YouTube content.
- [ ] FAQ accordions expand and collapse.
- [ ] Contact form validates required fields and formats.
- [ ] Contact form does not falsely claim backend submission.
- [ ] Invalid routes show a custom 404 page.
- [ ] No visible button is non-functional.

### Responsive testing

- [ ] 360px mobile.
- [ ] 390px mobile.
- [ ] 768px tablet.
- [ ] 1024px desktop.
- [ ] 1440px desktop.
- [ ] No horizontal overflow.
- [ ] Mobile menu is usable.
- [ ] Cards and images adapt correctly.
- [ ] Forms and CTA buttons remain accessible.

### Quality testing

- [ ] Images are optimized and have suitable alt text.
- [ ] Keyboard navigation works.
- [ ] Focus indicators are visible.
- [ ] Text and background contrast is sufficient.
- [ ] Page titles and meta descriptions are present.
- [ ] No console errors.
- [ ] Production build completes successfully.
- [ ] Website is checked in supported browsers.

## Development Milestones

| Phase | Deliverable |
|---|---|
| 1 | Project setup and design system |
| 2 | Navbar, footer, and shared components |
| 3 | Homepage |
| 4 | About Us and Courses |
| 5 | Course Details and Live Classes |
| 6 | Materials and Books |
| 7 | Contact and Help |
| 8 | WhatsApp functionality |
| 9 | Responsive optimization |
| 10 | Testing and deployment |

Review each phase before moving to the next major milestone.

## Security Guidelines

- Do not expose secret keys or private credentials in frontend code.
- Use HTTPS in production.
- Respect user privacy when handling contact details.
- Use only assets the institute has permission to publish.
- Add server-side validation and security controls when a backend is introduced.
- Do not store passwords or sensitive authentication data in LocalStorage.
- Do not imply that frontend-only forms securely store or deliver user submissions.

## Deliverables

The project release should include:

1. Complete React frontend source code.
2. Responsive multipage website.
3. Reusable React components.
4. Organized CSS architecture.
5. Functional React Router navigation.
6. WhatsApp enquiry integration.
7. External book and demo-lecture links.
8. Integrated client-provided assets.
9. This `README.md` with setup and project documentation.
10. Production-ready frontend build.
11. GitHub repository.
12. Documentation for future backend integration.

## Contributing

1. Create a feature branch for your work.
2. Keep components small and reusable.
3. Keep content/data separate from presentation.
4. Follow the existing folder structure and naming conventions.
5. Test the affected routes and responsive layouts.
6. Run the production build before submitting changes.
7. Do not commit `node_modules`, private credentials, or local environment files.

Suggested Git workflow:

```bash
git checkout -b feature/your-feature
git add .
git commit -m "Add: describe your change"
git push origin feature/your-feature
```

## License

No license has been specified yet. Add a license only after the project owner confirms the intended usage and distribution terms.

---

## Development Strategy

Build the frontend first, validate the design with the client, complete responsive and functional testing, and then expand the platform gradually with backend services, database integration, authentication, online enrollment, payment functionality, and learning-management features.

**This README documents the Version 1.0 frontend scope and the future direction described in the Software Requirements Document (SRD).**
