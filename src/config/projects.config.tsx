export interface GalleryImage {
  src: string;
  alt?: string;
  caption?: string;
  /** "video" renders an autoplay muted loop <video> — use .mp4 */
  type?: "image" | "video";
  /** Phone screenshots: shown narrower on phones so they don't fill the screen */
  portrait?: boolean;
}

export interface StorySection {
  /** Prose content for this beat of the story */
  text?: () => React.ReactElement;
  /** Gallery images for this beat — rendered as ChaosGallery */
  images?: GalleryImage[];
}

export interface ProjectCard {
  id: string;
  description: string;
  title: string;
  /** Search result and link preview text, 50 to 160 characters */
  summary: string;
  src: string;
  /** Silent looping .mp4 (16:9) for the detail page header — `src` shows until it loads */
  video?: string;
  ctaText: string;
  ctaLink: string;
  tech?: string[];
  year?: string;
  /** Key capabilities, shown as a grid above the story — put the most important first */
  highlights?: { title: string; text: string }[];
  /** Rich storytelling: alternating text + chaos image grids */
  story?: StorySection[];
  /** Simple prose fallback — used when story is not defined */
  content?: () => React.ReactElement;
}

export const projectCards: ProjectCard[] = [
  // ── Wealio ────────────────────────────────────────────────────
  {
    id: "wealio",
    description: "Personal Finance App",
    title: "Wealio — Personal Finance Tracker",
    summary: "A personal finance app built for how Indonesians handle money, with wallet transfers, credit cards, and net worth tracked in real time.",
    src: "/actionItem/wealio/landingpage.png",
    ctaText: "Visit",
    ctaLink: "https://wealio.app/en",
    tech: ["Next.js", "TypeScript", "Tailwind CSS v4", "Prisma", "PostgreSQL", "Redis", "Better Auth", "Docker", "PWA"],
    year: "2026",
    highlights: [
      {
        title: "Transfers are not expenses",
        text: "Moving money from BCA to GoPay changes two balances and nothing else. Monthly reports only count what was earned and spent.",
      },
      {
        title: "Credit cards that add up",
        text: "Every charge stays pending until the bill is paid. Payments settle the oldest charges first, and refunds lower the bill.",
      },
      {
        title: "Split Bill from a receipt",
        text: "Scan a receipt, assign each item, and split tax and fees. Each friend can open a link to see their share.",
      },
      {
        title: "Spending Power",
        text: "Net worth says what you own. Spending Power says what is free to use after card bills and Savings Pots.",
      },
      {
        title: "Eight currencies",
        text: "Accounts can hold rupiah, US dollars, ringgit, yen, and more. Foreign balances are converted to rupiah in net worth.",
      },
      {
        title: "Installs from the browser",
        text: "Wealio is a web app that installs on any phone without an app store, in Indonesian and English.",
      },
    ],
    story: [
      {
        // Beat 1 — The problem (personal, relatable)
        text: () => (
          <>
            <p>
              I had money sitting in BCA, GoPay, OVO, Dana, Bibit, and not a single app could
              make sense of all of it. Every time I transferred from BCA to GoPay, other apps counted
              it as both an expense and an income. Monthly reports were a mess. The numbers lied.
            </p>
            <p>
              I tried every solution I could find. They all shared the same flaw: built for foreign
              markets, not for how Indonesians actually handle money. None of them understood that
              a wallet transfer is not an expense. None could track credit card charges before the
              bill arrived. And almost all of them were painfully slow on mobile, which is exactly
              where I needed to log transactions most.
            </p>
          </>
        ),
      },
      {
        images: [
          { src: "/actionItem/wealio/demo_quick_add.mp4", type: "video", portrait: true, alt: "Quick Add demo", caption: "Quick Add: log an expense in seconds" },
          { src: "/actionItem/wealio/dashboard.png", alt: "Wealio dashboard", caption: "This month at a glance, with budgets near their limit" },
          { src: "/actionItem/wealio/account.png", alt: "Wealio accounts page", caption: "Bank accounts, cash, cards, and investments in one place" },
        ],
      },
      {
        // Beat 2 — The insight & decision to build
        text: () => (
          <>
            <p>
              I wasn&apos;t the only one. This is a problem shared by every Indonesian whose financial
              life is spread across a dozen payment platforms. So I built it myself.
            </p>
            <p>
              Wealio was designed around two opposing needs that are equally important: log fast on
              mobile, analyze deep on desktop. Quick Add lets you record a transaction in seconds,
              no menus, no scrolling. Purpose-built transaction types ensure transfers and
              balance corrections never corrupt your expense reports.
            </p>
            <p>
              Split Bill handles shared meals the same way. Scan the receipt, assign the items, and
              see who still owes you.
            </p>
          </>
        ),
      },
      {
        images: [
          { src: "/actionItem/wealio/split_bill.png", portrait: true, alt: "Split Bill on a phone", caption: "Split Bill: see who has paid you back" },
          { src: "/actionItem/wealio/report.png", alt: "Monthly report with income and expense chart", caption: "Monthly report, with income and expenses over six months" },
        ],
      },
      {
        // Beat 3 — The craft & conviction
        text: () => (
          <>
            <p>
              Technically, Wealio is a Next.js Progressive Web App, installable straight from the
              browser, no App Store required. The credit card tracking system marks every swipe as
              PENDING, then settles it when the bill is paid. The result is a real-time net worth
              that&apos;s actually accurate, not two weeks behind.
            </p>
            <p>
              Savings Pots set money aside for a goal. Spending Power then shows what is left after
              card bills and those pots.
            </p>
            <p>
              Every feature in Wealio exists because it solved a real frustration, not because a
              competitor had it. No ads. No data sales. Just an honest tool for people who are serious
              about knowing where their money goes.
            </p>
          </>
        ),
      },
      {
        images: [
          { src: "/actionItem/wealio/net_worth.png", alt: "Real-time net worth", caption: "Net worth, and how much of it is free to spend" },
          { src: "/actionItem/wealio/savings_pots.png", alt: "Savings Pots with progress toward each goal", caption: "Savings Pots: money set aside for each goal" },
        ],
      },
    ],
  },

  // ── Upconnect ─────────────────────────────────────────────────
  {
    id: "upconnect",
    description: "Universitas Pancasila",
    title: "Upconnect — Alumni Network",
    summary: "The alumni platform of Universitas Pancasila: verified profiles, a job board, and one login for Tracer Study and Career Services.",
    src: "/actionItem/upconnect/landing_en.png",
    video: "/actionItem/upconnect/demo.mp4",
    ctaText: "Visit",
    ctaLink: "https://upconnect.univpancasila.ac.id",
    tech: ["React Router v7", "TypeScript", "Tailwind CSS v4", "shadcn/ui", "Prisma", "PostgreSQL", "Docker"],
    year: "2025-2026",
    highlights: [
      {
        title: "Academic system integration",
        text: "Graduate records sync from the university's academic system every night. Edits alumni make to their own profile are never overwritten, and a sync can be rolled back.",
      },
      {
        title: "One login for campus services",
        text: "Upconnect is the OAuth 2.0 provider. Alumni use one account for Tracer Study and Career Services.",
      },
      {
        title: "Verified alumni",
        text: "Identity is confirmed with campus records, documents, or a fellow graduate who vouches. Contact details stay locked until then.",
      },
      {
        title: "Alumni job board",
        text: "Alumni hire alumni. Verified members post openings and staff review them before they go live.",
      },
      {
        title: "Personal data protection",
        text: "Phone numbers and birth details are masked for staff. Every reveal, and every share with another system, is written to an audit log.",
      },
      {
        title: "Alumni data API",
        text: "Other campus systems read alumni and job data with API keys limited to the access they were granted.",
      },
    ],
    story: [
      {
        // Beat 1 — The platform and the OAuth problem
        text: () => (
          <>
            <p>
              Universitas Pancasila had thousands of graduates, but no real way for them to find
              each other, access opportunities, or stay connected to the institution after graduation.
              The alumni data existed inside the university&apos;s academic system. It just had
              nowhere to go.
            </p>
            <p>
              Upconnect is the platform that changed that. Alumni can build a verified profile, find
              old classmates, browse job postings, and register for events. Staff run verification,
              news, events, and email campaigns from the same place.
            </p>
            <p>
              But the university also had separate platforms, each with its own login. Alumni
              filling out a graduate survey had to create yet another account for a system they
              would use once. The fix was to make Upconnect the{" "}
              <strong>OAuth provider for the campus</strong>. It started with{" "}
              <strong>Tracer Study</strong> and now covers <strong>Career Services</strong> too.
              Alumni sign in through Upconnect, approve what gets shared, and continue without
              filling in their details again. The survey completion rate went up. The extra
              accounts went away.
            </p>
          </>
        ),
      },
      {
        images: [
          { src: "/actionItem/upconnect/landing_id.png", alt: "Upconnect landing page", caption: "Landing page" },
          { src: "/actionItem/upconnect/sso_clients.png", alt: "Apps connected to Upconnect single sign-on", caption: "University SSO — one login across platforms" },
        ],
      },
      {
        // Beat 2 — Academic system integration: 50k records, many incomplete
        text: () => (
          <>
            <p>
              The hardest part was the <strong>integration with the university&apos;s academic
              system</strong>, which held 50,000+ student records. The problem was the data itself:
              missing faculties, blank graduation years, inconsistent formats, and the same person
              recorded more than once. You cannot build a meaningful network on top of data you
              cannot trust.
            </p>
            <p>
              So the sync does more than copy. It takes graduates only, repairs broken dates and
              phone numbers, and matches each record to an existing account before creating a new
              one. The result is a working dataset of 30,000+ alumni.
            </p>
            <p>
              It now runs <strong>every night without anyone touching it</strong>. The academic
              system stays the source for faculty, program, and graduation year, so a correction
              there shows up in Upconnect the next day. Everything alumni write about themselves
              stays theirs. Each change is recorded, so a bad sync can be reversed.
            </p>
          </>
        ),
      },
      {
        images: [
          { src: "/actionItem/upconnect/network.png", alt: "Alumni network", caption: "Alumni directory" },
          { src: "/actionItem/upconnect/jobs_board.png", alt: "Career center", caption: "Career center and job board" },
        ],
      },
      {
        // Beat 3 — The relevance problem: 30k names is still a phonebook
        text: () => (
          <>
            <p>
              Even with clean data, showing alumni a list of 30,000 names solves nothing. The
              problem shifted from data quality to relevance: how do you surface the right
              connections without asking people to search through strangers?
            </p>
            <p>
              The answer was a <strong>weighted scoring system</strong>. Each suggestion is ranked
              by what two people share: the same employer counts most, then a close class year, then
              the same faculty. Alumni also see why someone was suggested, so a name on the list
              comes with a reason to connect.
            </p>
          </>
        ),
      },
      {
        // Beat 4 — Trust: personal data under UU PDP
        text: () => (
          <>
            <p>
              Holding this much personal data comes with a duty. Indonesia&apos;s personal data
              protection law expects an institution to know who accessed what, and when.
            </p>
            <p>
              Upconnect keeps a <strong>personal data audit log</strong>. Staff see masked values by
              default, and revealing one is recorded first. The same applies when Tracer Study,
              Career Services, or an API key receives alumni data. If the log cannot be written,
              the data is not sent.
            </p>
          </>
        ),
      },
    ],
  },

  // ── LPIP ──────────────────────────────────────────────────────
  {
    id: "lpip",
    description: "Universitas Pancasila",
    title: "LPIP — Institute Profile",
    summary: "A bilingual institute website for Universitas Pancasila that doubles as a public, searchable archive of student work.",
    src: "/actionItem/lpip/landing.png",
    video: "/actionItem/lpip/demo.mp4",
    ctaText: "Visit",
    ctaLink: "https://lpip.univpancasila.ac.id/en",
    tech: ["Laravel", "Filament", "Alpine.js", "Tailwind CSS v4", "GSAP", "MySQL", "Redis"],
    year: "2026",
    highlights: [
      {
        title: "Campus single sign-on",
        text: "Students and lecturers sign in with the university accounts they already have. No new password to remember.",
      },
      {
        title: "Student work archive",
        text: "Essays, policy briefs, infographics, campaign videos, and social projects, searchable by course, category, and year.",
      },
      {
        title: "Review before publishing",
        text: "Student submissions wait for approval. If a student edits a work, it goes back for review.",
      },
      {
        title: "Journals on autopilot",
        text: "Articles from the university's journals are collected every week and link straight to the full text.",
      },
      {
        title: "Two languages",
        text: "Every page has an Indonesian and an English address. Missing translations fall back to Indonesian with a clear notice.",
      },
      {
        title: "Run by the institute",
        text: "Staff build pages from content blocks, import student work in bulk, and manage navigation without a developer.",
      },
    ],
    story: [
      {
        // Beat 1 — An institute site that also has to be evidence
        text: () => (
          <>
            <p>
              LPIP is the institute at Universitas Pancasila that looks after how Pancasila is taught
              and practised on campus. It needed an official website: its history, its vision and
              mission, its activities.
            </p>
            <p>
              A profile site alone would have been simple. But every semester, students in three
              courses produce essays, posters, videos, and social projects, and that work had no
              public home. The university&apos;s quality assurance office asked for it to be published.
            </p>
            <p>
              So the site does two jobs. It introduces the institute, and it is a{" "}
              <strong>public archive of student work</strong> that accreditation assessors can open
              as evidence of what happens in class.
            </p>
          </>
        ),
      },
      {
        images: [
          { src: "/actionItem/lpip/about.png", alt: "Introduction to LPIP on the home page", caption: "What LPIP is, and who it is for" },
          { src: "/actionItem/lpip/login.png", alt: "LPIP sign-in page with student and lecturer options", caption: "Sign in with a campus account" },
        ],
      },
      {
        // Beat 2 — Getting work in without creating more admin
        text: () => (
          <>
            <p>
              An archive is only useful if people add to it, and nobody wants another account. LPIP
              connects to <strong>two campus login systems</strong>, one for students and one for
              lecturers. Students submit their own work, and lecturers see the work from their own
              classes.
            </p>
            <p>
              Nothing a student submits is public right away. Each work waits for approval, and
              editing it sends it back for review. For a full semester at once, staff can import a
              spreadsheet instead of filling in forms one by one.
            </p>
          </>
        ),
      },
      {
        images: [
          { src: "/actionItem/lpip/journal.png", alt: "LPIP journal listing", caption: "Journal articles, collected automatically" },
          { src: "/actionItem/lpip/landing_id.png", alt: "LPIP home page in Indonesian", caption: "The same site in Indonesian" },
        ],
      },
      {
        // Beat 3 — Content that keeps itself current
        text: () => (
          <>
            <p>
              Institute staff look after the content, so the parts that can update themselves do.{" "}
              <strong>Journal articles are collected every week</strong>, and open campus surveys are
              checked every hour.
            </p>
            <p>
              The design follows the same idea as the archive. The patterned grid on the home page is
              made of cells, and every student work fills one. Even the 404 page keeps to it:
              &ldquo;This cell is empty.&rdquo;
            </p>
          </>
        ),
      },
    ],
  },

  // ── SIAMI ─────────────────────────────────────────────────────
  {
    id: "siami-project",
    description: "Universitas Pancasila",
    title: "SIAMI (Audit Management System)",
    summary: "An internal quality audit system for Universitas Pancasila, with audit data and history in one place, ready for accreditation.",
    src: "/actionItem/siami/dashboard.png",
    ctaText: "Visit",
    ctaLink: "https://siami.univpancasila.ac.id/dashboard/login",
    tech: ["Laravel", "Filament", "Livewire", "PHP", "MySQL"],
    year: "2025",
    highlights: [
      {
        title: "The full quality cycle",
        text: "Five modules follow the cycle Indonesian universities use for quality assurance: set standards, carry them out, evaluate, control, and improve.",
      },
      {
        title: "Two frameworks, one system",
        text: "National quality standards and ISO clauses are both mapped to each unit, so one system covers both kinds of audit.",
      },
      {
        title: "From finding to fix",
        text: "Auditors record findings. The unit answers with a corrective action and evidence, and the auditor can send it back for revision.",
      },
      {
        title: "Reports from live data",
        text: "Internal audit reports and nonconformity lists are generated as PDFs for each unit. Nobody retypes them.",
      },
      {
        title: "Staff data stays current",
        text: "Units and employee records sync every month from the university's HR system.",
      },
      {
        title: "Access that follows the org chart",
        text: "Audited units see only their own data. Auditors also see the units assigned to them, and the quality office sees everything.",
      },
    ],
    story: [
      {
        // Beat 1 — The real problem: accreditation is coming
        text: () => (
          <>
            <p>
              Universitas Pancasila has an accreditation cycle coming up. When the assessors
              arrive, they need to see audit data: complete, structured, and traceable across
              years. The problem was that none of that data was in one place. It was scattered
              across spreadsheets, shared folders, and email threads, with no consistent format
              and no history that anyone could actually present with confidence.
            </p>
            <p>
              I was brought in to build the system before that day comes. SIAMI is the platform
              assessors will open when they need to evaluate the university&apos;s internal quality
              process. Everything in one place, with a full audit trail, structured by faculty,
              and accessible by role.
            </p>
          </>
        ),
      },
      {
        images: [
          { src: "/actionItem/siami/dashboard.png", alt: "SIAMI dashboard", caption: "Main dashboard" },
          { src: "/actionItem/siami/monitoring_audit.png", alt: "Audit monitoring", caption: "Real-time audit monitoring" },
        ],
      },
      {
        // Beat 2 — The data problem: 1,100+ employee records
        text: () => (
          <>
            <p>
              One of the harder integration challenges was employee data. The audit workflows
              depend on knowing who is assigned to what, which faculty they belong to, and what
              role they hold in the process. The university had 1,100+ employee records sitting
              in a separate internal system with no direct connection to anything audit-related.
            </p>
            <p>
              Integrating that data meant mapping it to the audit domain: pulling the right fields,
              resolving inconsistencies, and syncing it into SIAMI in a way that made role assignment
              and workflow routing actually work. Once the data was connected, assigning auditors
              to units and tracking accountability across the institution became something the system
              could handle automatically.
            </p>
          </>
        ),
      },
      {
        images: [
          { src: "/actionItem/siami/manage_employee.png", alt: "Employee management", caption: "1,100+ employee records integrated" },
        ],
      },
      {
        // Beat 3 — The result: from manual to traceable
        text: () => (
          <>
            <p>
              The system now handles the full audit lifecycle. Auditors submit findings through
              structured forms. Leadership monitors progress across every faculty in real time.
              Administrators manage access through role-based permissions that reflect the actual
              org structure. Nothing falls through email anymore.
            </p>
            <p>
              What made this project genuinely difficult was not the technology. Laravel and
              Filament are well-understood tools. What was hard was translating 10+ stakeholder
              sessions into a system that matched how the institution actually works, not how
              a generic audit tool assumes it works.
            </p>
          </>
        ),
      },
    ],
  },

  // ── Save Our Species ──────────────────────────────────────────
  {
    id: "save-our-species",
    description: "Dicoding Capstone Project",
    title: "Save Our Species",
    summary: "An educational website about endangered animals, built by a team of five developers as a Dicoding capstone project.",
    src: "/actionItem/save-our-species/landing_page.png",
    ctaText: "Visit",
    ctaLink: "https://save-our-species.vercel.app/",
    tech: ["React", "Tailwind CSS", "REST API"],
    year: "2023-2024",
    highlights: [
      {
        title: "Protected animal catalog",
        text: "Visitors could search and filter protected animals, then open a page about each one.",
      },
      {
        title: "Wildlife crime reports",
        text: "A form to report harm to protected animals, with the location, priority, and what happened.",
      },
      {
        title: "Volunteer sign-up",
        text: "Conservation events with a date, a place, and a form to join.",
      },
      {
        title: "Donations",
        text: "Visitors could pick a conservation organization and donate to it from the site.",
      },
      {
        title: "Articles",
        text: "Short reads about endangered animals, with search.",
      },
      {
        title: "Led a team of five",
        text: "I set up the architecture and divided the work so five developers could build at the same time.",
      },
    ],
    story: [
      {
        // Beat 1 — The brief and the constraint
        text: () => (
          <>
            <p>
              The brief was simple on paper: build an educational web platform about endangered animals,
              deliver it as a team, ship it within the capstone timeline. What made it real was the
              constraint. This was not a solo project. I was leading a team of five developers, most of
              whom had never shipped a product together before.
            </p>
            <p>
              The subject matter gave it weight. Endangered species are not an abstract topic. The data
              is real, the loss is ongoing, and the platform needed to communicate that without feeling
              like a school assignment. We wanted people to actually care when they left the page.
            </p>
          </>
        ),
      },
      {
        images: [
          { src: "/actionItem/save-our-species/landing_page.png", alt: "Save Our Species landing page", caption: "Landing page" },
          { src: "/actionItem/save-our-species/capstone_project.png", alt: "Capstone project overview", caption: "Dicoding capstone submission" },
        ],
      },
      {
        // Beat 2 — The team reality and iteration
        text: () => (
          <>
            <p>
              Coordinating five developers meant the first real challenge was not technical. It was
              alignment. Tasks had to be divided without creating overlapping work. Components had to
              be consistent across contributors who had different coding habits. I set up the architecture
              early so the team had clear boundaries to work within.
            </p>
            <p>
              Early testing surfaced two problems fast: contrast was too low in several sections, and
              the content hierarchy made it hard to know where to look first. We restructured the layout,
              tightened the type scale, and ran another round of testing before the final submission.
              Both issues were fixed before anyone outside the team saw the final build.
            </p>
          </>
        ),
      },
      {
        images: [
          { src: "/actionItem/save-our-species/volunteers.png", alt: "Volunteer involvement", caption: "Community and conservation volunteers" },
        ],
      },
      {
        // Beat 3 — What it taught
        text: () => (
          <>
            <p>
              Save Our Species was the first time I shipped something with a team under a hard deadline.
              It taught me that good frontend architecture is not just about the code. It is about making
              the codebase legible to people who did not write it, and making coordination feel like less
              of a friction than the actual work.
            </p>
            <p>
              The database has since gone offline. But the project still runs. The UI holds up. And the
              lesson it left behind is one I carry into every team project since.
            </p>
          </>
        ),
      },
    ],
  },

  // ── Restaurant Catalog ────────────────────────────────────────
  // {
  //   id: "restaurant-catalog",
  //   description: "Dicoding Frontend Expert",
  //   title: "Restaurant Catalog Website",
  //   src: "/actionItem/restaurant-catalog/landing.png",
  //   ctaText: "Visit",
  //   ctaLink: "https://kaiseki-restaurant-v-3.vercel.app/",
  //   tech: ["Service Workers", "IndexedDB", "Webpack", "ES6", "PWA"],
  //   year: "2023",
  //   story: [
  //     {
  //       text: () => (
  //         <>
  //           <p>
  //             This project was built to address the limitation of traditional web apps that break under
  //             unstable network conditions. The goal was to ensure users could still browse, search, and save
  //             restaurant data even when offline. I designed the application as an offline-first Progressive
  //             Web App, implementing service workers and IndexedDB to cache assets and persist data locally.
  //           </p>
  //         </>
  //       ),
  //     },
  //     {
  //       // TODO: replace with real screenshots — landing, search, saved restaurants
  //       images: [
  //         { src: "/actionItem/restaurant-catalog/landing.png", alt: "Landing page", caption: "Landing page" },
  //         { src: "/actionItem/restaurant-catalog/landing.png", alt: "Offline mode", caption: "Offline-first experience" },
  //         { src: "/actionItem/restaurant-catalog/landing.png", alt: "Saved list", caption: "Locally saved restaurants" },
  //       ],
  //     },
  //     {
  //       text: () => (
  //         <>
  //           <p>
  //             Throughout development, I tested multiple network failure scenarios to identify inconsistencies
  //             between UI state and stored data, then introduced fallback UI states to preserve a reliable
  //             user experience. The result was a resilient client-side application that maintained
  //             functionality across network conditions and demonstrated practical offline-first architecture
  //             in a real-world use case.
  //           </p>
  //         </>
  //       ),
  //     },
  //     {
  //       // TODO: replace with detail page / fallback UI screenshots
  //       images: [
  //         { src: "/actionItem/restaurant-catalog/landing.png", alt: "Restaurant detail", caption: "Restaurant detail page" },
  //         { src: "/actionItem/restaurant-catalog/landing.png", alt: "Fallback UI", caption: "Network fallback state" },
  //       ],
  //     },
  //   ],
  // },

  // ── Hostle ────────────────────────────────────────────────────
  // {
  //   id: "hostle-website",
  //   description: "Dicoding Frontend Developer",
  //   title: "Hostle Website",
  //   src: "/actionItem/hostle/landing.png",
  //   ctaText: "Visit",
  //   ctaLink: "https://hostle.vercel.app/",
  //   tech: ["AJAX", "Webpack", "ES6 Modules", "CSS"],
  //   year: "2022",
  //   story: [
  //     {
  //       text: () => (
  //         <>
  //           <p>
  //             Hostle was built to improve the responsiveness of movie search and listing interfaces that
  //             often suffer from slow rendering and delayed feedback. The application was developed using
  //             AJAX, Webpack, and ES6 modules, with a focus on asynchronous data fetching and efficient
  //             client-side rendering to ensure smooth interactions across devices.
  //           </p>
  //         </>
  //       ),
  //     },
  //     {
  //       // TODO: replace with real screenshots — landing, search results, detail
  //       images: [
  //         { src: "/actionItem/hostle/landing.png", alt: "Hostle landing page", caption: "Landing page" },
  //         { src: "/actionItem/hostle/landing.png", alt: "Search results", caption: "Movie search results" },
  //       ],
  //     },
  //     {
  //       text: () => (
  //         <>
  //           <p>
  //             During implementation, I optimized rendering performance through lazy loading and modularized
  //             the codebase to improve maintainability and scalability. The result was a fast, responsive
  //             interface that reduced perceived loading time and delivered a more fluid browsing experience.
  //           </p>
  //         </>
  //       ),
  //     },
  //     {
  //       // TODO: replace with movie detail / mobile view screenshots
  //       images: [
  //         { src: "/actionItem/hostle/landing.png", alt: "Movie detail", caption: "Movie detail page" },
  //         { src: "/actionItem/hostle/landing.png", alt: "Mobile view", caption: "Mobile layout" },
  //         { src: "/actionItem/hostle/landing.png", alt: "Lazy loaded list", caption: "Lazy-loaded listing" },
  //       ],
  //     },
  //   ],
  // },
];
