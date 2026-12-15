# TeamUp — Assignment 2

TeamUp is a student group project planner. This Express version serves the project overview, introduces the team and saves contact messages locally. The board on the home page shows sample data.

## Run locally

Install Node.js 18 or newer with npm. Extract the ZIP, open a terminal in the folder containing package.json and run

```sh
npm ci
npm start
```

Open http://localhost:3000 and stop the server with Ctrl+C. Use `npm run dev` for automatic restarts during development. The PORT environment variable overrides port 3000.

## Project structure

```text
app.js                  Express setup and startup
routes/index.js         HTTP methods and paths
controllers/pages.js    HTML pages, search, item and 404 handlers
controllers/contact.js  Form validation and file storage
middleware/logger.js    Request method and URL logging
public/style.css        Shared styles
views/                  index.html, about.html, contact.html, 404.html
data/messages.json      Private array of saved messages
package.json            Scripts and dependencies
package-lock.json       Locked dependency versions
README.md               Setup and demonstration guide
```

## Routes

| Method | Path | Expected result |
| --- | --- | --- |
| GET | / | 200 home page |
| GET | /about | 200 team and project overview |
| GET | /contact | 200 contact form and team details |
| POST | /contact | 303 redirect to /contact#sent after saving, 400 for missing or blank fields, 500 for storage errors |
| GET | /search?q=teams | 200 text showing teams, 400 for missing or blank q |
| GET | /item/42 | 200 text showing the id from /item/:id |
| GET | /style.css | 200 CSS from public |
| Any | Unknown path | 404 HTML page |

## Defense walkthrough

1. Open /style.css and check the terminal. The logger runs before express.static so even stylesheet requests appear. Calling next() passes control to the next middleware.
2. Compare /search?q=teams with /item/42. The first reads req.query.q after the question mark. The second reads req.params.id from the URL path. Try /search without q for a 400.
3. Submit two messages through /contact. express.urlencoded parses the form into req.body. The controller reads the array, appends one entry and replaces the file using a temporary file. Check both entries after restarting. The 303 redirects the browser to a GET so refreshing does not repeat the POST.
4. In Postman send POST /contact with Body set to x-www-form-urlencoded. Include name and email but omit message. Expect 400 and no change to the file. This bypasses the browser's required fields.
5. Visit /data/messages.json. Only public files are served, so the final app.use handler returns the custom 404 page.

Storage is designed for a small, single-process classroom demo. Synchronous file operations pause other requests during each save. Use sample contact details for testing.

## Team contributions — IT-2506

The first column of work records Assignment 1 contributions. The Assignment 2 split is proposed for team review and defense.

| Member | Assignment 1 | Proposed Assignment 2 responsibility |
| --- | --- | --- |
| Aslanuly Ulanbek | HTTP server and package setup | Express setup, router and logger |
| Shatha Jawas | HTML and CSS | Contact form, navigation and static styles |
| Amirlan Kabdyrakym | File handling and README | Controllers, JSON storage, validation and documentation |

## AI use

OpenAI Codex helped migrate the Node.js project to Express, implement the form and controllers, write the README and test the routes. Each member should review the implementation and practice the walkthrough before the individual defense.
