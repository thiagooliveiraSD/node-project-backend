import { fastify } from "fastify";

import userRoutes from './routes/userRoutes.js';
import authRoutes from './routes/authRoutes.js';

import fastifyStatic from '@fastify/static';

import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = fastify();

await app.register(userRoutes);
await app.register(authRoutes);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

await app.register(fastifyStatic, {
    root: path.join(__dirname, '../frontend')
});

export { app };