
import userRoutes from './user/userRoutes.js';
import authRoutes from './auth/authRoutes.js';

export default async function routes(app) {
  app.register(userRoutes, { prefix: '/users' });
  app.register(authRoutes, { prefix: '/auth' });
}
