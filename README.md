# Non-Shared-Secret-File

This project demonstrates the correct way to use secrets in a Node.js app.
No secrets are hard-coded, and no secret files are committed to GitHub.

There is no .env file in this repository.

The .env file is ignored using .gitignore.

The app will error on purpose if secrets are missing.

To run this app, you must create your own .env file in the project root with:

    - How to run:
    npm install
    create your .env file
    run the app (npm start)

This deliverable demonstrates secure secret handling for Node.js applications using environment variables instead of storing sensitive values in a repository.
