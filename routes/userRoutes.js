import { getUsersController } from '../controllers/user/userController.js';

export default async function userRoutes(server) {
  server.get('/home', getUsersController);
}