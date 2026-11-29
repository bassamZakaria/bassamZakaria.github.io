# bassamzakaria.github.io

Personal portfolio of Bassam Zakaria, served by GitHub Pages at https://bassamzakaria.github.io.

One static `index.html`: no framework, no build step. English and Arabic (`?lang=ar`).

## Edit content

All content lives in the `<script>` block of `index.html`:

- `STOPS`: the career journey, newest first. To add a job, insert an item right after the `Kind.NEXT` stop and change the previous `Kind.NOW` stop to `Kind.DONE`. Optional `video: 'assets/clip.mp4'` shows a clip on a stop.
- `PROJECTS`: project rows. `repo` links to `github.com/bassamZakaria/<repo>`; `private: true` shows a write-up only.
- `SKILLS`, `QA` (the "Ask me" answers; `target` is the element id the page scrolls to), `UI` (all labels).

Every text field has `en` and `ar`.

## Run locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.
