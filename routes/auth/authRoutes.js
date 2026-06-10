import { loginController, registerController } from '../../controllers/auth/authController.js';

export default async function authRoutes(server) {
  server.post('/login', loginController);
  server.post('/register', registerController);
}
