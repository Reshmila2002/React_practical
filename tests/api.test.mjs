import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { once } from 'node:events';
import { createEmployeeServer } from '../server/app.mjs';

test('employee CRUD, validation, CORS and persistence across restart', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'react-lab-api-'));
  const file = join(dir, 'employees.json');
  let server;
  async function start() {
    server = createEmployeeServer(file); server.listen(0, '127.0.0.1'); await once(server, 'listening');
    return `http://127.0.0.1:${server.address().port}/api/employees`;
  }
  const stop = () => new Promise((resolve, reject) => server.close(e => e ? reject(e) : resolve()));
  try {
    let url = await start();
    assert.equal((await (await fetch(url)).json()).length, 3);
    const preflight = await fetch(url, { method: 'OPTIONS', headers: { Origin: 'http://localhost:5173' } });
    assert.equal(preflight.status, 204);
    assert.equal(preflight.headers.get('Access-Control-Allow-Origin'), 'http://localhost:5173');
    const send = (method, data, endpoint = url) => fetch(endpoint, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    assert.equal((await send('POST', {})).status, 400);
    assert.equal((await send('POST', { firstName: 'A', lastName: 'B', email: 'invalid' })).status, 400);
    const response = await send('POST', { firstName: 'Nimal', lastName: 'Silva', email: 'nimal@example.com' });
    assert.equal(response.status, 201);
    const employee = await response.json();
    assert.equal((await (await fetch(`${url}/${employee.id}`)).json()).firstName, 'Nimal');
    assert.equal((await send('PUT', { ...employee, firstName: 'Nimal Updated' }, `${url}/${employee.id}`)).status, 200);
    await stop(); url = await start();
    assert.equal((await (await fetch(`${url}/${employee.id}`)).json()).firstName, 'Nimal Updated');
    assert.equal((await fetch(`${url}/${employee.id}`, { method: 'DELETE' })).status, 200);
    assert.equal((await fetch(`${url}/${employee.id}`)).status, 404);
    assert.equal((await (await fetch(url)).json()).length, 3);
  } finally { if (server?.listening) await stop(); rmSync(dir, { recursive: true, force: true }); }
});
