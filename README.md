# bassamzakaria.github.io

Personal portfolio of Bassam Zakaria, served by GitHub Pages at https://bassamzakaria.github.io.

Static files, no framework and no build step. English and Arabic (`?lang=ar`), and three views of the same content:

- **Recruiter** (default): the career as a shipment route, company intros and project cards.
- **Engineer** (`?view=engineer`): the career as pull requests, commits, CI checks and a `package.json`.
- **Game** (`?view=game`): just for fun. The career as a walkable world map with quests, XP and levels, an arcade with two mini-games based on real projects (Chat Guard for the bilingual AI chat moderation, Delivery Rush for the Hollywood delivery system), a four-round boss fight with questions about my work, sound effects (off by default) and one secret.

## Files

- `index.html`: page shell (bump the `?v=` number on the asset links after each change, so browsers fetch the new files), meta tags, structured data (JSON-LD) and a plain-text profile that the script replaces.
- `robots.txt`, `sitemap.xml`, `llms.txt`, `favicon.svg`: for search engines and AI tools.
- `assets/data.js`: all content. Edit here.
- `assets/app.js`: rendering, the recruiter and engineer views, animations and the "Ask me about my work" panel.
- `assets/game.js`: the game view.
- `assets/style.css`: styles for all three views, in light and dark themes.

## Skill pages

`react-nextjs-developer/`, `nodejs-nestjs-developer/`, `react-native-mobile-developer/`, `media-entertainment-software-engineer/`, `erp-business-software-developer/` and `real-estate-software-engineer/` are plain HTML pages for search engines, styled by `assets/page.css`. They're generated: edit `tools/pages.py`, run `python3 tools/pages.py`, and add any new page to `sitemap.xml` and `HIRE_LINKS` in `assets/data.js`.

## Edit content

Everything lives in `assets/data.js`. Every text field has `en` and `ar`.

- `COMPANIES`: newest first. Each has an `about` intro, `links`, the engineer-view `checks` and `comments`, and `projects`. Each project has `cats` (filter chips), `tagline`, `impact`, `role`, `points`, `stack`, optional `links`, and a `commit` message and `sha` for the engineer view. `flow: true` adds the moderation flow diagram. `featured` lists the projects shown before "Show all".
- `SIDE`: side projects. `repo` links to `github.com/bassamZakaria/<repo>`; `private: true` shows a note instead of a code link.
- `INFRA` and `INFRA_NOTE`: the Infrastructure section. Each system has `nodes` (id, column, row, kind, title, subtitle), `edges` (with optional `via` waypoints, `dash`, `learn`, `label`), `flow` (the animated packet's path), `lanes`, `part` (what was mine) and `mine: true` for my own systems.
- `assets/bassam.jpg`: the photo on the shipping label and the engineer-view avatar.
- `ABOUT`: the "Hi, I'm Bassam" intro under the hero (paragraphs, quick facts, "How I work" cards). `LIFE`: the "Off the clock" hobbies section above Contact. Both show in every view.
- `GAMIFY`: the "Why I love gamification" section (shown in every view).
- `STATS`, `SKILLS`, `QA` (the "Ask me" answers; `target` is the element id to scroll to: `co-<company>` or `p-<project>`).
- To add a job: add it at the top of `COMPANIES` with `kind: Kind.NOW`, and change the previous one to `Kind.DONE`.

## Run locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000 (or `?view=engineer`, `?lang=ar`).

## CVs

`cv/short.html` (1 page) and `cv/long.html` (2 pages) are the CV sources; both use `cv/cv.css`. After editing, re-export the PDFs and check the short one is still one page:

```sh
cd cv
C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
"$C" --headless=new --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf="$PWD/Bassam_Zakaria.pdf" "file://$PWD/short.html"
"$C" --headless=new --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf="$PWD/Bassam_Zakaria_Detailed.pdf" "file://$PWD/long.html"
```

## Analytics

Google Analytics 4 (`assets/analytics.js`, ID `G-HV3TK151Q0`, reports in Egypt time) counts visits, CV downloads, outbound and email clicks, and arcade plays. No ads or Google signals. Visitors in the EU, EEA, UK and Switzerland see a small Accept/Decline bar and are only counted if they accept. Each visit also records `came_from` (cv, linkedin, github, search, ai, email, another site or direct; CV PDFs and the GitHub profile tag their links with `utm_source`) and `visitor_type` (ai_agent, bot, automated, unverified, or human after a real mouse, touch or key interaction). Open any page once with `?me=1` to stop counting your own visits in that browser (`?me=0` undoes it).
