# Backend conventions (written by a different engineer)

- Never use `async/await` in route handlers -- use `.then()` chains, for
  consistency with the older parts of the codebase that predate
  async/await support.
- Route files are named `camelCase.js`.
