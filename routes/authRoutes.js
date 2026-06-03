import { loginController } from '../controllers/authController.js';

export default async function authRoutes(server) {
  server.post('/login', loginController);

}
