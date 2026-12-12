# TeamUp

**Student Collaboration and Group Project Management Platform**

*Work together. Stay organized. Achieve more.*

TeamUp is a web-based platform that helps university students organize and manage their group academic projects. Students will be able to create projects, form teams, assign tasks, track deadlines, monitor progress, share files and discuss tasks in comments. Team contribution analytics will make collaborative work more transparent.

This repository contains **Assignment 1** of the course *Web Technologies 2 (Back End)*, Astana IT University: an information website served by a server written with **built-in Node.js modules only** (`http`, `fs`, `path`). No Express and no external dependencies.

## Team members

| # | Full name | Email | Group | Main files |
|---|-----------|-------|------|------------|
| 1 | Aslanuly Ulanbek | 253613@astanait.edu.kz | IT-2506 | `server.js`, `package.json`, `.gitignore` |
| 2 | Shatha Jawas | 255858@astanait.edu.kz | IT-2506 | `views/*.html`, `public/style.css` |
| 3 | Amirlan Kabdyrakym | 255813@astanait.edu.kz | IT-2506 | `fileHandler.js`, `README.md` |

## Project structure

```
TeamUp/
├── public/
│   └── style.css        # shared styles for all pages
├── views/
│   ├── index.html       # Home
│   ├── about.html       # About
│   ├── contact.html     # Contact
│   └── 404.html         # Not found page
├── server.js            # HTTP server, routing, status codes, logging
├── fileHandler.js       # reads files with fs.readFile, sets Content-Type
├── package.json
├── README.md
└── .gitignore
```

## Installation and running

Requirements: [Node.js](https://nodejs.org/) 18 or newer. No `npm install` is needed because the project has no dependencies.

```bash
git clone https://github.com/amirlankabdr/Backend.git
cd Backend
npm start            # or: node server.js
```

Open http://localhost:3000 in the browser. Every request is logged in the terminal, for example:

```
[2026-12-11T15:30:00.000Z] GET /about
```

To use another port: `PORT=4000 npm start`.

## Routes

| Method | URL | Response | Status |
|--------|-----|----------|--------|
| GET | `/` | Home page: project name, description, team, planned features | 200 |
| GET | `/about` | Information about the team and the project | 200 |
| GET | `/contact` | Team contacts: emails and GitHub links | 200 |
| GET | `/style.css` | Shared stylesheet (`text/css`) | 200 |
| GET | any other URL | 404 page | 404 |
| POST / PUT / DELETE … | `/`, `/about`, `/contact`, `/style.css` | `405 Method Not Allowed` | 405 |
| any | a page whose file cannot be read | `500 Internal Server Error` | 500 |

HTML is sent with `Content-Type: text/html; charset=utf-8`, CSS with `Content-Type: text/css; charset=utf-8`.

## Testing

Routes were tested with `curl` (they can also be tested in the browser or Postman):

```bash
curl -i http://localhost:3000/            # 200, text/html
curl -i http://localhost:3000/about       # 200, text/html
curl -i http://localhost:3000/contact     # 200, text/html
curl -i http://localhost:3000/style.css   # 200, text/css
curl -i http://localhost:3000/unknown     # 404, text/html (404 page)
curl -i -X POST http://localhost:3000/about   # 405
```

To check the 500 error, temporarily rename `views/about.html` and open `/about`.

## Use of AI tools

We used an AI assistant while working on this assignment. It helped us plan the project, and it generated a first version of the code and of this README. Every team member reviewed, ran and tested the code, adapted it to our project, and understant how each part works. 

