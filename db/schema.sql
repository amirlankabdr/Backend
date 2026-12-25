-- TeamUp database schema. db/index.js runs this file every time the server starts.

CREATE TABLE IF NOT EXISTS projects (
  id       SERIAL PRIMARY KEY,
  name     VARCHAR(100) NOT NULL UNIQUE,
  course   VARCHAR(100) NOT NULL,
  deadline DATE NOT NULL
);

CREATE TABLE IF NOT EXISTS tasks (
  id         SERIAL PRIMARY KEY,
  title      VARCHAR(150) NOT NULL,
  assignee   VARCHAR(100) NOT NULL,
  status     VARCHAR(20) NOT NULL CHECK (status IN ('todo', 'in_progress', 'done')),
  due_date   DATE,
  project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE
);

-- Sample data, added only while a table is empty.
INSERT INTO projects (name, course, deadline)
SELECT * FROM (VALUES
  ('TeamUp Planner', 'Web Technologies 2', DATE '2027-01-22'),
  ('Library Database', 'Database Systems', DATE '2027-02-05'),
  ('Campus Map', 'Mobile Development', DATE '2027-02-19')
) AS sample
WHERE NOT EXISTS (SELECT 1 FROM projects);

INSERT INTO tasks (title, assignee, status, due_date, project_id)
SELECT sample.title, sample.assignee, sample.status, sample.due_date, projects.id
FROM (VALUES
  ('Set up the server', 'Aslanuly Ulanbek', 'done', DATE '2027-01-08', 'TeamUp Planner'),
  ('Design the website', 'Shatha Jawas', 'in_progress', DATE '2027-01-15', 'TeamUp Planner'),
  ('Draw the ER diagram', 'Amirlan Kabdyrakym', 'todo', DATE '2027-01-29', 'Library Database')
) AS sample (title, assignee, status, due_date, project_name)
JOIN projects ON projects.name = sample.project_name
WHERE NOT EXISTS (SELECT 1 FROM tasks)
ORDER BY sample.due_date;
