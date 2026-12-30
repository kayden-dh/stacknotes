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
- An animated picture scene you step through
- An "i" button on acronyms and jargon (full name + short explanation)
- A key takeaway, and how it shows up on AWS or in real life
- A quick question to check understanding

Every module ends with a five-question review that also brings back an older lesson. The Databases course has SQL practice that runs a real database in your browser.

Progress is saved in your browser (no account needed).

## Project structure

```
stacknotes/
├── index.html               # library home page
├── pictures.js              # shared picture set and scene drawing
├── lib/                     # sql.js (SQLite in the browser)
├── system-design/index.html
├── databases/index.html
└── cybersecurity/index.html
```

Each course page holds its lessons as data at the top of the script. There is no build step.

## Run it locally

Start a small web server in this folder, for example `python3 -m http.server`, and open the address it prints. Lessons also work if you open `index.html` directly, but the SQL practice needs the server.
