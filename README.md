# Stack Notes

**Live site: [kayden-dh.github.io/stacknotes](https://kayden-dh.github.io/stacknotes/)**

Free, visual notes that explain how software works, one step at a time. Each lesson is a live diagram: click **Next** to watch requests move between parts of a system, read one simple idea per step, then check yourself with a short question.

## Courses

| Track | Course | Address | Status |
|---|---|---|---|
| How systems work | System Design | `/system-design` | Level 1: 24 lessons · Level 2: 19 lessons |
| How systems work | Databases | `/databases` | 18 lessons |
| How systems work | Cloud on AWS | `/cloud-aws` | Coming soon |
| How systems work | Data Pipelines | `/data-pipelines` | Coming soon |
| Security | Cybersecurity | `/cybersecurity` | Level 1, first module: 5 lessons |

## What's in each lesson

- An everyday comparison to anchor the idea
- A step-by-step animated diagram
- An "i" button on acronyms and jargon (full name + short explanation)
- A key takeaway and the matching AWS service
- A quick question to check understanding

Progress is saved in your browser (no account needed).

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
