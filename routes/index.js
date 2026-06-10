
import userRoutes from './userRoutes.js';
import authRoutes from './authRoutes.js';

export default async function routes(app) {
  app.register(userRoutes, { prefix: '/users' });
  app.register(authRoutes, { prefix: '/auth' });
}
