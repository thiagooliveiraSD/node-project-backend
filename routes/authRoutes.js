import { loginController, registerController } from '../controllers/authController.js';

export default async function authRoutes(server) {
  server.post('/login', loginController);
  server.post('/register', registerController)
}
