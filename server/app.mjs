import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, writeFileSync, renameSync } from 'node:fs';
import { dirname } from 'node:path';

export const seedEmployees = [
  { id: '1', firstName: 'Sandip', lastName: 'Perera', email: 'sandip@example.com' },
  { id: '2', firstName: 'Navod', lastName: 'Gunasinghe', email: 'navod@example.com' },
  { id: '3', firstName: 'Amara', lastName: 'Senarath', email: 'amara@example.com' },
];

// A small real HTTP API is supplied because the tutorial's Spring backend was not attached.
export function createEmployeeServer(dataFile) {
  let employees = dataFile && existsSync(dataFile)
    ? JSON.parse(readFileSync(dataFile, 'utf8')) : structuredClone(seedEmployees);
  let nextId = Math.max(0, ...employees.map(e => Number(e.id))) + 1;
  function persist() {
    if (!dataFile) return;
    mkdirSync(dirname(dataFile), { recursive: true });
    writeFileSync(`${dataFile}.tmp`, JSON.stringify(employees, null, 2));
    renameSync(`${dataFile}.tmp`, dataFile);
  }
  persist();
  return createServer(async (req, res) => {
    const origin = req.headers.origin;
    if (['http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost:4173', 'http://127.0.0.1:4173'].includes(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
    }
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    const reply = (status, data) => { res.writeHead(status, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(data)); };
    if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }
    const match = new URL(req.url, 'http://localhost').pathname.match(/^\/api\/employees(?:\/([^/]+))?\/?$/);
    if (!match) return reply(404, { message: 'Route not found.' });
    const id = match[1];
    const index = employees.findIndex(e => e.id === id);
    if (id && index < 0) return reply(404, { message: 'Employee not found.' });
    if (req.method === 'GET') return reply(200, id ? employees[index] : employees);
    if (req.method === 'DELETE' && id) {
      employees.splice(index, 1); persist(); return reply(200, { message: 'Employee deleted.' });
    }
    if ((req.method === 'POST' && !id) || (req.method === 'PUT' && id)) {
      let body;
      try {
        let raw = '';
        for await (const chunk of req) {
          raw += chunk;
          if (raw.length > 10000) return reply(413, { message: 'Request too large.' });
        }
        body = JSON.parse(raw);
      } catch { return reply(400, { message: 'Invalid JSON.' }); }
      if (!body || ['firstName', 'lastName', 'email'].some(k => typeof body[k] !== 'string' || !body[k].trim())) {
        return reply(400, { message: 'All fields are required!' });
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())) return reply(400, { message: 'Enter a valid email address.' });
      const employee = { id: id || String(nextId++), firstName: body.firstName.trim(), lastName: body.lastName.trim(), email: body.email.trim() };
      if (id) employees[index] = employee; else employees.push(employee);
      persist(); return reply(id ? 200 : 201, employee);
    }
    reply(405, { message: 'Method not allowed.' });
  });
}
