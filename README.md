# TeamUp — Assignment 3

TeamUp is a student group project planner. This version adds a JSON API for projects and tasks stored in PostgreSQL. The pages from Assignment 2 still work. The board on the home page shows sample data and is not connected to the API yet.

## Database setup

You need Node.js 18 or newer and PostgreSQL.

1. Create an empty database.

   ```sh
   createdb -U postgres teamup
   ```

   You can also run `CREATE DATABASE teamup;` in psql or pgAdmin.
2. Copy the example settings with `cp .env.example .env` (Windows: `copy .env.example .env`).
3. Open `.env` and replace USER and PASSWORD with your PostgreSQL login. If the password contains characters such as `@`, `:`, `/` or `#`, write them in URL-encoded form, for example `%40` for `@`.

The `.env` file is ignored by Git and must not be submitted.

## Run locally

```sh
npm ci
npm start
```

Open http://localhost:3000 and stop the server with Ctrl+C. On startup the server runs `db/schema.sql`, which creates the tables and adds sample rows to empty tables. If the database is unreachable, the server prints the reason and stops.

## Tables

![ER diagram](docs/er-diagram.png)

One project has many tasks. `tasks.project_id` is a foreign key to `projects.id`. Deleting a project row also deletes its tasks.

| Table | Column | Type | Rules |
| --- | --- | --- | --- |
| projects | id | SERIAL | primary key |
| projects | name | VARCHAR(100) | required, unique |
| projects | course | VARCHAR(100) | required |
| projects | deadline | DATE | required |
| tasks | id | SERIAL | primary key |
| tasks | title | VARCHAR(150) | required |
| tasks | assignee | VARCHAR(100) | required |
| tasks | status | VARCHAR(20) | required, one of todo, in_progress, done |
| tasks | due_date | DATE | optional |
| tasks | project_id | INTEGER | required, foreign key to projects.id |

## API routes

| Method | Path | Success | Errors |
| --- | --- | --- | --- |
| GET | /api/tasks | 200 all tasks sorted by id with project_name (JOIN) | 500 |
| GET | /api/tasks/:id | 200 one task | 400, 404, 500 |
| POST | /api/tasks | 201 created task | 400, 500 |
| PUT | /api/tasks/:id | 200 updated task | 400, 404, 500 |
| DELETE | /api/tasks/:id | 200 confirmation | 400, 404, 500 |
| GET | /api/projects | 200 all projects | 500 |
| GET | /api/info | 200 name, team and version | |
| GET | /api/external | 200 next public holidays | 502 |

POST and PUT take the same JSON body. PUT replaces the whole task, so leaving out `due_date` clears it.

```json
{
  "title": "Test the API",
  "assignee": "Shatha Jawas",
  "status": "todo",
  "due_date": "2027-01-20",
  "project_id": 1
}
```

Every API error has the form `{ "error": "..." }`. Unknown `/api/...` paths return a JSON 404. Other unknown paths return the HTML 404 page.

## External API

`/api/external` requests the public holidays of Kazakhstan from [Nager.Date](https://nagerholidays.com/api), which needs no key. It returns the date and name of the next five so a team can avoid deadlines on days off. If the service fails or does not answer in 5 seconds, the response is 502.

To show the 502, remove the `#` before `HOLIDAYS_API_URL` in `.env` and restart the server. To show a 500, stop PostgreSQL while the server is running and open `/api/tasks`.

## Postman

Import `postman_collection.json` and run the whole collection in order. The POST request saves the new task id, and the later GET, PUT and DELETE requests use it. The collection includes invalid id, missing fields, invalid JSON, not found and unknown route cases. Change the `baseUrl` variable if you use another port.

## Project structure

```text
app.js                     Express setup and startup
routes/index.js            Page routes
routes/api.js              API routes
controllers/tasks.js       Task validation and CRUD queries
controllers/projects.js    List of projects
controllers/info.js        Project information
controllers/external.js    Request to the holiday API
controllers/pages.js       HTML pages, search, item and 404 handlers
controllers/contact.js     Form validation and file storage
middleware/logger.js       Request method and URL logging
middleware/apiErrors.js    JSON 404 and JSON error handler
db/index.js                Connection pool and table creation
db/schema.sql              Tables and sample data
docs/er-diagram.png        ER diagram
data/messages.json         Private array of contact messages
public/, views/            Styles and HTML pages
.env.example               Settings template
postman_collection.json    API requests with tests
```

## Page routes

| Method | Path | Expected result |
| --- | --- | --- |
| GET | / | 200 home page |
| GET | /about | 200 team and project overview |
| GET | /contact | 200 contact form and team details |
| POST | /contact | 303 redirect to /contact#sent after saving, 400 for missing or blank fields, 500 for storage errors |
| GET | /search?q=teams | 200 text showing teams, 400 for missing or blank q |
| GET | /item/42 | 200 text showing the id from /item/:id |
| GET | /style.css | 200 CSS from public |
| Any | Unknown path outside /api | 404 HTML page |

## Assignment 2 walkthrough

1. Open /style.css and check the terminal. The logger runs before express.static so even stylesheet requests appear. Calling next() passes control to the next middleware.
2. Compare /search?q=teams with /item/42. The first reads req.query.q after the question mark. The second reads req.params.id from the URL path. Try /search without q for a 400.
3. Submit two messages through /contact. express.urlencoded parses the form into req.body. The controller reads the array, appends one entry and replaces the file using a temporary file. Check both entries after restarting. The 303 redirects the browser to a GET so refreshing does not repeat the POST.
4. In Postman send POST /contact with Body set to x-www-form-urlencoded. Include name and email but omit message. Expect 400 and no change to the file. This bypasses the browser's required fields.
5. Visit /data/messages.json. Only public files are served, so the final app.use handler returns the custom 404 page.

Storage is designed for a small, single-process classroom demo. Synchronous file operations pause other requests during each save. Use sample contact details for testing.

## Team contributions — IT-2506

### Assignment 3 responsibilities

| Member | Backend work | Defense demo |
| --- | --- | --- |
| Aslanuly Ulanbek | Database: `db/index.js`, `db/schema.sql`, the ER diagram, `.env` settings and startup in `app.js`. | Show the two tables, the foreign key and the connection pool. Stop PostgreSQL and show the 500. |
| Shatha Jawas | Task CRUD and validation in `controllers/tasks.js`, and the project list in `controllers/projects.js`. | Create, read, update and delete a task. Show a 400 and a 404. Explain `$1` parameters and the JOIN. |
| Amirlan Kabdyrakym | API routes and `express.json()` in `routes/api.js`, `middleware/apiErrors.js`, `controllers/info.js`, `controllers/external.js` and the Postman collection. | Run the collection. Show the JSON 404, the external API and its 502. |

### Proposed Assignment 2 responsibilities

| Member | Backend work | Defense demo |
| --- | --- | --- |
| Aslanuly Ulanbek | Configure Express and static files in `app.js`, implement `middleware/logger.js` and connect the final 404 handler. | Open `/style.css` and an unknown URL. Show both log entries and explain why the 404 handler runs last. |
| Shatha Jawas | Define GET routes in `routes/index.js` and implement the page, search and item handlers in `controllers/pages.js`. Validate `req.query.q` and read `req.params.id`. | Compare `/search?q=teams` and `/item/42`, then show why `/search` returns 400. |
| Amirlan Kabdyrakym | Configure `express.urlencoded` in `app.js`, connect POST /contact in `routes/index.js` and implement body validation and JSON storage in `controllers/contact.js`. | Submit two messages and show both in `data/messages.json`. Omit a field in Postman and verify that the 400 response leaves the file unchanged. |

## AI use

We used AI (Claude) in Assignment 3 to write the API code, database schema, ER diagram, Postman collection and this README, and to test them. In Assignment 2 we used AI to understand Express and to help us write, test and document our code.
