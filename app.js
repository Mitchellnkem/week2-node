const express = require('express');
const path = require('path');

const app = express();

// Bonus: custom middleware that logs every request.
app.use((req, res, next) => {
  const startedAt = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - startedAt;
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`);
  });

  next();
});

// Parse incoming JSON request bodies.
app.use(express.json());

// A browser gets the static page; curl/Postman gets the assignment's API text.
app.get('/', (req, res) => {
  const acceptsHtml = (req.get('accept') || '').includes('text/html');

  if (acceptsHtml) {
    return res.sendFile(path.join(__dirname, 'public', 'index.html'));
  }

  return res.send('My Week 2 API!');
});

app.post('/user', (req, res) => {
  const { name, email } = req.body || {};

  if (!name || !email) {
    return res.status(400).json({
      error: 'Both name and email are required.'
    });
  }

  return res.status(201).json({
    message: `Hello, ${name}!`,
    user: { name, email }
  });
});

app.get('/user/:id', (req, res) => {
  res.send(`User ${req.params.id} profile`);
});

// Return JSON for unknown routes.
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found.' });
});

// Express error handler, including malformed JSON bodies.
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON body.' });
  }

  console.error(err);
  return res.status(500).json({ error: 'Internal server error.' });
});

module.exports = app;
