# bassamzakaria.github.io

Personal portfolio of Bassam Zakaria: **https://bassamzakaria.vercel.app** (Vercel, the main address). GitHub Pages still serves a copy at https://bassamzakaria.github.io, which points search engines to Vercel. Every push to `main` deploys to both (Vercel through its GitHub integration).

Static files, no framework and no build step. English and Arabic (`?lang=ar`), and three views of the same content:

- **Recruiter** (default): a short hero with photo and a one-line timeline of every company, then each company with its top projects beside a sticky side timeline on wide screens (no shipping theme); the rest open with "Show more".
- **Engineer** (`?view=engineer`): the career as pull requests, commits, CI checks and a `package.json`.
- **Story** (`?view=story`; old `?view=game` links land here): the career as a full-screen slideshow, always dark. One chapter per company (oldest first), project tiles that open a details sheet, a chapter scrubber, optional autoplay, arrow keys and swipe (flipped in Arabic), `#s-<slide>` deep links, and an arcade slide with two mini-games based on real projects (Chat Guard for the bilingual AI chat moderation, Delivery Rush for the Hollywood delivery system).

## Files

- `index.html`: page shell (bump the `?v=` number on the asset links after each change, so browsers fetch the new files), meta tags, structured data (JSON-LD) and a plain-text profile that the script replaces.
- `robots.txt`, `sitemap.xml`, `llms.txt`: for search engines and AI tools. `favicon.svg` (BZ monogram source), `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `site.webmanifest`: site icons.
- `assets/data.js`: all content. Edit here.
- `assets/app.js`: rendering, the recruiter and engineer views, animations and the "Ask me about my work" panel.
- `assets/story.js`: the story view (slides, player controls, details sheet).
- `assets/arcade.js`: the two arcade mini-games shown on the story view's arcade slide.
- `assets/analytics.js`: visit analytics (see [Analytics](#analytics-how-i-measure-this-site)).
- `assets/style.css`: styles for all three views; recruiter and engineer in light and dark themes, story always dark.

## Edit content

Everything lives in `assets/data.js`. Every text field has `en` and `ar`.

- `COMPANIES`: newest first. Each has an `about` intro, `featured` (project ids the recruiter view shows before "Show more"), `links`, the engineer-view `checks` and `comments`, and `projects`. Each project has `cats` (filter chips), `tagline`, `impact`, `role`, `points`, `stack`, optional `links`, and a `commit` message and `sha` for the engineer view. `flow: true` adds the moderation flow diagram. `groups` (with a `WorkGroup` `group` on each project) splits a company's projects under subheadings, as Minly does; groups that share a `part` (like `SOFTWARE_HOUSE`) are nested under one heading.
- `SIDE`: projects outside work. `group` (a `SideGroup` member, required) picks the subheading from `SIDE_GROUPS` (Side, Showcase, Fun). The recruiter view shows the Side group and puts the rest behind "Show more". `repo` links to `github.com/bassamZakaria/<repo>`; `live` adds a live-site link; `private: true` shows a note instead of a code link.
- `assets/bassam.jpg`: the recruiter hero photo, the engineer-view avatar and the story title slide.
- `ABOUT`: the "Hi, I'm Bassam" intro under the hero (paragraphs, quick facts, "How I work" cards). `LIFE`: the "Off the clock" hobbies section above Contact. The recruiter view shows only the second paragraph and skips `LIFE`; the engineer and story views show everything.
- `STATS` (`brief: true` marks the 3 the recruiter hero shows), `SKILLS`, `QA` (the "Ask me" answers; `target` is the element id to scroll to: `co-<company>` or `p-<project>`).
- To add a job: add it at the top of `COMPANIES` with `kind: Kind.NOW`, and change the previous one to `Kind.DONE`, and give it `featured: [...]` (project ids the recruiter view shows before "Show more"; if only one would be left hidden, all are shown).
- `ABOUT.facts` with `inHero: true` are left out of the recruiter Quick facts because the hero already says them.

## Run locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000 (or `?view=engineer`, `?view=story`, `?lang=ar`).

## CVs

`cv/short.html` is the 1-page CV source and uses `cv/cv.css`. After editing, re-export the PDF and check it is still one page:

```sh
cd cv
C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
"$C" --headless=new --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf="$PWD/Bassam_Zakaria.pdf" "file://$PWD/short.html"
```

## Analytics: how I measure this site

I treat this portfolio like any product I ship: if I can't see how people use it, I can't make it better. So it's measured, with the same care I'd want from a site I visit.

**What I want to know**

- **Is anyone visiting, and when?** Visits per day and hour, reported in Cairo time.
- **Where did they come from?** Every visit gets a `came_from` value: `cv`, `linkedin`, `github`, `search`, `ai` (ChatGPT, Perplexity, Claude, Gemini and similar), `email`, another site's name, or `direct`.
- **Which source leads to real interest?** Page views alone don't tell me much, so I also track the actions that matter: CV downloads, email clicks, LinkedIn and GitHub clicks, and arcade plays. That shows which source sends people who actually engage.
- **Only real visits.** Bots, AI agents and automated browsers send nothing to Analytics; a visit is counted only once it behaves like a person (below).

**How sources are attributed**

Links I control carry a `utm_source` tag, so their visits are labelled even when the browser hides where they came from: the portfolio link in the CV PDF (`utm_source=cv`, campaign `cv-short`) and every link on my GitHub profile (`utm_source=github`). For a job application I can send a link of its own, like `?utm_source=company-name`, and see when someone from that application opens it. Everything else falls back to the referring site.

**How real visits are told apart from bots**

1. Crawlers and AI tools that name themselves (GPTBot, ChatGPT, Claude, Perplexity and others), other bots and scripts, and browsers that show signs of remote control (`navigator.webdriver`, headless browsers) are never sent to Analytics.
2. Everyone else is counted (page view, `visitor_type: human`) only on their first real interaction, and Google's script loads only then: an actual pointer movement, a tap, a key press or a mouse-wheel scroll. A `human_check` event records how many seconds that took. Browsers also fire a pointer event when the page changes under a resting cursor; it has no movement, so it doesn't count.

**Privacy by design**

- No ads, no Google signals, no advertising storage: ad consent is denied for everyone.
- Visitors in the EU, EEA, UK and Switzerland aren't counted by default. A small Accept/Decline bar (in Arabic on the Arabic page) asks first, and the choice is remembered.
- Nothing identifies a person: no names, emails, fingerprinting or IP-to-company lookups. A website can't see a visitor's other tabs or history, and I don't try to work around that.
- My own visits don't count: opening any page once with `?me=1` turns tracking off in that browser (`?me=0` turns it back on).

**Known limits**

- An AI agent driving a normal browser can look like a person, so `human` means "behaved like a person", not proof.
- Crawlers that don't run JavaScript (Googlebot, GPTBot) never reach Analytics. Google's crawling shows up in Search Console instead. GitHub Pages keeps no server logs; a custom domain behind a CDN would add those.

**Setup**

`assets/analytics.js` loads Google Analytics 4 (ID `G-HV3TK151Q0`, reporting in Egypt time) on the home page and the skill pages. Events: `page_view`, `file_download` (CV PDFs), `click` (outbound links), `email_click`, `human_check` (one per real visit), `arcade_play`, `section_view` (`section`: each section or company, once per visit), `show_more`, `timeline_jump` (`company`, `where`: top or side), `project_details` (`project`), `video_play` (`video`), `view_switch`, `language_switch` and `book_call_click`. Every event except the automatic `page_view` carries `came_from`, `visitor_type`, `view` and `lang` (GA drops custom params given to `set`/`config`), so split visits by source with `human_check`. `came_from` and `visitor_type` are registered as custom dimensions; register `section`, `company`, `project` and `video` too to see them in reports. Nothing is sent from `localhost`.
