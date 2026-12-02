"""Builds the skill pages (react-nextjs-developer/, nodejs-nestjs-developer/, ...).

Each page is plain HTML that search engines can read without JavaScript.
Edit the PAGES list below, then run:  python3 tools/pages.py
"""
import html
import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://bassamzakaria.github.io"
NAME = "Bassam Zakaria"
EMAIL = "bassam.s.zakaria@gmail.com"
LINKEDIN = "https://www.linkedin.com/in/bassam-zakaria/"
GITHUB = "https://github.com/bassamZakaria"
BOOK = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ0KbgCmhS23nVbWoXCxjUWutqM0_YLkzr9qhXyjVs4w3CFemJfVA07TCEot_Qf8X48JgtIyS05R"
CV = "/cv/Bassam_Zakaria.pdf"
UPDATED = "2026-11-30"
OPEN_TO = ("Open to full-time Senior, Staff and Lead roles, including Product Engineer and "
           "Forward Deployed Engineer roles: on-site or hybrid in Cairo or Alexandria, remote, or with relocation "
           "(Gulf, EU and beyond), plus part-time and freelance work. Based in Cairo, Egypt. "
           "EU Blue Card eligible.")

PAGES = [
    {
        "slug": "react-nextjs-developer",
        "nav": "React & Next.js",
        "title": "Senior React & Next.js Developer",
        "h1": "Senior React & Next.js developer",
        "desc": "Bassam Zakaria, senior React and Next.js developer and squad lead: a white-label Next.js platform for 3 brands, Arabic/RTL, SEO. Cairo, open to on-site and remote.",
        "lead": "I’m Bassam Zakaria, a senior front-end and full-stack engineer with 9+ years of building web and mobile products, and React since 2017. Today I lead a squad building a white-label Next.js platform that serves three real-estate brands from one codebase, in Arabic and English.",
        "what": [
            "Next.js (App Router) and React front-ends that are fast, accessible to search engines and easy to theme per brand.",
            "Design systems and component libraries in Storybook, with Material UI.",
            "Backend-driven pages: admins build pages from sections in a headless CMS, so a redesign doesn’t need a release.",
            "Arabic and English with full right-to-left (RTL) support.",
            "Quality: code reviews, Lighthouse checks, Jest, React Testing Library, Cypress and Pact contract tests.",
        ],
        "work": [
            ("Olympus: white-label real-estate platform (Minly)", "One Nx monorepo of branded Next.js front-ends over a shared NestJS back-end, serving Grova, Noor Khuzam and ORA Developers. Built as a team; I lead the website squad: per-brand themes and full Arabic/RTL.", "Next.js · React · TypeScript · Nx · Material UI · Storybook"),
            ("Backend-driven website (Minly)", "The Olympus websites render from reusable sections that admins arrange in the admin panel, on a section-based headless CMS. Client admins customize any page with no code change or release.", "Next.js · headless CMS · server-driven UI"),
            ("Minly Live", "Delivered the web front-end of MENA’s first interactive online concert platform, which about 60,000 fans used to watch live, and set up the live broadcast of its first concert in multiple cinemas across Saudi Arabia.", "React · real-time web"),
            ("Pact and Storybook at Minly", "Introduced Pact contract testing and Storybook to the company; the component library is hosted on AWS S3 and CloudFront.", "Pact · Storybook · AWS"),
            ("MyAmesto (Crossworkers, Norwegian client)", "As the team’s only front-end engineer, owned the React and Material UI front-end of a microservices platform for employee–customer communication, tested with Jest, React Testing Library and Cypress, and also built Spring Boot back-end features, in a Scrum team across Egypt and Norway.", "React · Material UI · Jest · Cypress"),
            ("Operation Manager (Pixelogic Media)", "Built the React front-end of the system that ran the whole media lifecycle for a Hollywood localization company, used every day by project managers and translators.", "React · Ant Design · Jest"),
        ],
        "stack": ["React", "Next.js (App Router)", "TypeScript", "JavaScript", "Redux", "React Query", "Material UI", "Ant Design", "Storybook", "Jest", "React Testing Library", "Cypress", "Playwright", "SEO", "Lighthouse", "Arabic/RTL", "Nx monorepo"],
        "related": ["nodejs-nestjs-developer", "react-native-mobile-developer", "real-estate-software-engineer"],
    },
    {
        "slug": "nodejs-nestjs-developer",
        "nav": "Node.js & NestJS",
        "title": "Senior Node.js & NestJS Developer",
        "h1": "Senior Node.js & NestJS developer",
        "desc": "Bassam Zakaria, senior Node.js, NestJS and TypeScript developer: shared back-ends, Salesforce CRM integration, AWS Lambda, Redis, notifications. Open to on-site and remote.",
        "lead": "I’m Bassam Zakaria, a senior full-stack engineer who builds back-ends in Node.js, NestJS and TypeScript on AWS. I work on a shared NestJS back-end that serves three client brands, own its notifications module end to end, and earlier built Java/Spring Boot systems for the media industry.",
        "what": [
            "NestJS and Node.js APIs in TypeScript, designed for several clients on one shared back-end.",
            "Integrations with outside systems such as Salesforce CRM, with caching in Redis.",
            "Event-driven work on AWS: Lambda, API Gateway WebSocket, SQS, DynamoDB, ECS.",
            "Notifications: push, SMS and email, automated or sent by admins, targeted by role.",
            "Contract testing with Pact so front-ends and back-ends keep agreeing.",
        ],
        "work": [
            ("Olympus shared back-end (Minly)", "A NestJS back-end shared by the branded Next.js sites of three property developers, with Salesforce as the CRM. I led an audit of its caching (Redis, Next.js revalidation), including how Salesforce changes reach the back-end.", "NestJS · TypeScript · Salesforce · Redis · AWS"),
            ("Notifications module (Minly)", "Owned end to end: automated notifications plus admin-triggered push, SMS and email, with delivery targeted by user role and relationship.", "NestJS · Firebase · AWS"),
            ("AI chat moderation (Minly)", "Part of the team that built real-time moderation for Minly’s live chat in Arabic and English: it flags harmful messages, blocks abusive users and learns from admin decisions.", "AWS Lambda · API Gateway WebSocket · SQS · Redis · DynamoDB · OpenAI"),
            ("NestJS + Next.js auth (open source)", "A sign-up and sign-in module: NestJS API, MongoDB and a Next.js front-end, with tokens in HttpOnly cookies.", "NestJS · MongoDB · Next.js"),
            ("Mezan ERP (side project)", "A pure domain core for accounting, costing, workflows and permissions behind a Hono API, with Drizzle ORM over SQLite. Sold to CYAG.", "TypeScript · Hono · Drizzle · SQLite"),
            ("Media pipelines (Pixelogic Media)", "Java/Spring Boot services with RabbitMQ and PostgreSQL for localization, digital cinema and the ITV integration, tested with JUnit and Pact.", "Java · Spring Boot · RabbitMQ · PostgreSQL"),
        ],
        "stack": ["Node.js", "NestJS", "TypeScript", "REST APIs", "WebSockets", "PostgreSQL", "DynamoDB", "MongoDB", "Redis", "RabbitMQ", "AWS Lambda", "SQS", "ECS", "Cognito", "Docker", "Terraform", "GitHub Actions", "Salesforce CRM integration", "Pact", "Java / Spring Boot"],
        "related": ["react-nextjs-developer", "erp-business-software-developer", "media-entertainment-software-engineer"],
    },
    {
        "slug": "react-native-mobile-developer",
        "nav": "React Native & mobile",
        "title": "React Native & Mobile Developer",
        "h1": "React Native & mobile developer",
        "desc": "Bassam Zakaria, mobile developer: React Native, native iOS and Android (Java, Kotlin), Expo, Firebase. Minly’s apps have 100K+ Android installs. Open to on-site and remote.",
        "lead": "I’m Bassam Zakaria, a senior engineer who works across web and mobile. I work on Minly’s native iOS and Android apps (100K+ Android installs), am part of the mobile squad behind a React Native residents app, and build Expo apps in my side projects.",
        "what": [
            "React Native and Expo apps for iOS and Android, sharing logic with the web.",
            "Native Android in Java and Kotlin, and native iOS.",
            "Push notifications with Firebase, targeted by user role.",
            "Performance work, such as app startup time.",
            "Arabic and English apps with right-to-left support.",
        ],
        "work": [
            ("Minly apps: native iOS & Android", "The app fans use to find stars and book personalized videos, in Arabic and English, with the Android app in Java and Kotlin. 100K+ Android installs.", "iOS · Android · Java · Kotlin"),
            ("ORA Developers residents app (Minly)", "Member of the mobile squad behind the React Native app residents use for gate entry, guests and payments. I mentored the engineer who cut its startup time from 10 seconds to under 1 second.", "React Native · TypeScript"),
            ("Notifications module (Minly)", "Push, SMS and email for the platform’s apps, automated or sent by an admin, targeted by role and relationship.", "Firebase · AWS · NestJS"),
            ("Wayfin (side project)", "A hotel booking demo: Next.js web app, Expo mobile app for iOS and Android and a back office in one Turborepo, Arabic-first with English.", "Expo · React Native · Next.js · Turborepo"),
        ],
        "stack": ["React Native", "Expo", "Native iOS", "Native Android", "Kotlin", "Java", "TypeScript", "Firebase", "Push notifications", "Arabic/RTL"],
        "related": ["react-nextjs-developer", "nodejs-nestjs-developer", "real-estate-software-engineer"],
    },
    {
        "slug": "media-entertainment-software-engineer",
        "nav": "Media software",
        "title": "Media & Entertainment Software Engineer",
        "h1": "Media & entertainment software engineer",
        "desc": "Bassam Zakaria built media software at Pixelogic (localization, dubbing, digital cinema, Blu-ray) for Netflix, Disney and Sony, and video products at Minly.",
        "lead": "I’m Bassam Zakaria. I spent three years at Pixelogic Media building the systems behind localization, dubbing, digital cinema and Blu-ray for Hollywood studios and streaming platforms, and five years at Minly building celebrity video, live concert and learning products for the Middle East.",
        "what": [
            "Media supply-chain software: receiving studio assets, localization and dubbing tasks, and delivery.",
            "Digital cinema delivery and the certificates that go with it.",
            "Integrations with broadcasters and partners, with contract tests.",
            "Consumer video products: personalized videos, live online concerts, online courses.",
        ],
        "work": [
            ("Operation Manager (Pixelogic Media)", "The task- and asset-distribution system that ran the company’s whole media lifecycle, from receiving studio assets through localization and dubbing tasks to delivery. Partners such as Netflix, Sony Pictures, Amazon, Disney and Apple could follow delivery progress.", "React · Java/Spring Boot · RabbitMQ · PostgreSQL"),
            ("Digital Cinema (Pixelogic Media)", "The system that digitized the delivery of movie packages (DCPs) from studios such as Sony Pictures and Disney to cinemas.", "Java/Spring Boot · AngularJS · RabbitMQ"),
            ("DCKM (Pixelogic Media)", "Handled and created the certificates for packages delivered to cinemas, alongside the digital-cinema pipeline.", "React · Java/Spring Boot"),
            ("ITV integration (Pixelogic Media)", "Automated the intake of content packages and their updates from ITV, the UK broadcaster, with Pact contract tests.", "Java/Spring Boot · RabbitMQ · Pact"),
            ("Blu-ray authoring tools (Pixelogic Media)", "Built and optimized the tools that author Blu-ray disc menus and set up each disc’s lifecycle, for FOX, Disney, Sony Pictures, Universal, Paramount, Lionsgate and Warner Bros.", "Java · C#"),
            ("Minly: personalized videos, live concerts, courses", "Built Video Shoutouts (personalized celebrity videos, Minly’s core product) and Minly Learn (MasterClass-style courses), and delivered the web front-end of Minly Live, watched by about 60,000 fans; set up the live broadcast of its first concert in multiple cinemas across Saudi Arabia.", "Web · mobile · real-time"),
        ],
        "stack": ["Media supply chain", "Localization & dubbing workflows", "Digital cinema (DCP)", "Blu-ray authoring", "Video platforms", "Java / Spring Boot", "RabbitMQ", "PostgreSQL", "React", "Pact"],
        "related": ["nodejs-nestjs-developer", "react-nextjs-developer", "erp-business-software-developer"],
    },
    {
        "slug": "erp-business-software-developer",
        "nav": "ERP & business software",
        "title": "ERP & Business Software Developer",
        "h1": "ERP & business software developer",
        "desc": "Bassam Zakaria builds business software: Mezan, an Arabic-first accounting ERP sold to CYAG; Flow, the base of the SDLC platform that replaced Jira; admin panels, CMS and Salesforce CRM.",
        "lead": "I’m Bassam Zakaria, a senior engineer who likes building the software businesses run on. I built Mezan, an Arabic-first accounting and ERP system that was sold to CYAG, and Flow, the tool that became the base of Minly’s SDLC platform, which replaced Jira and ClickUp.",
        "what": [
            "ERP and accounting systems for small businesses, online and offline.",
            "Internal tools: project and delivery tracking, operations systems, admin panels.",
            "CMS and admin panels that let non-developers run the product.",
            "CRM integration, including Salesforce.",
            "Working directly with clients to turn their needs into clear requirements.",
        ],
        "work": [
            ("Mezan ERP (side project, sold to CYAG)", "Arabic-first accounting and ERP for small Egyptian trading, retail and light-manufacturing businesses. One TypeScript codebase runs as a cloud web app and a fully offline Electron desktop app, with several tills on one shop network. Built with Claude Code agents for planning, coding, review and testing.", "TypeScript · Electron · Hono · Drizzle · SQLite"),
            ("Flow (Minly)", "I started and single-handedly built a configurable SDLC tool where each team defines its own lifecycle, with an MCP server for AI agents. The whole team adopted it as the base of Minly’s SDLC platform, which replaced Jira and ClickUp.", "TypeScript · MCP · AI agents"),
            ("Admin panels and CMS (Minly)", "The Olympus admin panel and section-based headless CMS; the CMS and back-end of Nawy Shares, Egypt’s first fractional real-estate investment app; and the admin panel used to launch Kenzz TV.", "NestJS · Next.js · headless CMS"),
            ("Salesforce CRM integration (Minly)", "Olympus uses Salesforce as its CRM; I led an audit of the platform’s caching, including how Salesforce changes reach the back-end.", "Salesforce · NestJS · Redis"),
            ("Operation Manager (Pixelogic Media)", "The operations system that ran a localization company’s whole media lifecycle for project managers and translators.", "React · Java/Spring Boot · PostgreSQL"),
        ],
        "stack": ["ERP", "Accounting software", "Internal tools", "Admin panels", "Headless CMS", "Salesforce CRM integration", "TypeScript", "Electron", "Hono", "Drizzle ORM", "SQLite", "PostgreSQL", "NestJS", "Next.js"],
        "related": ["nodejs-nestjs-developer", "real-estate-software-engineer", "react-nextjs-developer"],
        "links": [("Mezan ERP (live)", "https://mezan.cyag.net/")],
    },
    {
        "slug": "real-estate-software-engineer",
        "nav": "Real-estate software",
        "title": "Real-Estate (Proptech) Software Engineer",
        "h1": "Real-estate (proptech) software engineer",
        "desc": "Bassam Zakaria leads the website squad on Olympus, a white-label real-estate platform for Grova, Noor Khuzam and ORA Developers (Next.js, NestJS, Salesforce).",
        "lead": "I’m Bassam Zakaria. I lead the website squad on Olympus, a white-label real-estate platform that gives property developers in Egypt and Saudi Arabia their own branded website and app, and I work directly with each client’s team.",
        "what": [
            "Branded websites and apps for property developers from one shared codebase.",
            "Pages that client admins can change themselves, with no release.",
            "CRM integration with Salesforce.",
            "Residents’ apps: gate entry, guests and payments.",
            "Arabic and English, with right-to-left support.",
        ],
        "work": [
            ("Olympus (Minly)", "One platform for Grova, Noor Khuzam and ORA Developers: an Nx monorepo of branded Next.js front-ends over a shared NestJS back-end, with Salesforce as the CRM. I lead the website squad and work directly with each client to understand their real problems and improve their workflow.", "Next.js · NestJS · Nx · Salesforce · AWS"),
            ("Backend-driven website (Minly)", "Pages are built from sections configured in the admin panel, so a client can redesign a page without a release.", "Next.js · headless CMS"),
            ("ORA Developers residents app (Minly)", "Mobile-squad member on the React Native app for gate entry, guests and payments; mentored the engineer who cut its startup from 10 seconds to under 1 second.", "React Native"),
            ("Nawy Shares (Minly, sister company)", "Helped build Egypt’s first fractional real-estate investment app, mainly the CMS and back-end.", "CMS · back-end"),
        ],
        "stack": ["Proptech", "White-label / multi-tenant", "Next.js", "NestJS", "Nx monorepo", "Salesforce CRM", "React Native", "Headless CMS", "AWS", "Arabic/RTL"],
        "related": ["react-nextjs-developer", "erp-business-software-developer", "react-native-mobile-developer"],
    },
]

BY_SLUG = {p["slug"]: p for p in PAGES}
e = html.escape


def ld(page):
    url = f"{SITE}/{page['slug']}/"
    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebPage", "@id": url, "url": url, "name": page["title"],
                "description": page["desc"], "dateModified": UPDATED, "inLanguage": "en",
                "about": {"@id": f"{SITE}/#person"}, "isPartOf": {"@type": "WebSite", "url": f"{SITE}/", "name": NAME},
            },
            {
                "@type": "Person", "@id": f"{SITE}/#person", "name": NAME, "alternateName": "بسام زكريا",
                "jobTitle": "Senior Software Engineer & Squad Lead", "url": f"{SITE}/",
                "image": f"{SITE}/assets/bassam.jpg", "email": f"mailto:{EMAIL}",
                "address": {"@type": "PostalAddress", "addressLocality": "Cairo", "addressCountry": "EG"},
                "knowsAbout": page["stack"], "sameAs": [LINKEDIN, GITHUB],
            },
            {
                "@type": "BreadcrumbList", "itemListElement": [
                    {"@type": "ListItem", "position": 1, "name": NAME, "item": f"{SITE}/"},
                    {"@type": "ListItem", "position": 2, "name": page["h1"], "item": url},
                ],
            },
        ],
    }


def render(page):
    url = f"{SITE}/{page['slug']}/"
    title = f"{page['title']} | {NAME}"
    nav = "".join(
        f'<a href="/{p["slug"]}/"{" aria-current=\"page\"" if p is page else ""}>{e(p["nav"])}</a>' for p in PAGES)
    what = "".join(f"<li>{e(x)}</li>" for x in page["what"])
    work = "".join(
        f'<div class="item"><h3>{e(h)}</h3><p>{e(t)}</p><p class="stack">{e(s)}</p></div>'
        for h, t, s in page["work"])
    stack = "".join(f"<li>{e(s)}</li>" for s in page["stack"])
    extra = "".join(f'<a class="btn" href="{e(u)}" rel="noopener">{e(l)}</a>' for l, u in page.get("links", []))
    related = "".join(
        f'<a class="rel" href="/{s}/"><b>{e(BY_SLUG[s]["h1"])}</b><span>{e(BY_SLUG[s]["desc"])}</span></a>'
        for s in page["related"])
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(page['desc'])}">
<link rel="canonical" href="{url}">
<meta name="author" content="{NAME}">
<meta property="og:type" content="profile">
<meta property="og:site_name" content="{NAME}">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(page['desc'])}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}/assets/bassam.jpg">
<meta property="og:image:alt" content="Portrait of {NAME}">
<meta name="twitter:card" content="summary">
<meta name="theme-color" content="#13203A">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-48.png" sizes="48x48" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="/assets/page.css?v=2">
<script type="application/ld+json">
{json.dumps(ld(page), ensure_ascii=False, indent=1)}
</script>
<script src="../assets/analytics.js?v=1" defer></script>
</head>
<body>
<header class="top"><div class="wrap">
  <a class="brand" href="/"><img src="/favicon.svg" alt="" width="28" height="28"><span>{NAME}</span></a>
  <a class="btn small" href="/">Full portfolio</a>
</div></header>
<nav class="skills-nav wrap" aria-label="Skill pages">{nav}</nav>
<main class="wrap"><article>
  <p class="crumbs"><a href="/">{NAME}</a> › {e(page['h1'])}</p>
  <div class="intro">
    <img class="photo" src="/assets/bassam.jpg" alt="Portrait of {NAME}" width="120" height="120">
    <div>
      <h1>{e(page['h1'])}</h1>
      <p class="lead">{e(page['lead'])}</p>
    </div>
  </div>
  <p class="open"><b>Available:</b> {e(OPEN_TO)}</p>
  <div class="ctas">
    <a class="btn primary" href="mailto:{EMAIL}">Email me</a>
    <a class="btn" href="{BOOK}" rel="noopener">Book a call</a>
    <a class="btn" href="{CV}">Download CV (PDF)</a>
    <a class="btn" href="{LINKEDIN}" rel="noopener">LinkedIn</a>
    <a class="btn" href="{GITHUB}" rel="noopener">GitHub</a>
    {extra}
  </div>

  <section>
    <h2>What I build</h2>
    <ul class="what">{what}</ul>
  </section>

  <section>
    <h2>Selected work</h2>
    <div class="items">{work}</div>
  </section>

  <section>
    <h2>Tools and skills</h2>
    <ul class="tags">{stack}</ul>
  </section>

  <section>
    <h2>See more</h2>
    <div class="rels">{related}
      <a class="rel" href="/"><b>Full portfolio</b><span>Every company and project, infrastructure designs, and recruiter, engineer and game views.</span></a>
    </div>
  </section>
</article></main>
<footer class="foot"><div class="wrap">© {NAME} · Cairo, Egypt · <a href="mailto:{EMAIL}">{EMAIL}</a></div></footer>
</body>
</html>
"""


def main():
    for page in PAGES:
        out = ROOT / page["slug"] / "index.html"
        out.parent.mkdir(exist_ok=True)
        out.write_text(render(page), encoding="utf-8")
        print("wrote", out.relative_to(ROOT))


if __name__ == "__main__":
    main()
