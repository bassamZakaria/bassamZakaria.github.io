# bassamzakaria.github.io

Personal portfolio of Bassam Zakaria, served by GitHub Pages at https://bassamzakaria.github.io.

One static `index.html`: no framework, no build step. English and Arabic (`?lang=ar`).

## Edit content

All content lives in the `<script>` block of `index.html`:

- `STOPS`: the career journey, newest first. To add a job, insert an item right after the `Kind.NEXT` stop and change the previous `Kind.NOW` stop to `Kind.DONE`. Optional `video: 'assets/clip.mp4'` shows a clip on a stop.
- `PROJECTS`: project rows. `repo` links to `github.com/bassamZakaria/<repo>`; `private: true` shows a write-up only.
- `SKILLS`, `QA` (the "Ask me about my work" answers; `group` is a `Group` member, `target` is the element id the page scrolls to), `UI` (all labels).

Every text field has `en` and `ar`.

## Run locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

## CVs

`cv/short.html` (1 page) and `cv/long.html` (2 pages) are the CV sources; both use `cv/cv.css`. After editing, re-export the PDFs:

```sh
cd cv
C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
"$C" --headless=new --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf="$PWD/Bassam_Zakaria_Senior_Software_Engineer_CV.pdf" "file://$PWD/short.html"
"$C" --headless=new --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf="$PWD/Bassam_Zakaria_Senior_Software_Engineer_CV_Detailed.pdf" "file://$PWD/long.html"
```
