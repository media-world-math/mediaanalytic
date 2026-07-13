/** @type {import('jest').Config} */
// Root test orchestrator for the media-analytics monorepo.
// Each workspace owns its own jest config; add/remove projects here as needed.
module.exports = {
  projects: [
    '<rootDir>/frontend',
    '<rootDir>/backend',
  ],
};
