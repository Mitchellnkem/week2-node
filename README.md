# Week 2 Node Express API

A completed Express API for the BeTechified Backend Development Week 2 assignment.

## Features

- `GET /` returns `My Week 2 API!` to API clients and a static HTML page to browsers.
- `POST /user` accepts JSON containing `name` and `email`.
- `GET /user/:id` returns `User [id] profile`.
- JSON body parsing and helpful `400`, `404`, and `500` responses.
- Environment-based `PORT` configuration.
- Custom request-logging middleware (bonus).
- Automated tests for all routes and error cases.

## Run locally

1. Install Node.js 18 or newer.
2. Open a terminal in this folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Copy `.env.example` to `.env` and change the port if needed.
5. Start the API:

   ```bash
   npm start
   ```

6. Open <http://localhost:3000> in a browser.

For automatic restarts during development, run `npm run dev`.

## Test the API

Run the automated test suite:

```bash
npm test
```

Or test manually with curl:

```bash
curl http://localhost:3000/

curl -X POST http://localhost:3000/user \
  -H "Content-Type: application/json" \
  -d '{"name":"Ada","email":"ada@example.com"}'

curl http://localhost:3000/user/42
```

Expected responses:

```text
My Week 2 API!
```

```json
{
  "message": "Hello, Ada!",
  "user": {
    "name": "Ada",
    "email": "ada@example.com"
  }
}
```

```text
User 42 profile
```

## Push to GitHub

Create an empty GitHub repository named `week2-node-express`, then run:

```bash
git init
git add .
git commit -m "Complete Week 2 Express API"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/week2-node-express.git
git push -u origin main
```

## Deploy on Render

1. Push the repository to GitHub.
2. In Render, choose **New > Web Service** and connect the repository.
3. Use `npm install` as the build command.
4. Use `npm start` as the start command.
5. Deploy. Render supplies `PORT` automatically, so no code change is needed.

After deployment, repeat the curl commands using the Render URL.
