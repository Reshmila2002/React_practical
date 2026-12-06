import { fileURLToPath } from 'node:url';
import { createEmployeeServer } from './app.mjs';
const port = Number(process.env.PORT || 8080);
const server = createEmployeeServer(fileURLToPath(new URL('./data/employees.json', import.meta.url)));
server.on('error', error => { console.error(`API could not start: ${error.message}`); process.exit(1); });
server.listen(port, '127.0.0.1', () => console.log(`Employee REST API: http://localhost:${port}/api/employees`));
