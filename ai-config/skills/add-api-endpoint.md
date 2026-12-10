# Skill: Add a new API endpoint

Use this whenever adding a new route to the backend.

1. Add the route handler in `backend/src/routes/`, following the existing
   file's pattern (one router per resource).
2. Register the router in `backend/src/app.js`.
3. Validate required fields and return `400` with a clear message if
   anything is missing.
4. Add at least one test in `backend/test/` covering the happy path.
5. Update this project's README if the endpoint is one a frontend
   component will call.

This is an example of the pattern from Part 5 -- a written-down procedure
a new teammate (or an AI assistant) can follow without asking. Exercise 5
asks you to write a second one, for a different recurring task.
