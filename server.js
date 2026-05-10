import { fastify } from "fastify";

import userRoutes from './routes/userRoutes.js';
import authRoutes from './routes/authRoutes.js';
import 'dotenv/config';

const server = fastify();

await server.register(userRoutes);
await server.register(authRoutes);

await server.listen({
    port: 3333
});