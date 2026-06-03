
import userRoutes from '../routes/userRoutes.js';
import authRoutes from '../routes/authRoutes.js';

export default async function routes(app) {
  app.register(userRoutes, { prefix: '/users' });
  app.register(authRoutes, { prefix: '/auth' });
}
