
import { fastify } from "fastify";
import routes from './core/routes.js';
import fastifyStatic from '@fastify/static';

import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = fastify({
  logger: true
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

await app.register(fastifyStatic, {
  root: path.join(__dirname, '../frontend'),
  index: ['screens/login.html']
});

await app.register(routes);

export { app };
