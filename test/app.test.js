const { after, before, test } = require('node:test');
const assert = require('node:assert/strict');

const app = require('../app');

let server;
let baseUrl;

before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      baseUrl = `http://127.0.0.1:${port}`;
      resolve();
    });
  });
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test('GET / returns the API greeting', async () => {
  const response = await fetch(`${baseUrl}/`);
  assert.equal(response.status, 200);
  assert.equal(await response.text(), 'My Week 2 API!');
});

test('GET / serves HTML to a browser', async () => {
  const response = await fetch(`${baseUrl}/`, {
    headers: { Accept: 'text/html' }
  });
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /text\/html/);
  assert.match(await response.text(), /My Week 2 API!/);
});

test('POST /user accepts name and email', async () => {
  const response = await fetch(`${baseUrl}/user`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Ada', email: 'ada@example.com' })
  });
  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), {
    message: 'Hello, Ada!',
    user: { name: 'Ada', email: 'ada@example.com' }
  });
});

test('POST /user returns 400 when data is missing', async () => {
  const response = await fetch(`${baseUrl}/user`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Ada' })
  });
  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    error: 'Both name and email are required.'
  });
});

test('GET /user/:id returns the profile message', async () => {
  const response = await fetch(`${baseUrl}/user/42`);
  assert.equal(response.status, 200);
  assert.equal(await response.text(), 'User 42 profile');
});

test('malformed JSON returns 400', async () => {
  const response = await fetch(`${baseUrl}/user`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{broken'
  });
  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), { error: 'Invalid JSON body.' });
});

test('unknown routes return 404', async () => {
  const response = await fetch(`${baseUrl}/does-not-exist`);
  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { error: 'Route not found.' });
});
