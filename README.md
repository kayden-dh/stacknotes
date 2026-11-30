# Stack Notes

**Live site: [kayden-dh.github.io/stacknotes](https://kayden-dh.github.io/stacknotes/)**

Free, visual notes that explain how software works, one step at a time. Each lesson is a live diagram: click **Next** to watch requests move between parts of a system, read one simple idea per step, then check yourself with a short question.

## Courses

| Course | Address | Status |
|---|---|---|
| System Design | `/system-design` | Level 1: 24 lessons · Level 2: 19 lessons |
| Databases | `/databases` | 18 lessons |
| Cloud on AWS | `/cloud-aws` | Coming soon |
| Code Basics | `/code-basics` | Coming soon |
| Python | `/python` | Coming soon |
| Data Pipelines | `/data-pipelines` | Coming soon |

## What's in each lesson

- An everyday comparison to anchor the idea
- A step-by-step animated diagram
- An "i" button on acronyms and jargon (full name + short explanation)
- A key takeaway and the matching AWS service
- A quick question to check understanding

Progress is saved in your browser (no account needed).

## How it's built

- Plain HTML, CSS and JavaScript, with no framework and no build step
- Each lesson is stored as data (parts, steps, quiz), and one engine draws every diagram from it as SVG
- Progress is saved in the browser with `localStorage`
- Hosted for free on GitHub Pages

## Project structure

```
stacknotes/
├── index.html               # library home page
├── system-design/
│   └── index.html           # course: lessons are data at the top of the script
└── databases/
    └── index.html
```

Each course is a single self-contained HTML file with no build step and no dependencies apart from Google Fonts.

## Run it locally

Open `index.html` in a browser. That's it.

## Deploy with GitHub Pages

1. Push this folder to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then save.
4. After a minute the site is live at `https://<your-username>.github.io/<repo-name>/`.

## Credits

Inspired by the step-through format of [designedtoscale.app](https://designedtoscale.app/). Lessons, code and design are original, built with AI assistance.
